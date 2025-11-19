import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import CartModal from '@/components/CartModal';
import ProductModal from '@/components/ProductModal';
import { products, Product } from '@/data/products';
import { toast } from 'sonner';

const Index = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const featuredProducts = products.slice(0, 6);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success('Thank you! We will get back to you soon.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <Header onCartClick={() => setIsCartOpen(true)} />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Transform Your Space with Quality Furniture</h1>
          <p>Discover premium furniture pieces that blend comfort, style, and affordability</p>
          <Link to="/products">
            <button className="hero-button">Shop Our Collection</button>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={setSelectedProduct}
              />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/products">
              <button className="hero-button">View All Products</button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section" style={{ backgroundColor: 'hsl(var(--muted))' }}>
        <div className="container">
          <h2 className="section-title">Why Choose KenyaFurniture?</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '2rem',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Premium Quality</h3>
              <p style={{ color: 'hsl(var(--muted-foreground))' }}>
                Carefully crafted furniture using the finest materials for lasting durability
              </p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚚</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Free Delivery</h3>
              <p style={{ color: 'hsl(var(--muted-foreground))' }}>
                Free delivery within Nairobi for orders above KES 50,000
              </p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💯</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Warranty</h3>
              <p style={{ color: 'hsl(var(--muted-foreground))' }}>
                2-year warranty on all furniture items for your peace of mind
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Visit Our Showroom</h3>
              <p>Mombasa Road, Nairobi, Kenya</p>
              <p> +254 700 123 456</p>
              <p>info@kenyafurniture.co.ke</p>
              <p> Mon - Sat: 9AM - 6PM</p>
              
              <h3 style={{ marginTop: '2rem' }}>Follow Us</h3>
              <div className="social-links">
                <a href="#" className="social-link">Facebook</a>
                <a href="#" className="social-link">Instagram</a>
                <a href="#" className="social-link">WhatsApp</a>
              </div>
            </div>
            
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  required 
                  placeholder="John Doe"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  className="form-input" 
                  required 
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="tel" 
                  className="form-input" 
                  required 
                  placeholder="+254 700 000 000"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Your Message</label>
                <textarea 
                  className="form-textarea" 
                  required 
                  placeholder="Tell us about your furniture needs..."
                ></textarea>
              </div>
              
              <button type="submit" className="submit-button">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 KFurniture. Premium Furniture for Kenyan Homes.</p>
        </div>
      </footer>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <ProductModal 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </>
  );
};

export default Index;
