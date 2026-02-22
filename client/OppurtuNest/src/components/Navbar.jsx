import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.navbar} className="navbar">
      <div style={styles.left}>
        <Link to="/" style={styles.brand}>
          <img src="/logo.svg" alt="OppurtuNest" style={styles.logo} />
          <span style={{ fontSize: "20px", fontWeight: 700 }}>Opportunest</span>
        </Link>
      </div>

      <div style={styles.right}>
        <Link to="/login" style={styles.navLink}>Login</Link>
        <Link to="/register">
          <button style={styles.btnPrimary}>Get Started</button>
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    height: "70px",
    padding: "0 40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(26, 35, 50, 0.85)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 30px rgba(0, 0, 0, 0.3), 0 0 40px rgba(100, 200, 200, 0.1)",
    borderBottom: "1px solid rgba(100, 200, 200, 0.2)",
    position: "sticky",
    top: 0,
    zIndex: 10
  },
  brand: {
    display: "flex",
    alignItems: "center",
    fontSize: "22px",
    fontWeight: 700,
    color: "#64C8C8",
    gap: "12px",
    textDecoration: "none",
    cursor: "pointer",
    textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)"
  },
  logo: {
    height: "55px",
    width: "auto",
    filter: "drop-shadow(0 0 12px rgba(100, 200, 200, 0.6))"
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },
  navLink: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#CBD5E0",
    textDecoration: "none",
    cursor: "pointer",
    transition: "color 0.3s ease"
  },
  btnPrimary: {
    backgroundColor: "#14A085",
    color: "white",
    padding: "8px 20px",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 8px rgba(20, 160, 133, 0.2)"
  }
};