export default function RefreshingBadge() {
  return (
    <span className="refreshing-badge" role="status">
      <span className="mini-spinner" aria-hidden="true" />
      Updating products…
    </span>
  );
}
