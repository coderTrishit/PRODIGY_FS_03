import React from 'react';
import { Link } from 'react-router-dom';

const OrderConfirmation = () => {
  const containerStyle = {
    width: '100%',
    minHeight: 'calc(100vh - 64px)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f9fa',
    padding: '40px 24px',
    textAlign: 'center',
  };

  const boxStyle = {
    backgroundColor: '#fff',
    padding: '32px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    maxWidth: '500px',
    width: '100%',
  };

  const buttonStyle = {
    marginTop: '24px',
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    textDecoration: 'none',
    fontWeight: '600',
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h2>🎉 Order Placed Successfully!</h2>
        <p>Thank you for shopping with MyStore.</p>
        <p>Your order is being processed and will be delivered soon.</p>
        <Link to="/" style={buttonStyle}>Back to Home</Link>
      </div>
    </div>
  );
};

export default OrderConfirmation;
