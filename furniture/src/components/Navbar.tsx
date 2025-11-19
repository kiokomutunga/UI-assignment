import { FiSearch, FiHeart, FiUser, FiShoppingCart } from "react-icons/fi";
import "./navbar.css";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <div className="logo">DAVICI</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Shop</li>
        <li>Blog</li>
        <li>Vendors</li>
        <li>Pages</li>
      </ul>

      <div className="nav-icons">
        <FiSearch className="icon" />
        <FiUser className="icon" />
        <FiHeart className="icon" />

        <div className="cart-container">
          <FiShoppingCart className="icon" />
          {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
        </div>
      </div>
    </nav>
  );
}
