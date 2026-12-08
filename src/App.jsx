import { useState, Suspense, lazy } from "react";
import { useOnlineStatus } from "./hooks/useOnlineStatus";
import OfflineBanner from "./components/OfflineBanner";
import LoadingSpinner from "./components/LoadingSpinner";

const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));

export default function App() {
  const [selectedProductId, setSelectedProductId] = useState(null);
  const isOnline = useOnlineStatus();

  return (
    <>
      <OfflineBanner isOnline={isOnline} />
      <header className="site-header">
        <a className="brand" href="/" onClick={(event) => { event.preventDefault(); setSelectedProductId(null); }}>
          <span className="brand-mark">S</span>
          <span>State<span className="brand-accent">Shop</span></span>
        </a>
        <span className="header-label">UI STATES GALLERY</span>
      </header>

      <Suspense fallback={<div className="page-loading"><LoadingSpinner label="Opening shop..." /></div>}>
        {selectedProductId ? (
          <ProductDetails
            productId={selectedProductId}
            onBack={() => setSelectedProductId(null)}
          />
        ) : (
          <ProductsPage onSelectProduct={setSelectedProductId} />
        )}
      </Suspense>

      <footer className="site-footer">
        <span>StateShop · Week 9 Day 2</span>
        <span>Built to handle the in-between moments.</span>
      </footer>
    </>
  );
}
