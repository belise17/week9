import { AlertTriangle, RefreshCw } from "lucide-react";

function getErrorMessage(error) {
  if (!navigator.onLine) {
    return "You appear to be offline. Check your internet connection and try again.";
  }
  if (error?.response?.status === 404) {
    return "We couldn't find the requested products. Try browsing another category.";
  }
  if (error?.response?.status >= 500) {
    return "Our server had a problem loading products. Please try again in a moment.";
  }
  if (error?.code === "ECONNABORTED") {
    return "The request took too long. Check your connection and try again.";
  }
  return "We couldn't load the products right now. Your shopping can continue once the connection is restored.";
}

export default function ErrorState({ error, onRetry, title = "Products couldn't load" }) {
  return (
    <section className="state-panel error-panel" role="alert">
      <AlertTriangle size={34} aria-hidden="true" />
      <h2>{title}</h2>
      <p>{getErrorMessage(error)}</p>
      {onRetry && (
        <button className="button button-primary" onClick={onRetry}>
          <RefreshCw size={16} /> Try again
        </button>
      )}
    </section>
  );
}
