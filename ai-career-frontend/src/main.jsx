import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import App from "./App";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            padding: 40,
            fontFamily: "monospace",
            color: "#ef4444",
            background: "#0a0f1e",
            minHeight: "100vh",
          }}
        >
          <h2 style={{ color: "#f8fafc" }}>App crashed — check console</h2>
          <pre style={{ fontSize: 13, whiteSpace: "pre-wrap" }}>
            {this.state.error.message}
          </pre>
          <pre
            style={{
              fontSize: 11,
              color: "#64748b",
              whiteSpace: "pre-wrap",
            }}
          >
            {this.state.error.stack}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "#1E2A3B",
                color: "#F8FAFC",
                border: "1px solid #253347",
                fontFamily: "Inter, sans-serif",
              },
              success: {
                iconTheme: { primary: "#10B981", secondary: "#F8FAFC" },
              },
              error: {
                iconTheme: { primary: "#EF4444", secondary: "#F8FAFC" },
              },
            }}
          />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
