import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section container">
        <div className="hero-content animate-fade-in">
          <h1 className="hero-title">
            Premium Food <br />
            <span className="text-gradient">Delivered Fast</span>
          </h1>
          <p className="hero-subtitle">
            Experience the best culinary delights from top restaurants delivered straight to your door with real-time tracking.
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="btn-primary btn-large explore-btn">
              Explore Menu <ArrowRight size={20} />
            </Link>
          </div>

          <div className="hero-features-section">
            <h3 className="features-title">Taste. Track. Enjoy.</h3>
            <div className="features-grid">
              <div className="feature-card glass-panel">
                <div className="feature-icon">👨‍🍳</div>
                <h4>Top Restaurants</h4>
                <p>Curated menus from top local chefs.</p>
              </div>
              <div className="feature-card glass-panel">
                <div className="feature-icon">🛵</div>
                <h4>Express Delivery</h4>
                <p>Average delivery time under 30 minutes.</p>
              </div>
              <div className="feature-card glass-panel">
                <div className="feature-icon">📍</div>
                <h4>Order Tracking</h4>
                <p>Follow your meal step-by-step.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-image-container animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="circular-image-wrapper">
            <img 
              src="/images/main dish 1.png" 
              alt="Delicious premium food" 
              className="hero-image-circle"
            />
          </div>
          <div className="star-decoration top-right">✦</div>
          <div className="star-decoration bottom-right">✦</div>
        </div>
      </section>

      <section className="marquee-container">
        <h3 className="trusted-title-marquee container">Trusted by Leading Restaurants</h3>
        <div className="marquee-track">
          <div className="marquee-content">
            <div className="brand-logo"><img src="/brands/thalapakatti.png" alt="Thalappakatti" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/saravanabhavan.png" alt="Saravana Bhavan" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/taj.png" alt="Taj Biryani" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/ss -hydrabad.png" alt="SS Hyderabad" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/bhai.png" alt="Bhai Biryani" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/family.png" alt="Family Kitchen" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/grill.png" alt="Grill" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/image.png" alt="Partner Restaurant" className="brand-img" /></div>
            {/* Duplicate for infinite scroll */}
            <div className="brand-logo"><img src="/brands/thalapakatti.png" alt="Thalappakatti" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/saravanabhavan.png" alt="Saravana Bhavan" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/taj.png" alt="Taj Biryani" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/ss -hydrabad.png" alt="SS Hyderabad" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/bhai.png" alt="Bhai Biryani" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/family.png" alt="Family Kitchen" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/grill.png" alt="Grill" className="brand-img" /></div>
            <div className="brand-logo"><img src="/brands/image.png" alt="Partner Restaurant" className="brand-img" /></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
