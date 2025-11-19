import { NavLink } from '@/components/NavLink';
import { useCart } from '@/context/CartContext';
import { Home, ShoppingBag, Mail, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  onCartClick: () => void;
}

const Header = ({ onCartClick }: HeaderProps) => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <>
      {/* Desktop Header */}
      <header className="header desktop-header">
        <div className="container">
          <div className="header-content">
            <NavLink to="/" className="logo">
              K furnitures
            </NavLink>
            <nav className="nav desktop-nav">
              <NavLink to="/" className="nav-link" activeClassName="nav-link-active">
                Home
              </NavLink>
              <NavLink to="/products" className="nav-link" activeClassName="nav-link-active">
                Shop
              </NavLink>
              <button onClick={onCartClick} className="cart-button desktop-cart">
                <ShoppingCart size={20} />
                Cart
                {totalItems > 0 && (
                  <span className="cart-badge">{totalItems}</span>
                )}
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-nav">
        <NavLink to="/" className="mobile-nav-item" activeClassName="mobile-nav-item-active">
          <Home size={24} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/products" className="mobile-nav-item" activeClassName="mobile-nav-item-active">
          <ShoppingBag size={24} />
          <span>Shop</span>
        </NavLink>
        <button onClick={onCartClick} className="mobile-nav-item mobile-cart-btn">
          <div className="mobile-cart-icon">
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="mobile-cart-badge">{totalItems}</span>
            )}
          </div>
          <span>Cart</span>
        </button>
        <a href="#contact" className="mobile-nav-item">
          <Mail size={24} />
          <span>Contact</span>
        </a>
      </nav>
    </>
  );
};

export default Header;
