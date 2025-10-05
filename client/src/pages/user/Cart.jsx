import React from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = ({ cartItems, removeFromCart, setCartItems }) => {
  const navigate = useNavigate();

  // Update quantity for a specific item
  const updateQuantity = (id, qty) => {
    const updated = cartItems.map(item =>
      item._id === id ? { ...item, quantity: parseInt(qty) } : item
    );
    setCartItems(updated);
  };

  // Calculate total price
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  // Redirect to checkout summary
  const handleBuyNow = () => {
    navigate('/checkout-summary');
  };

  // Styles
  const containerStyle = {
    width: '100%',
    overflowX: 'hidden',
    minHeight: 'calc(100vh - 64px)',
    padding: '40px 24px',
    backgroundColor: '#f8f9fa',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  };

  const cartStyle = {
    width: '100%',
    maxWidth: '600px',
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '24px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
  };

  const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid #eee',
  };

  const buttonStyle = {
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    padding: '6px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
  };

  const selectStyle = {
    marginLeft: '12px',
    padding: '4px',
    borderRadius: '4px',
    border: '1px solid #ccc',
  };

  const buyButtonStyle = {
    backgroundColor: '#007bff',
    color: '#fff',
    padding: '12px',
    borderRadius: '6px',
    marginTop: '24px',
    width: '100%',
    fontWeight: '600',
    fontSize: '1rem',
    border: 'none',
    cursor: 'pointer',
  };

  const emptyStyle = {
    fontSize: '1.2rem',
    color: '#6c757d',
    textAlign: 'center',
    marginTop: '40px',
  };

  return (
    <div style={containerStyle}>
      <div style={cartStyle}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '24px' }}>🛒 Your Cart</h2>
        {cartItems.length === 0 ? (
          <p style={emptyStyle}>No items in cart.</p>
        ) : (
          <>
            {cartItems.map(item => (
              <div key={item._id} style={itemStyle}>
                <span>{item.title} - ₹{item.price}</span>
                <div>
                  <select
                    value={item.quantity || 1}
                    onChange={(e) => updateQuantity(item._id, e.target.value)}
                    style={selectStyle}
                  >
                    {[...Array(10)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1}</option>
                    ))}
                  </select>
                  <button style={buttonStyle} onClick={() => removeFromCart(item._id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <p style={{ fontWeight: 'bold', fontSize: '1.1rem', marginTop: '16px' }}>
              Total: ₹{total}
            </p>
            <button style={buyButtonStyle} onClick={handleBuyNow}>
              Buy Now
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
