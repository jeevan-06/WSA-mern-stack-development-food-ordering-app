import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import RestaurantManager from '../components/RestaurantManager';
import './Dashboard.css';

const Dashboard = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="loading-spinner">Loading...</div>;
  }

  // Protect the route
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="dashboard-page container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="dashboard-subtitle">Welcome back, {user.name}!</p>
        <div className="role-badge">
          Role: {user.role === 'restaurant-owner' ? 'Restaurant Owner' : 'Customer'}
        </div>
      </div>

      <div className="dashboard-content">
        {user.role === 'restaurant-owner' ? (
          <RestaurantManager />
        ) : (
          <div className="customer-dashboard glass-panel">
            <h2>Your Past Orders</h2>
            <div className="empty-state">
              <p>You haven't placed any orders yet.</p>
              <button className="btn-primary" style={{ marginTop: '15px' }} onClick={() => window.location.href='/menu'}>
                Browse Menu
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
