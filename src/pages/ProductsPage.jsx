import { useMemo, useState, Suspense, lazy } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Search, RefreshCw, ShoppingCart } from "lucide-react";
import { useProducts } from "../hooks/useProducts";
import { useDelayedFlag } from "../hooks/useDelayedFlag";
import ProductCard from "../components/ProductCard";
import ProductGridSkeleton from "../components/ProductGridSkeleton";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import RefreshingBadge from "../components/RefreshingBadge";
import WidgetErrorFallback from "../components/WidgetErrorFallback";

const ReviewsWidget = lazy(() => import("../components/ReviewsWidget"));

const categoryOptions = ["all", "beauty", "fragrances", "furniture", "groceries"];

export default function ProductsPage({ onSelectProduct }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [cartCount, setCartCount] = useState(0);
  const [showCompleted, setShowCompleted] = useState(false);

  const { status, data, error, isFetching, refetch } = useProducts({
    query,
    category: category === "all" ? "" : category,
    limit: 12,
  });

  const showSpinner = useDelayedFlag(isFetching, 300);
  const products = data?.products || [];

  const statusMessage = useMemo(() => {
    if (status === "loading") return "Loading products";
    if (status === "success") return `${products.length} products loaded`;
    if (status === "empty") return "No products found";
    if (status === "error") return "Products failed to load";
    if (status === "refreshing") return "Updating products";
    if (status === "stale-with-error") return "Update failed. Showing previous products";
    return "";
  }, [status, products.length]);

  function clearFilters() {
    setQuery("");
    setCategory("all");
  }

  return (
    <main className="page-shell">
      <div className="sr-only" aria-live="polite" aria-atomic="true">{statusMessage}</div>

      <section className="hero">
        <div>
          <span className="eyebrow">WEEK 09 · DAY 02</span>
          <h1>Every state tells a story.</h1>
          <p>Loading, error and empty states — designed to keep shopping clear and trustworthy.</p>
        </div>
        <div className="hero-cart">
          <ShoppingCart size={19} />
          <span>{cartCount} items</span>
        </div>
      </section>

      <section className="toolbar" aria-label="Product filters">
        <label className="search-box">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search products..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search products"
          />
        </label>
        <div className="category-list" aria-label="Categories">
          {categoryOptions.map((item) => (
            <button
              key={item}
              className={`category-button ${category === item ? "active" : ""}`}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              {item}
            </button>
          ))}
        </div>
        <button className="icon-button" onClick={refetch} disabled={isFetching} aria-label="Refresh products">
          <RefreshCw size={17} />
        </button>
      </section>

      <div className="content-heading">
        <div>
          <span className="eyebrow">DISCOVER</span>
          <h2>Featured products</h2>
        </div>
        {status === "refreshing" && <RefreshingBadge />}
        {status === "stale-with-error" && (
          <span className="inline-warning" role="status">Couldn't refresh. Showing previous results.</span>
        )}
      </div>

      {status === "loading" && !data ? (
        showSpinner ? <LoadingSpinner label="Getting your products..." /> : <ProductGridSkeleton />
      ) : null}

      {status === "error" && !data && <ErrorState error={error} onRetry={refetch} />}

      {status === "empty" && (
        <EmptyState
          icon="search"
          title={`No products match "${query || category}"`}
          description="Try another search or remove some filters."
          action={<button className="button button-primary" onClick={clearFilters}>Clear filters</button>}
        />
      )}

      {data && products.length > 0 && (
        <div className={`product-grid-wrap ${isFetching ? "is-refreshing" : ""}`} aria-busy={isFetching}>
          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card-container" key={product.id}>
                <ProductCard product={product} onSelect={onSelectProduct} />
                <button
                  className="add-cart-button"
                  onClick={() => setCartCount((count) => count + 1)}
                  aria-label={`Add ${product.title} to cart`}
                >
                  + Add to cart
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {status === "stale-with-error" && !isFetching && (
        <div className="stale-warning" role="alert">
          The latest update failed. Your previous product results are still available.
          <button onClick={refetch}>Retry</button>
        </div>
      )}

      <section className="empty-demo-section">
        <div className="section-title">
          <span className="eyebrow">EMPTY STATE GALLERY</span>
          <h2>Three ways to show “nothing”</h2>
        </div>
        <div className="demo-grid">
          <EmptyState
            icon="bag"
            title="Your cart is waiting"
            description="You haven't added anything yet. Explore products and add your first item."
          />
          <EmptyState
            icon="search"
            title="No matching products"
            description="Your search didn't return any products. Try a different keyword."
            action={<button className="button button-outline" onClick={clearFilters}>Clear search</button>}
          />
          <EmptyState
            icon="done"
            title="All orders delivered!"
            description="You're all caught up. There are no pending orders."
          />
        </div>
      </section>

      <section className="interaction-demo">
        <div>
          <span className="eyebrow">ERROR BOUNDARY DEMO</span>
          <h2>Independent reviews widget</h2>
          <p>Use the checkbox to test a rendering crash. Only this widget should show its fallback.</p>
        </div>
        <ErrorBoundary
          FallbackComponent={WidgetErrorFallback}
          onReset={() => {}}
          onError={(err) => console.error("Reviews widget error:", err)}
        >
          <Suspense fallback={<div className="widget-loading"><LoadingSpinner label="Loading reviews widget..." /></div>}>
            <ReviewsWidget />
          </Suspense>
        </ErrorBoundary>
      </section>

      <section className="class-test-panel">
        <div>
          <span className="eyebrow">CLASS DEMO</span>
          <h2>Completed state</h2>
          <p>Test a positive empty state for a completed task.</p>
        </div>
        <button className="button button-outline" onClick={() => setShowCompleted((value) => !value)}>
          {showCompleted ? "Hide completed state" : "Show completed state"}
        </button>
        {showCompleted && (
          <EmptyState icon="done" title="All caught up!" description="Every task in this demo has been completed." />
        )}
      </section>
    </main>
  );
}
