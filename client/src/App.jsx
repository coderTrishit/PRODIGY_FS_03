import { useState } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

// Admin pages
import AddProduct from './pages/admin/AddProduct';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLogin from './pages/admin/AdminLogin';
import AdminSignup from './pages/admin/AdminSignup.jsx';
import ProductList from './pages/admin/ProductList';
// User pages
import Navbar from './components/Navbar.jsx';
import Cart from './pages/user/Cart';
import CheckoutSummary from './pages/user/CheckoutSummary';
import Login from './pages/user/Login';
import OrderConfirmation from './pages/user/OrderConfirmation';
import ProductGrid from './pages/user/ProductGrid';
import Signup from './pages/user/Signup';

function App() {
  const [token, setToken] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item._id !== id));
  };

  return (
    <Router>
      <Navbar cartCount={cartItems.length} />
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin setToken={setToken} />} />
        <Route path="/admin/add-product" element={<AddProduct token={token} />} />
        <Route path="/admin/products" element={<ProductList token={token} />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/signup" element={<AdminSignup />} />
        <Route path="/admin/list-product" element={<ProductList token={token}/>}/>

        {/* User Routes */}
        <Route path="/" element={<ProductGrid addToCart={addToCart} />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkout-summary" element={<CheckoutSummary cartItems={cartItems} setCartItems={setCartItems} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              removeFromCart={removeFromCart}
              setCartItems={setCartItems}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
