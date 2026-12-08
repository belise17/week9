import React from "react";
import ReactDOM from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import App from "./App";
import "./index.css";
import "./App.css";

function AppCrashFallback({ resetErrorBoundary }) {
  return (
    <main className="fatal-error">
      <div className="state-icon">⚠️</div>
      <h1>Something went wrong</h1>
      <p>The shop could not be displayed. You can try loading it again.</p>
      <button className="button button-primary" onClick={resetErrorBoundary}>
        Reload app
      </button>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary
      FallbackComponent={AppCrashFallback}
      onError={(error) => console.error("Application render error:", error)}
    >
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
