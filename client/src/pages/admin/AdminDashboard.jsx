import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddProduct from './AddProduct';

const AdminDashboard = () => {
  const [refresh, setRefresh] = useState(false);
  const navigate = useNavigate();

  const handleProductAdded = () => {
    setRefresh(prev => !prev);
  };

  const containerStyle = {
    width: '100%',
    minHeight: '100vh',
    backgroundColor: '#f4f6f9',
    display: 'flex',
    justifyContent: 'center',
    padding: '0px 20px 40px', // Remove top padding, keep bottom
  };

  const innerWrapperStyle = {
    width: '100%',
    maxWidth: '1200px',
    marginTop: '40px',
  };

  const sectionStyle = {
    backgroundColor: '#ffffff',
    padding: '32px',
    borderRadius: '10px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  };

  const titleStyle = {
    fontSize: '1.8rem',
    fontWeight: '600',
    color: '#343a40',
    borderBottom: '2px solid #e9ecef',
    paddingBottom: '12px',
  };

  const buttonStyle = {
    padding: '12px 20px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '1rem',
    alignSelf: 'flex-start',
    transition: 'background 0.3s ease',
  };

  const buttonHoverStyle = {
    backgroundColor: '#0056b3',
  };

  return (
    <div style={containerStyle}>
      <div style={innerWrapperStyle}>
        <div style={sectionStyle}>
          <h2 style={titleStyle}>➕ Add New Product</h2>
          <AddProduct onProductAdded={handleProductAdded} />
          <button
            style={buttonStyle}
            onClick={() => navigate('/admin/list-product')}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = buttonHoverStyle.backgroundColor}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = buttonStyle.backgroundColor}
          >
            🛍️ View Product List
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
