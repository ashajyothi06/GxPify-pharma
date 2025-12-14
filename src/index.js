// src/index.js
import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";          // keep if you use global/Tailwind styles
import App from "./App";       // or "./App.jsx"

const container = document.getElementById("root");
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
