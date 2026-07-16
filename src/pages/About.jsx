import "../pages.css";

function About() {
  return (
    <div className="page">
      <div className="page-hero">
        <h1>About ShopPortal</h1>
        <p className="subtitle">Great food, trusted brands, delivered fast.</p>
      </div>

      <div className="page-content">
        <p>
          Welcome to ShopPortal. We provide quality products from trusted
          brands at affordable prices.
        </p>
        <p>
          Our goal is to provide a simple and responsive shopping experience
          on desktop, tablet, and mobile devices.
        </p>
      </div>

      <div className="about-highlights">
        <div className="highlight-card">
          <span className="highlight-icon">🚀</span>
          <h3>Fast Delivery</h3>
          <p>Your order reaches you quickly, every time.</p>
        </div>
        <div className="highlight-card">
          <span className="highlight-icon">✅</span>
          <h3>Trusted Brands</h3>
          <p>We only partner with verified, quality brands.</p>
        </div>
        <div className="highlight-card">
          <span className="highlight-icon">💸</span>
          <h3>Fair Prices</h3>
          <p>Great quality that doesn't break the bank.</p>
        </div>
      </div>
    </div>
  );
}

export default About;
