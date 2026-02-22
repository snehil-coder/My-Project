// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Home() {
  const { user } = useAuth();

  return (
    <div style={{ minHeight: "calc(100vh - 70px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "60px 20px" }}>
      <img src="/logo.svg" alt="OppurtuNest" style={{ height: "140px", width: "auto", marginBottom: "40px", filter: "drop-shadow(0 0 30px rgba(100, 200, 200, 0.5))" }} />
      
      <h1 style={{ color: "#E2E8F0", fontSize: "3.5rem", fontWeight: 700, marginBottom: "20px", textShadow: "0 2px 10px rgba(0, 0, 0, 0.5)" }}>
        Welcome to <span style={{ color: "#64C8C8" }}>Opportunest</span>
      </h1>
      <p style={{ color: "#CBD5E0", maxWidth: "600px", fontSize: "1.1rem", marginBottom: "30px", textShadow: "0 1px 5px rgba(0, 0, 0, 0.3)" }}>
        Discover verified internships and scholarships personalized just for you.
      </p>
      {!user && (
        <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
          <Link to="/login">
            <button style={{
              backgroundColor: "#1E2A78",
              color: "white",
              padding: "12px 32px",
              border: "none",
              borderRadius: "8px",
              fontSize: "1rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 12px rgba(30, 42, 120, 0.3)"
            }} onMouseEnter={(e) => e.target.style.opacity = "0.9"} onMouseLeave={(e) => e.target.style.opacity = "1"}>
              Login
            </button>
          </Link>
          <Link to="/register">
            <button style={{
              backgroundColor: "#14A085",
              color: "white",
              padding: "12px 32px",
              border: "none",
              borderRadius: "8px",
              fontSize: "1rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 12px rgba(20, 160, 133, 0.3)"
            }} onMouseEnter={(e) => e.target.style.opacity = "0.9"} onMouseLeave={(e) => e.target.style.opacity = "1"}>
              Register
            </button>
          </Link>
        </div>
      )}
      {user && (
        <Link to="/dashboard">
          <button style={{
            backgroundColor: "#14A085",
            color: "white",
            padding: "12px 32px",
            border: "none",
            borderRadius: "8px",
            fontSize: "1rem",
            fontWeight: 600,
            cursor: "pointer",
            marginTop: "24px",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 12px rgba(20, 160, 133, 0.3)"
          }} onMouseEnter={(e) => e.target.style.opacity = "0.9"} onMouseLeave={(e) => e.target.style.opacity = "1"}>
            Go to Dashboard
          </button>
        </Link>
      )}
    </div>
  );
}