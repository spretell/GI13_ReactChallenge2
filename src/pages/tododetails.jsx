import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { loadTodos, saveTodos } from "../utils/todoStorage";
import "../App.css";

export default function TodoDetails() {
  // uses params to get the current todo id from the URL
  const { id } = useParams();
  // useNavigate to redirect after deleting a task
  const navigate = useNavigate();

  // store the list of todos and loading status in state
  const [todos, setTodos] = useState([]);
  const [status, setStatus] = useState("loading");

  // editable fields
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [completed, setCompleted] = useState(false);

  // controls the "Note saved!" modal
  const [showSavedModal, setShowSavedModal] = useState(false);

  // controls whether the modal is in the process of closing to trigger exit animations
  const [isClosing, setIsClosing] = useState(false);

  // load todos when page opens
  useEffect(() => {
    setStatus("loading");
    const latest = loadTodos();
    setTodos(latest);
    setStatus("done");
  }, [id]);

  // find the todo that matches the URL id
  const todo = useMemo(() => {
    return todos.find((t) => String(t.id) === String(id));
  }, [todos, id]);

  // copy todo details into editable fields so input shows current values
  useEffect(() => {
    if (!todo) return;
    setTitle(todo.title || "");
    setNotes(todo.notes || "");
    setCompleted(Boolean(todo.completed));
  }, [todo]);

  // saves changes to the localStorage whenever the todos or status change
  useEffect(() => {
    if (status !== "done") return;
    saveTodos(todos);
  }, [todos, status]);

  // update the current todo with new values from the input fields and save to localStorage
  function saveChanges() {
    if (!todo) return;

    const trimmed = title.trim();
    if (!trimmed) return;

    // update the todo in state
    setTodos((prev) =>
      prev.map((t) =>
        String(t.id) === String(id)
          ? { ...t, title: trimmed, notes, completed, updatedAt: Date.now() }
          : t,
      ),
    );

    // show confirmation modal
    setShowSavedModal(true);
  }

  // close modal with a smooth exit animation before unmounting
  function closeModalSmoothly() {
    setIsClosing(true);
    setTimeout(() => {
      setShowSavedModal(false);
      setIsClosing(false);
    }, 520);
  }

  function deleteThis() {
    setTodos((prev) => prev.filter((t) => String(t.id) !== String(id)));
    navigate("/todos");
  }

  // loading state
  if (status === "loading") {
    return (
      <div className="card todo-card">
        <p>Loading...</p>
      </div>
    );
  }

  // task not found
  if (!todo) {
    return (
      <div className="card todo-card">
        <p className="muted">Task not found.</p>
        <Link className="back-link" to="/todos">
          ← Back to list
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="card todo-card card-animate-in">
        <Link className="back-link" to="/todos">
          ← Back to list
        </Link>

        <h1>Task Details</h1>

        <div className="todo-detail">
          <label className="todo-field">
            <span className="muted">Title</span>
            <input
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <label className="todo-field">
            <span className="muted">Notes</span>
            <textarea
              className="input todo-textarea"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes…"
            />
          </label>

          <label className="todo-check">
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
            />
            <span className="muted">Completed</span>
          </label>

          <div className="todo-detail-actions">
            <button onClick={saveChanges}>Save</button>
            <button className="todo-danger" onClick={deleteThis}>
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* confirmation modal */}
      {showSavedModal && (
        <div
          className={`modal-overlay ${isClosing ? "modal-exit" : ""}`}
          onClick={closeModalSmoothly}
        >
          <div
            className={`modal ${isClosing ? "modal-exit" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="modal-title">Note saved!</h3>
            <p className="muted">Your changes were saved successfully.</p>
            <button onClick={closeModalSmoothly}>OK</button>
          </div>
        </div>
      )}
    </>
  );
}
