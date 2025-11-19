import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import "./../styles/ProductPage.css";

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart, message } = useCart();

  const product = products.find((p) => p.id === Number(id));

  return (
    <div className="product-page">
      {message && <div className="msg">{message}</div>}

      <img src={product.image} className="big-img" />

      <div className="info">
        <h1>{product.name}</h1>
        <p className="price">${product.price}</p>

        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}
