// src/pages/Login.jsx
import React, { useState } from "react";
import useAuth from "../hooks/useAuth.js";
import { loginUser } from "../utils/api.js";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await loginUser(email, password);
    if (res?.user) {
      login(res.user);
      navigate("/dashboard");
    } else {
      alert("Invalid login");
    }
  };

  return (
    <div style={{ minHeight: "calc(100vh - 70px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
      <img src="/logo.svg" alt="OppurtuNest" style={{ height: "100px", width: "auto", marginBottom: "40px", filter: "drop-shadow(0 0 20px rgba(100, 200, 200, 0.4))" }} />
      
      <div style={{ maxWidth: "400px", width: "100%", padding: "40px", background: "rgba(26, 35, 50, 0.85)", backdropFilter: "blur(10px)", borderRadius: "12px", boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3), 0 0 40px rgba(100, 200, 200, 0.08)", border: "1px solid rgba(100, 200, 200, 0.2)" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "30px", color: "#E2E8F0", textAlign: "center" }}>Login</h1>
        
        <form style={{ display: "flex", flexDirection: "column", gap: "16px" }} onSubmit={handleSubmit}>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: 600, color: "#CBD5E0" }}>Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input"
              style={{ width: "100%", padding: "12px", background: "rgba(36, 52, 71, 0.8)", border: "1px solid rgba(100, 200, 200, 0.3)", color: "#E2E8F0", borderRadius: "6px", fontSize: "14px", transition: "all 0.3s ease" }}
            />
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: 600, color: "#CBD5E0" }}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="input"
              style={{ width: "100%", padding: "12px", background: "rgba(36, 52, 71, 0.8)", border: "1px solid rgba(100, 200, 200, 0.3)", color: "#E2E8F0", borderRadius: "6px", fontSize: "14px", transition: "all 0.3s ease" }}
            />
          </div>
          
          <button type="submit" style={{ padding: "12px", background: "linear-gradient(135deg, #14A085 0%, #0d8066 100%)", color: "white", border: "none", borderRadius: "6px", fontSize: "16px", fontWeight: 600, cursor: "pointer", marginTop: "16px", transition: "all 0.3s ease", boxShadow: "0 4px 12px rgba(20, 160, 133, 0.3)" }} onMouseEnter={(e) => e.target.style.opacity = "0.9"} onMouseLeave={(e) => e.target.style.opacity = "1"}>
            Login
          </button>
        </form>
        
        <div style={{ marginTop: "24px", textAlign: "center", borderTop: "1px solid #2D3748", paddingTop: "24px" }}>
          <p style={{ color: "#CBD5E0", fontSize: "14px", marginBottom: "12px" }}>Don't have an account?</p>
          <Link to="/register">
            <button style={{ background: "#1E2A78", color: "#E2E8F0", padding: "10px 24px", border: "none", borderRadius: "6px", fontSize: "14px", fontWeight: 600, cursor: "pointer", transition: "all 0.3s ease", width: "100%" }} onMouseEnter={(e) => e.target.style.opacity = "0.9"} onMouseLeave={(e) => e.target.style.opacity = "1"}>
              Create Account
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}