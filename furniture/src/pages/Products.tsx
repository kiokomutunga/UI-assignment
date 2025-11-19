import { useState } from 'react';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import CartModal from '@/components/CartModal';
import ProductModal from '@/components/ProductModal';
import { products, Product } from '@/data/products';

const Products = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <>
      <Header onCartClick={() => setIsCartOpen(true)} />
      
      <section className="section">
        <div className="container">
          <h1 className="section-title">Our Furniture Collection</h1>
          <p style={{ 
            textAlign: 'center', 
            color: 'hsl(var(--muted-foreground))', 
            marginBottom: '3rem',
            fontSize: '1.1rem'
          }}>
            Browse our complete catalog of premium furniture pieces
          </p>

          {/* Category Filter */}
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            marginBottom: '3rem'
          }}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className="cart-button"
                style={{
                  backgroundColor: selectedCategory === category 
                    ? 'hsl(var(--primary))' 
                    : 'hsl(var(--secondary))',
                  color: selectedCategory === category
                    ? 'hsl(var(--primary-foreground))'
                    : 'hsl(var(--secondary-foreground))'
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={setSelectedProduct}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              padding: '3rem',
              color: 'hsl(var(--muted-foreground))'
            }}>
              <p>No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 KenyaFurniture. Premium Furniture for Kenyan Homes.</p>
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

export default Products;
