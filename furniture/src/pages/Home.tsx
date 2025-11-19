import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./../styles/Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <h1 className="title">Our Products</h1>

      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
