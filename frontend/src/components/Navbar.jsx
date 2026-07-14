import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { getCartItemCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-container">
        <Link to="/home" className="nav-logo">
          Flavor<span>Dash</span>
        </Link>
        <div className="nav-links">
          <Link to="/menu" className="nav-link">Menu</Link>
          <Link to="/home" className="nav-link">How it Works</Link>
          <Link to="/home" className="nav-link">Cuisines</Link>
          <Link to="/home" className="nav-link">Locations</Link>
          {user && <Link to="/orders" className="nav-link">Orders</Link>}
        </div>
        <div className="nav-actions">
          <Link to="/cart" className="cart-icon">
            <ShoppingCart size={24} />
            <span className="cart-badge">{getCartItemCount()}</span>
          </Link>
          
          {user ? (
            <div className="nav-user-actions">
              <span className="nav-greeting">Hi, {user.name.split(' ')[0]}</span>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <button onClick={handleLogout} className="btn-primary logout-btn">Logout</button>
            </div>
          ) : (
            <div className="nav-auth-links">
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="btn-primary signup-btn">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
