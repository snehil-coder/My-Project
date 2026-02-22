import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={styles.sidebar}>
      <div style={styles.logoBox}>
        <span style={styles.logo}>O</span>
        <h3 style={styles.title}>OppurtuNest</h3>
      </div>

      <div style={styles.menu}>
        <Link to="/dashboard" style={styles.link}>🏠 Dashboard</Link>
        <Link to="/saved" style={styles.link}>⭐ Saved</Link>
        <Link to="/applications" style={styles.link}>📈 Applications</Link>
        <Link to="/profile" style={styles.link}>👤 Profile</Link>
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "230px",
    height: "100vh",
    background: "white",
    boxShadow: "var(--shadow)",
    padding: "25px 20px",
    position: "fixed",
    left: 0,
    top: 0
  },
  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "30px"
  },
  logo: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    background: "var(--teal)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontWeight: 700
  },
  title: {
    color: "var(--indigo)",
    fontWeight: 600,
    fontSize: "18px"
  },
  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },
  link: {
    padding: "12px",
    borderRadius: "var(--radius)",
    transition: "var(--transition)",
    fontWeight: 500
  }
};