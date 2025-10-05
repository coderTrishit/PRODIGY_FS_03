import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../../services/api';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', form);
      const { token, user } = res.data;

      localStorage.setItem('userToken', token);
      localStorage.setItem('userInfo', JSON.stringify(user));

      if (user.role === 'admin') {
        alert('Welcome, Admin!');
        navigate('/admin-dashboard');
      } else {
        alert('Welcome, User!');
        navigate('/');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed. Check your credentials.');
    }
  };

  const containerStyle = {
    width: '100%',
    minHeight: 'calc(100vh - 64px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: '40px 24px',
  };

  const formStyle = {
    backgroundColor: '#fff',
    padding: '32px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    maxWidth: '400px',
    width: '100%',
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    marginBottom: '16px',
    borderRadius: '6px',
    border: '1px solid #ccc',
  };

  const buttonStyle = {
    width: '100%',
    padding: '12px',
    backgroundColor: '#28a745',
    color: '#fff', // ✅ Fixed color
    border: 'none',
    borderRadius: '6px',
    fontWeight: '600',
    cursor: 'pointer',
  };

  const linkStyle = {
    marginTop: '12px',
    display: 'block',
    textAlign: 'center',
    color: '#007bff',
    textDecoration: 'none',
    fontSize: '14px',
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={inputStyle}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={inputStyle}
          required
        />
        <button type="submit" style={buttonStyle}>Login</button>

        {/* ✅ This link will now show properly */}
        <Link to="/signup" style={linkStyle}>
          Don't have an account? Please Signup
        </Link>
      </form>
    </div>
  );
};

export default Login;
