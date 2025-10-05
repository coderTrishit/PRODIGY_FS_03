import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';

const AddProduct = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm(prev => ({ ...prev, image: file }));
    setPreview(URL.createObjectURL(file));
  };

  // Helper to convert file to base64 string
  const toBase64 = file =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');

    try {
      const base64Image = await toBase64(form.image);

      const payload = {
        title: form.name,
        description: form.description,
        price: form.price,
        imageUrl: base64Image,
      };

      await API.post('/products', payload, {
        headers: { 'Content-Type': 'application/json' },
      });

      setSuccess('Product added successfully!');
      setForm({ name: '', description: '', price: '', image: null });
      setPreview(null);

      // Navigate to product list after successful add
      navigate('/admin/list-product');
    } catch (error) {
      console.error(error.response?.data?.message || 'Error adding product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.title}>➕ Add New Product</h2>

        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
          rows={3}
          style={styles.textarea}
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="file"
          accept="image/png, image/jpeg"
          onChange={handleFileChange}
          required
          style={styles.fileInput}
        />

        {preview && (
          <div style={styles.previewBox}>
            <img src={preview} alt="Preview" style={styles.previewImage} />
          </div>
        )}

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Adding...' : 'Add Product'}
        </button>

        {success && <p style={styles.success}>{success}</p>}
      </form>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#f8f9fa',
    padding: '24px',
    borderRadius: '8px',
    boxShadow: '0 0 8px rgba(0,0,0,0.1)',
    maxWidth: '500px',
    margin: '40px auto',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  title: {
    textAlign: 'center',
    marginBottom: '16px',
    color: '#343a40',
  },
  input: {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '1rem',
  },
  textarea: {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    resize: 'vertical',
  },
  fileInput: {
    padding: '6px 0',
    fontSize: '1rem',
  },
  previewBox: {
    marginTop: '10px',
    textAlign: 'center',
  },
  previewImage: {
    maxWidth: '100%',
    height: 'auto',
    borderRadius: '4px',
    boxShadow: '0 0 4px rgba(0,0,0,0.2)',
  },
  button: {
    padding: '12px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: '0.3s ease',
  },
  success: {
    textAlign: 'center',
    color: '#28a745',
    fontWeight: 'bold',
    marginTop: '8px',
  },
};

export default AddProduct;
