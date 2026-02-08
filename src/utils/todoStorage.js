// key name for localStorage
const KEY = "todos_v1";

// get all todos from localStorage
export function loadTodos() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// save todos to localStorage
export function saveTodos(todos) {
  localStorage.setItem(KEY, JSON.stringify(todos));
}

// generate a simple unique id
export function makeId() {
  return crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
}
