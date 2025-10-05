import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';

const ProductGrid = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get('/products');
        setProducts(res.data);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError('Unable to load products. Please check your backend.');
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    navigate('/cart');
  };

  return (
    <div style={styles.container}>
      {error ? (
        <p style={styles.error}>{error}</p>
      ) : products.length === 0 ? (
        <p style={styles.loading}>Loading products...</p>
      ) : (
        <div style={styles.grid}>
          {products.map((product, index) => (
            <div
              key={product._id}
              style={{
                ...styles.card,
                ...(hoveredCard === index ? styles.cardHover : {}),
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <img src={product.imageUrl} alt={product.title} style={styles.image} />
              <h3 style={styles.title}>{product.title}</h3>
              <p>{product.description}</p> {/* 👈 Product description added here */}
              <p style={styles.price}>₹{product.price}</p>
              <button style={styles.button} onClick={() => handleAddToCart(product)}>
                🛒 Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    padding: '40px 24px',
    background: 'linear-gradient(to top left, #00f7ffff, #6aff00ff)',
    boxSizing: 'border-box',
    fontFamily: 'Segoe UI, Roboto, sans-serif',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '32px',
    justifyContent: 'center',
    alignItems: 'stretch',
  },
  card: {
    background: 'linear-gradient(to top left, #ffffffff, #6cedfbff)',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    cursor: 'pointer',
  },
  cardHover: {
    transform: 'translateY(-6px)',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.12)',
    background: 'linear-gradient(to top left, #ffff8e, #8c00ffff)',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '10px',
    marginBottom: '16px',
  },
  title: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#212529',
    marginBottom: '10px',
  },
  price: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#000dffff',
    marginBottom: '16px',
  },
  button: {
    padding: '12px 20px',
    backgroundColor: '#00ff11ff',
    color: '#000000ff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease, transform 0.2s ease',
  },
  loading: {
    fontSize: '1.2rem',
    textAlign: 'center',
    color: '#6c757d',
  },
  error: {
    fontSize: '1.2rem',
    textAlign: 'center',
    color: '#dc3545',
  },
};

export default ProductGrid;