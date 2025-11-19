import ProductCard from "./ProductCard";
import { products } from "../data/products";

export default function Products() {
  return (
    <section style={{ padding: "50px 5%" }}>
      <h2 style={{ marginBottom: "20px" }}>Hot Products</h2>

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
