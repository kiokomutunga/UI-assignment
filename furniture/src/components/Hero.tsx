import "./hero.css";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="mini-text">Davici Furniture 2025</p>
        <h3 className="new-arrivals">NEW ARRIVALS</h3>

        <h1 className="title">Spring Collection</h1>

        <button className="shop-btn">Shop Now →</button>
      </div>

      <div className="hero-image">
        <img src="/chair1.png" alt="hero" />
      </div>
    </section>
  );
}
