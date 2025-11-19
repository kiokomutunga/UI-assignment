import { useCart } from "../context/CartContext";
import "./../styles/CartPage.css";

export default function CartPage() {
  const { cart } = useCart();

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>No items in the cart.</p>
      ) : (
        cart.map((item, i) => (
          <div className="cart-item" key={i}>
            <img src={item.image} />
            <div>
              <h2>{item.name}</h2>
              <p>${item.price}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
