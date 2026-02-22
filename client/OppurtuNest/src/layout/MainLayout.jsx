// src/layout/MainLayout.jsx
import Navbar from "../components/Navbar";
import useTheme from "../hooks/useTheme";

const MainLayout = ({ children }) => {
  const { theme } = useTheme();

  return (
    <div style={{
      minHeight: "100vh",
      background: theme === "light"
        ? "linear-gradient(135deg, #F5F7FA 0%, #E4ECF7 100%)"
        : "#0F172A",
      color: theme === "light" ? "#1a1a1a" : "#ffffff",
      display: "flex",
      flexDirection: "column"
    }}>
      <Navbar />

      <main style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "24px",
        width: "100%",
        flex: 1
      }}>
        {children}
      </main>
    </div>
  );
};

export default MainLayout;