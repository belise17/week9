export default function ProductDetailsSkeleton() {
  return (
    <section className="details-skeleton" role="status" aria-label="Loading product details">
      <div className="skeleton details-image" />
      <div className="details-copy">
        <div className="skeleton skeleton-line line-wide" />
        <div className="skeleton skeleton-line line-short" />
        <div className="skeleton skeleton-line line-price" />
        <div className="skeleton skeleton-paragraph" />
        <span className="sr-only">Loading product details…</span>
      </div>
    </section>
  );
}
