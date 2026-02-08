import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { loadTodos, saveTodos, makeId } from "../utils/todoStorage";
import "../App.css";

export default function Todo() {
  // todos : list of tasks , setTodos : function to update the list of tasks
  const [todos, setTodos] = useState([]);
  // title : what user types into the "Add a new task" input field , setTitle : function to update title
  const [title, setTitle] = useState("");

  // search text
  const [search, setSearch] = useState("");

  // segmented filter (all | active | completed)
  const [filter, setFilter] = useState("all");

  // load todos once when page mounts
  useEffect(() => {
    setTodos(loadTodos());
  }, []);

  // save to localStorage immediately when todos change
  function setTodosAndSave(next) {
    setTodos(next);
    saveTodos(next);
  }

  function addTodo(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    // create a new todo object
    const newTodo = {
      id: makeId(),
      title: trimmed,
      notes: "",
      completed: false,
      createdAt: Date.now(),
    };

    // put the newest todo at top of list
    const next = [newTodo, ...todos];
    setTodosAndSave(next);
    setTitle("");
  }

  // remove todo based on id
  function deleteTodo(id) {
    const next = todos.filter((t) => t.id !== id);
    setTodosAndSave(next);
  }

  // toggle completed status based on id
  function toggleCompleted(id) {
    const next = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t,
    );
    setTodosAndSave(next);
  }

  // recalculate the number of completed tasks whenever the list of todos changes
  const completedCount = useMemo(
    () => todos.filter((t) => t.completed).length,
    [todos],
  );

  // created label
  function getCreatedLabel(createdAt) {
    if (!createdAt) return "";

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const startOfCreated = new Date(createdAt);
    startOfCreated.setHours(0, 0, 0, 0);

    const diffMs = startOfToday - startOfCreated;
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Created today";
    if (diffDays === 1) return "Created yesterday";
    if (diffDays > 1) return `Created ${diffDays} days ago`;

    return "Created recently";
  }

  // apply segmented filter + search
  const visibleTodos = useMemo(() => {
    const q = search.trim().toLowerCase();

    return todos.filter((t) => {
      if (filter === "active" && t.completed) return false;
      if (filter === "completed" && !t.completed) return false;

      if (!q) return true;
      return (t.title || "").toLowerCase().includes(q);
    });
  }, [todos, search, filter]);

  return (
    <div className="card todo-card card-animate-in">
      <h1>To-Do List</h1>

      <p className="muted">
        {completedCount} completed • {todos.length} total
      </p>

      {/* segmented toggle */}
      <div className="todo-controls">
        <div className="segmented" role="tablist" aria-label="Todo Filter">
          <button
            type="button"
            className={
              filter === "all" ? "segmented-btn active" : "segmented-btn"
            }
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            type="button"
            className={
              filter === "active" ? "segmented-btn active" : "segmented-btn"
            }
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button
            type="button"
            className={
              filter === "completed" ? "segmented-btn active" : "segmented-btn"
            }
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>

        {/* search bar */}
        <input
          className="input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks…"
        />
      </div>

      <form className="form" onSubmit={addTodo}>
        <input
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task…"
        />
        <button type="submit">Add</button>
      </form>

      {/* list */}
      <ul className="todo-list">
        {visibleTodos.map((t) => (
          <li key={t.id} className="todo-item">
            <label className="todo-left">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleCompleted(t.id)}
              />
              <div className="todo-text">
                <span
                  className={t.completed ? "todo-title done" : "todo-title"}
                >
                  {t.title}
                </span>

                <span className="todo-meta muted">
                  {getCreatedLabel(t.createdAt)}
                </span>

                {t.notes ? (
                  <span className="todo-meta muted">
                    {t.notes.length > 60 ? t.notes.slice(0, 60) + "…" : t.notes}
                  </span>
                ) : null}
              </div>
            </label>

            <div className="todo-actions">
              <Link className="movie-link" to={`/todos/${t.id}`}>
                Details
              </Link>
              <button className="todo-danger" onClick={() => deleteTodo(t.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {visibleTodos.length === 0 && (
        <p className="muted" style={{ marginTop: 14 }}>
          No matching tasks.
        </p>
      )}
    </div>
  );
}
