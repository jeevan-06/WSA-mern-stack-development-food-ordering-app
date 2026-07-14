import React, { useState, useEffect } from 'react';

const RestaurantManager = () => {
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form states
  const [restName, setRestName] = useState('');
  const [location, setLocation] = useState('');
  const [cuisine, setCuisine] = useState('');

  const [menuName, setMenuName] = useState('');
  const [menuDesc, setMenuDesc] = useState('');
  const [menuPrice, setMenuPrice] = useState('');
  const [menuCategory, setMenuCategory] = useState('');
  const [menuImg, setMenuImg] = useState('');

  useEffect(() => {
    fetchMyRestaurant();
  }, []);

  const fetchMyRestaurant = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/restaurants/me', {
        credentials: 'include'
      });
      const data = await res.json();
      
      if (res.ok && data.restaurant) {
        setRestaurant(data.restaurant);
        fetchMenu(data.restaurant._id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMenu = async (restaurantId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/menu/${restaurantId}`);
      const data = await res.json();
      if (res.ok) {
        setMenuItems(data.menuItems);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateRestaurant = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const res = await fetch('http://localhost:5000/api/restaurants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: restName, location, cuisine })
      });
      const data = await res.json();
      
      if (res.ok) {
        setRestaurant(data.restaurant);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Network error creating restaurant');
    }
  };

  const handleAddMenuItem = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const res = await fetch(`http://localhost:5000/api/menu/${restaurant._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ 
          name: menuName, 
          description: menuDesc, 
          price: Number(menuPrice), 
          category: menuCategory, 
          imageUrl: menuImg 
        })
      });
      const data = await res.json();
      
      if (res.ok) {
        // Clear form
        setMenuName(''); setMenuDesc(''); setMenuPrice(''); setMenuCategory(''); setMenuImg('');
        // Refresh menu
        fetchMenu(restaurant._id);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Network error adding menu item');
    }
  };

  if (loading) return <div>Loading restaurant data...</div>;

  return (
    <div className="restaurant-manager glass-panel">
      {error && <div className="auth-error">{error}</div>}

      {!restaurant ? (
        <div>
          <h2>Create Your Restaurant Profile</h2>
          <form onSubmit={handleCreateRestaurant} className="rm-form">
            <div className="rm-form-group">
              <label>Restaurant Name</label>
              <input type="text" value={restName} onChange={(e) => setRestName(e.target.value)} required />
            </div>
            <div className="rm-form-group">
              <label>Location (City/Area)</label>
              <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required />
            </div>
            <div className="rm-form-group">
              <label>Cuisine Type</label>
              <input type="text" value={cuisine} onChange={(e) => setCuisine(e.target.value)} required />
            </div>
            <button type="submit" className="btn-primary rm-submit">Create Restaurant</button>
          </form>
        </div>
      ) : (
        <div>
          <h2>Manage {restaurant.name}</h2>
          <p>Location: {restaurant.location} | Cuisine: {restaurant.cuisine}</p>
          
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '30px 0' }} />

          <h3>Add Menu Item</h3>
          <form onSubmit={handleAddMenuItem} className="rm-form">
            <div className="rm-form-group">
              <label>Item Name</label>
              <input type="text" value={menuName} onChange={(e) => setMenuName(e.target.value)} required />
            </div>
            <div className="rm-form-group">
              <label>Description</label>
              <textarea value={menuDesc} onChange={(e) => setMenuDesc(e.target.value)} required />
            </div>
            <div style={{ display: 'flex', gap: '20px' }}>
              <div className="rm-form-group" style={{ flex: 1 }}>
                <label>Price ($)</label>
                <input type="number" step="0.01" value={menuPrice} onChange={(e) => setMenuPrice(e.target.value)} required />
              </div>
              <div className="rm-form-group" style={{ flex: 1 }}>
                <label>Category</label>
                <input type="text" value={menuCategory} onChange={(e) => setMenuCategory(e.target.value)} placeholder="e.g. Tiffin" required />
              </div>
            </div>
            <div className="rm-form-group">
              <label>Image URL</label>
              <input type="text" value={menuImg} onChange={(e) => setMenuImg(e.target.value)} required />
            </div>
            <button type="submit" className="btn-primary rm-submit">Add to Menu</button>
          </form>

          <h3 style={{ marginTop: '40px' }}>Current Menu</h3>
          {menuItems.length === 0 ? (
            <p className="empty-state">No items in your menu yet.</p>
          ) : (
            <div className="menu-items-grid">
              {menuItems.map(item => (
                <div key={item._id} className="menu-item-card">
                  <img src={item.imageUrl} alt={item.name} className="menu-item-img" />
                  <div className="menu-item-info">
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                    <div className="menu-item-price">${item.price.toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RestaurantManager;
