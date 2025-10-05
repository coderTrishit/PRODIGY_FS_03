import React from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';

const CheckoutSummary = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  const total = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  const handlePlaceOrder = async () => {
    const token = localStorage.getItem('userToken');
    const items = cartItems.map(item => ({
      productId: item._id,
      quantity: item.quantity || 1
    }));

    try {
      await API.post('/orders/place', { items, total }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Order placed successfully');
      setCartItems([]);
      navigate('/order-confirmation');
    } catch (err) {
      alert('Order failed');
    }
  };

  const containerStyle = {
    width: '100%',
    minHeight: 'calc(100vh - 64px)',
    padding: '40px 24px',
    backgroundColor: '#f8f9fa',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const boxStyle = {
    backgroundColor: '#fff',
    padding: '32px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    maxWidth: '600px',
    width: '100%',
  };

  const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderBottom: '1px solid #eee',
  };

  const buttonStyle = {
    marginTop: '24px',
    padding: '12px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontWeight: '600',
    width: '100%',
    cursor: 'pointer',
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>🧾 Order Summary</h2>
        {cartItems.map(item => (
          <div key={item._id} style={itemStyle}>
            <span>{item.title} × {item.quantity || 1}</span>
            <span>₹{item.price * (item.quantity || 1)}</span>
          </div>
        ))}
        <p style={{ fontWeight: 'bold', fontSize: '1.1rem', marginTop: '16px' }}>
          Total: ₹{total}
        </p>
        <button style={buttonStyle} onClick={handlePlaceOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
};

export default CheckoutSummary;
