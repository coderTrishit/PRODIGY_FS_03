import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';

const NAVBAR_HEIGHT = 64; // px, adjust if needed

const AdminLogin = () => {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'admin',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.role === 'user') {
      // Redirect user to user login page
      navigate('/login');
      return;
    }

    try {
      const res = await API.post('/auth/login', {
        email: form.email,
        password: form.password,
      });

      const { token, user } = res.data;

      localStorage.setItem('adminToken', token);
      localStorage.setItem('adminUser', JSON.stringify(user));

      if (user.role === 'admin') {
        alert('Welcome Admin!');
        navigate('/admin');
      } else {
        alert('You are not authorized as Admin.');
        navigate('/login');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Login failed');
    }
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: `calc(100vh - ${NAVBAR_HEIGHT}px)`, // fill remaining height below navbar
    margin: 0,
    padding: 0,
    backgroundColor: '#f3f4f6',
  };

  const formCard = {
    backgroundColor: '#fff',
    padding: '40px 32px',
    borderRadius: '10px',
    boxShadow: '0 8px 30px rgba(0,0,0,0.06)',
    width: '100%',
    maxWidth: '420px',
    boxSizing: 'border-box',
  };

  const headingStyle = {
    fontSize: '1.8rem',
    fontWeight: '700',
    marginBottom: '24px',
    color: '#212529',
    textAlign: 'center',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    marginBottom: '16px',
    border: '1px solid #ced4da',
    borderRadius: '6px',
    fontSize: '1rem',
    boxSizing: 'border-box',
  };

  const selectStyle = {
    ...inputStyle,
    backgroundColor: '#fff',
  };

  const buttonStyle = {
    width: '100%',
    padding: '12px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.3s ease',
  };

  return (
    <div style={containerStyle}>
      <form style={formCard} onSubmit={handleSubmit}>
        <h2 style={headingStyle}>Admin Login</h2>

        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          style={selectStyle}
        >
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
        <button type="submit" style={buttonStyle}>
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
