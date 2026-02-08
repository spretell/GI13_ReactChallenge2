// catches potential errors
import { StrictMode } from "react";
// createRoot : method to create root for rendering app
import { createRoot } from "react-dom/client";
// BrowserRouter : component that enables routing in the app
import { BrowserRouter } from "react-router-dom";
// styles
import "./index.css";
// main app component
import App from "./App.jsx";

// render the app to the root element in index.html
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter wraps the entire app so all components can use routing features */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
