import { Link, useLocation } from "react-router-dom";

export default function Navbar({ cartCount = 0 }) {
  const { pathname } = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/cart", label: "Cart" },
    { to: "/admin/login", label: "Admin" },
  ];

  const styles = {
    outerWrapper: {
      width: "100vw",
      backgroundColor: "#ffffffff",
      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      position: "sticky",
      top: 0,
      zIndex: 999,
    },
    navbar: {
      maxWidth: "1400px", // perfect for PC screens
      margin: "0 auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px 40px",
      height: "72px",
    },
    brandSection: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
    brand: {
      fontSize: "1.8rem",
      fontWeight: "bold",
      textDecoration: "none",
      color: "#222",
    },
    tagline: {
      fontSize: "0.95rem",
      color: "#777",
    },
    links: {
      display: "flex",
      alignItems: "center",
      gap: "24px",
    },
    link: {
      textDecoration: "none",
      color: "#444",
      fontSize: "1rem",
      padding: "8px 14px",
      borderRadius: "6px",
      transition: "all 0.3s ease",
      fontWeight: 500,
    },
    linkActive: {
      backgroundColor: "#e9ecef",
      color: "#007bff",
      fontWeight: 600,
    },
    cartBtn: {
      display: "inline-flex",
      alignItems: "center",
      backgroundColor: "#007bff",
      color: "#fff",
      padding: "8px 16px",
      borderRadius: "6px",
      fontWeight: "500",
      textDecoration: "none",
      fontSize: "1rem",
    },
    cartBadge: {
      marginLeft: "8px",
      backgroundColor: "#fff",
      color: "#007bff",
      fontSize: "0.75rem",
      fontWeight: "bold",
      padding: "2px 8px",
      borderRadius: "12px",
      border: "1px solid #007bff",
    },
  };

  return (
    <div style={styles.outerWrapper}>
      <header style={styles.navbar}>
        <div style={styles.brandSection}>
          <Link to="/" style={styles.brand}>🛒 Apna Store</Link>
          <span style={styles.tagline}>Premium products • Fast checkout</span>
        </div>

        <nav style={styles.links}>
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              style={{
                ...styles.link,
                ...(pathname === l.to ? styles.linkActive : {}),
              }}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/cart" style={styles.cartBtn}>
            Cart <span style={styles.cartBadge}>{cartCount}</span>
          </Link>
        </nav>
      </header>
    </div>
  );
}
