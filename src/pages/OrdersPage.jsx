import React, { useState, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import './OrdersPage.css';

const OrdersPage = () => {
  const [user] = useLocalStorage('user', null);
  const [orders, setOrders] = useLocalStorage('orders', []);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (user) {
      // In a real app, you would fetch orders for this user from an API
      // For now, we'll just use all orders from localStorage
      setFilteredOrders(orders);
    } else {
      setFilteredOrders([]);
    }
  }, [user, orders]);

  useEffect(() => {
    if (activeTab === 'all') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter(order => order.status === activeTab));
    }
  }, [activeTab, orders]);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatDeliveryDate = (deliveryInfo) => {
    return `${deliveryInfo.min} to ${deliveryInfo.max}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'status-confirmed';
      case 'Processing':
        return 'status-processing';
      case 'Shipped':
        return 'status-shipped';
      case 'Delivered':
        return 'status-delivered';
      case 'Cancelled':
        return 'status-cancelled';
      default:
        return '';
    }
  };

  if (!user) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="login-prompt">
            <i className="fas fa-lock"></i>
            <h2>Please Login to View Your Orders</h2>
            <p>You need to be logged in to view your order history.</p>
            <div className="login-actions">
              <a href="/login" className="btn">Login</a>
              <a href="/register" className="btn btn-outline">Register</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="page-title">Your Orders</h1>
        
        <div className="orders-tabs">
          <button 
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Orders
          </button>
          <button 
            className={`tab-btn ${activeTab === 'Confirmed' ? 'active' : ''}`}
            onClick={() => setActiveTab('Confirmed')}
          >
            Confirmed
          </button>
          <button 
            className={`tab-btn ${activeTab === 'Processing' ? 'active' : ''}`}
            onClick={() => setActiveTab('Processing')}
          >
            Processing
          </button>
          <button 
            className={`tab-btn ${activeTab === 'Shipped' ? 'active' : ''}`}
            onClick={() => setActiveTab('Shipped')}
          >
            Shipped
          </button>
          <button 
            className={`tab-btn ${activeTab === 'Delivered' ? 'active' : ''}`}
            onClick={() => setActiveTab('Delivered')}
          >
            Delivered
          </button>
        </div>
        
        {filteredOrders.length === 0 ? (
          <div className="no-orders">
            <i className="fas fa-box-open"></i>
            <h3>No Orders Found</h3>
            <p>You don't have any orders yet.</p>
            <a href="/products" className="btn">Start Shopping</a>
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h3 className="order-id">Order #{order.id}</h3>
                    <p className="order-date">Placed on {formatDate(order.date)}</p>
                  </div>
                  <div className={`order-status ${getStatusColor(order.status)}`}>
                    {order.status}
                  </div>
                </div>
                
                <div className="order-items">
                  {order.items.map(item => (
                    <div key={item.id} className="order-item">
                      <div className="item-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="item-details">
                        <h4 className="item-name">{item.name}</h4>
                        <p className="item-qty">Qty: {item.quantity}</p>
                      </div>
                      <div className="item-price">₹{(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
                
                <div className="order-footer">
                  <div className="order-total">
                    <span>Total: </span>
                    <span>₹{order.totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="order-delivery">
                    <i className="fas fa-truck"></i>
                    <span>Delivery by {formatDeliveryDate(order.estimatedDelivery)}</span>
                  </div>
                  <div className="order-actions">
                    <button className="btn btn-outline">View Details</button>
                    {order.status === 'Delivered' && (
                      <button className="btn">Buy Again</button>
                    )}
                    {order.status === 'Confirmed' && (
                      <button className="btn btn-outline">Cancel Order</button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;