import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { Trash2, Plus, Minus } from 'lucide-react';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const subtotal = getCartTotal();
  const tax = subtotal * 0.05; // 5% tax
  const deliveryFee = subtotal > 0 ? 3.99 : 0;
  const total = subtotal + tax + deliveryFee;

  const handleCheckout = () => {
    if (!user) {
      // Redirect to login, maybe pass a redirect state back to cart
      navigate('/login');
    } else {
      // In next phase, this will create an order and trigger Stripe payment
      alert('Proceeding to checkout...');
    }
  };

  return (
    <div className="cart-page container">
      <h1 className="cart-title">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart glass-panel">
          <h2>Your cart is empty!</h2>
          <p>Looks like you haven't added anything delicious yet.</p>
          <Link to="/menu" className="btn-primary" style={{ marginTop: '20px', display: 'inline-block' }}>
            Browse Menu
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-section">
            {cartItems.map((item) => (
              <div key={item.menuItem._id} className="cart-item glass-panel">
                <img 
                  src={item.menuItem.imageUrl} 
                  alt={item.menuItem.name} 
                  className="cart-item-img" 
                />
                <div className="cart-item-details">
                  <h3>{item.menuItem.name}</h3>
                  <p className="cart-item-desc">{item.menuItem.description}</p>
                  <div className="cart-item-price">${item.price.toFixed(2)}</div>
                </div>
                
                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button 
                      className="qty-btn"
                      onClick={() => updateQuantity(item.menuItem._id, item.quantity - 1)}
                    >
                      <Minus size={16} />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button 
                      className="qty-btn"
                      onClick={() => updateQuantity(item.menuItem._id, item.quantity + 1)}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.menuItem._id)}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary-section">
            <div className="cart-summary glass-panel">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (5%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <hr className="summary-divider" />
              <div className="summary-row total-row">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button 
                className="btn-primary checkout-btn"
                onClick={handleCheckout}
              >
                {user ? 'Proceed to Checkout' : 'Login to Checkout'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
