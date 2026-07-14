import './Orders.css';

const Orders = () => {
  return (
    <div className="orders-page container">
      <div className="orders-header">
        <h1 className="animate-fade-in">Your Orders</h1>
        <p className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Track and manage your past and current food deliveries.
        </p>
      </div>

      <div className="empty-orders glass-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="empty-icon">🍽️</div>
        <h2>No orders yet</h2>
        <p>Looks like you haven't placed any orders. Go to the menu to order some delicious food!</p>
      </div>
    </div>
  );
};

export default Orders;
