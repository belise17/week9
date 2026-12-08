export default function WidgetErrorFallback({ resetErrorBoundary }) {
  return (
    <div className="widget-error" role="alert">
      <strong>This section couldn't be displayed.</strong>
      <p>The rest of the shop is still available.</p>
      <button className="button button-small" onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}
