import { ArrowLeft, Star } from "lucide-react";
import { useProduct } from "../hooks/useProduct";
import ErrorState from "../components/ErrorState";
import ProductDetailsSkeleton from "../components/ProductDetailsSkeleton";

export default function ProductDetails({ productId, onBack }) {
  const { status, data, error } = useProduct(productId);

  if (status === "loading" || status === "idle") return <ProductDetailsSkeleton />;
  if (status === "error") return <ErrorState error={error} onRetry={() => window.location.reload()} />;

  return (
    <div className="details-page">
      <button className="back-button" onClick={onBack}><ArrowLeft size={17} /> Back to products</button>
      <section className="details-layout">
        <div className="details-photo"><img src={data.thumbnail} alt={data.title} /></div>
        <div className="details-copy">
          <span className="product-category">{data.category}</span>
          <h1>{data.title}</h1>
          <p className="details-description">{data.description}</p>
          <div className="details-rating"><Star size={17} fill="currentColor" /> {data.rating} / 5</div>
          <div className="details-price">${data.price.toFixed(2)}</div>
          <p className="stock-note">{data.stock} items in stock</p>
        </div>
      </section>
    </div>
  );
}
