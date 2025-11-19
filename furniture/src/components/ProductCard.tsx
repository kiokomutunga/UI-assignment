import { useCart } from "../context/CartContext";

export default function ProductCard({ product }: any) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img src={product.image} alt="" className="prod-img" />

      <h3>{product.name}</h3>
      <p>${product.price}</p>

      <button className="cart-btn" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}
