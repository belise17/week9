export default function ProductCardSkeleton() {
  return (
    <article className="product-card skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-image" />
      <div className="product-info">
        <div className="skeleton skeleton-line line-wide" />
        <div className="skeleton skeleton-line line-short" />
        <div className="skeleton skeleton-line line-price" />
      </div>
    </article>
  );
}
