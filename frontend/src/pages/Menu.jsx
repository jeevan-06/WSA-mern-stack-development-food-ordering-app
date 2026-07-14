import React, { useState, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import './Menu.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/menu');
      const data = await res.json();
      if (res.ok) {
        setMenuItems(data.menuItems);
      }
    } catch (err) {
      console.error('Failed to fetch menu:', err);
    } finally {
      setLoading(false);
    }
  };
  
  const categories = ['All', ...new Set(menuItems.map(item => item.category))];

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="menu-page container">
      <div className="menu-header">
        <h1 className="animate-fade-in">Our Menu</h1>
        <p className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Discover culinary masterpieces prepared by our expert chefs.
        </p>
      </div>
      
      <div className="category-filters animate-fade-in" style={{ animationDelay: '0.2s' }}>
        {categories.map(category => (
          <button 
            key={category}
            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>Loading real menu from database...</div>
      ) : menuItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', color: 'var(--text-secondary)' }}>
          No menu items found. Restaurant owners need to add items from their dashboard!
        </div>
      ) : (
        <div className="menu-grid">
          {filteredItems.map((item, index) => (
            <div 
              className="food-card glass-panel animate-slide-up" 
              key={item._id}
              style={{ animationDelay: `${0.1 * (index % 5)}s` }}
            >
              <div className="food-img-container">
                <img src={item.imageUrl} alt={item.name} className="food-img" />
                <span className="food-price">${item.price.toFixed(2)}</span>
              </div>
              <div className="food-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <button 
                  className="btn-primary add-to-cart-btn"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;
