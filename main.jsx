import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "rgba(10, 22, 40, 0.95)",
          color: "#e2e8f0",
          border: "1px solid rgba(0, 212, 255, 0.3)",
          fontFamily: "'Rajdhani', sans-serif",
          fontSize: "0.95rem",
          backdropFilter: "blur(20px)",
        },
        success: {
          iconTheme: { primary: "#00ff88", secondary: "#02040a" },
        },
        error: {
          iconTheme: { primary: "#ff0080", secondary: "#02040a" },
        },
        duration: 4000,
      }}
    />
  </React.StrictMode>
);
