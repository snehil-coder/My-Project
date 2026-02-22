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
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await loginUser(email, password);

    if (res?.user) {
      login(res.user);
      navigate("/dashboard");
    } else {
      setError("Invalid credentials. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="w-full max-w-md glass-card p-10 rounded-3xl border border-white/5 relative overflow-hidden animate-fade-in">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />

        <div className="text-center mb-8">
          <h1 className="text-3xl font-outfit font-extrabold text-white mb-2">Welcome Back</h1>
          <p className="text-white/40 text-sm font-medium">Continue your professional journey</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-error/10 border border-error/20 text-error text-xs font-bold text-center animate-shake">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">Email Address</label>
            <input
              type="email"
              placeholder="name@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">Security Key</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-sm tracking-widest uppercase transition-all shadow-lg ${loading ? 'bg-accent/50 cursor-not-allowed' : 'btn-accent shadow-accent/20 hover:scale-[1.02] active:scale-95 text-white'}`}
          >
            {loading ? "Authenticating..." : "Sign In"}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-white/5 pt-6">
          <p className="text-xs text-white/30 font-medium">
            New to OppurtuNest? <Link to="/register" className="text-accent font-bold hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}