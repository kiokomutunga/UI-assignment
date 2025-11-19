import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal = ({ product, isOpen, onClose }: ProductModalProps) => {
  const { addToCart } = useCart();

  if (!isOpen || !product) return null;

  const formatPrice = (price: number) => {
    return `KES ${price.toLocaleString()}`;
  };

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
    onClose();
  };

  return (
    <div className="cart-modal" onClick={onClose}>
      <div className="cart-content" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>{product.name}</h2>
          <button onClick={onClose} className="close-button">
            ✕
          </button>
        </div>
        
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', borderRadius: 'var(--radius)', marginBottom: '1rem' }}
        />
        
        <div style={{ padding: '1rem 0' }}>
          <p style={{ fontSize: '0.9rem', color: 'hsl(var(--muted-foreground))', marginBottom: '0.5rem' }}>
            Category: {product.category}
          </p>
          <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
            {product.description}
          </p>
          <p className="product-price" style={{ marginBottom: '1.5rem' }}>
            {formatPrice(product.price)}
          </p>
          <button onClick={handleAddToCart} className="add-to-cart-btn">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
