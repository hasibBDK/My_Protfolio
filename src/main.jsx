import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { initLenis } from "./animations/leniconfig.js";

initLenis();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);