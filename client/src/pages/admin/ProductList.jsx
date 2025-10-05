import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await API.get('/products');
      setProducts(res.data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await API.delete(`/products/${id}`);
        fetchProducts(); // refresh list
      } catch (error) {
        console.error('Failed to delete product:', error);
      }
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto' }}>
      <h2>📦 Product List</h2>
      <button
        onClick={() => navigate('/admin/add-product')}
        style={{
          marginBottom: '20px',
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        ➕ Add Product
      </button>

      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {products.map(({ _id, title, description, price, imageUrl }) => (
            <li
              key={_id}
              style={{
                borderBottom: '1px solid #ccc',
                padding: '12px 0',
                display: 'flex',
                gap: '20px',
                alignItems: 'center',
              }}
            >
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt={title}
                  style={{
                    maxWidth: '100px',
                    height: 'auto',
                    borderRadius: '6px',
                    objectFit: 'cover',
                  }}
                />
              )}
              <div style={{ flex: 1 }}>
                <h3>{title}</h3>
                <p>{description}</p>
                <p>
                  <b>Price:</b> ${price}
                </p>
                <div style={{ marginTop: '10px' }}>
                  
                  <button
                    onClick={() => handleDelete(_id)}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#dc3545',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductList;
