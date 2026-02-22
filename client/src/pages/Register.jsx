// src/pages/Register.jsx
import React, { useState } from "react";
import useAuth from "../hooks/useAuth.js";
import { registerUser } from "../utils/api.js";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await registerUser(form);

    if (res?.user) {
      login(res.user);
      navigate("/onboarding"); // After register, go to onboarding for high-fidelity profile
    } else {
      setError("Registration failed. Please check your details.");
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="w-full max-w-md glass-card p-10 rounded-3xl border border-white/5 relative overflow-hidden animate-fade-in shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />

        <div className="text-center mb-8">
          <h1 className="text-3xl font-outfit font-extrabold text-white mb-2 underline decoration-accent/30 underline-offset-8">Join the Nest</h1>
          <p className="text-white/40 text-sm font-medium">Unlock 1,000+ verified opportunities</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-error/10 border border-error/20 text-error text-[10px] font-bold text-center uppercase tracking-widest">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Arjun Mehta"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">University Email</label>
            <input
              type="email"
              name="email"
              placeholder="arjun@uni.edu"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">Secure Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-sm tracking-widest uppercase transition-all shadow-lg ${loading ? 'bg-accent/50 cursor-not-allowed' : 'btn-accent shadow-accent/20 hover:scale-[1.02] active:scale-95 text-white'}`}
          >
            {loading ? "Creating Account..." : "Create Account 🚀"}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-white/5 pt-6">
          <p className="text-xs text-white/30 font-medium">
            Already registered? <Link to="/login" className="text-accent font-bold hover:underline">Sign in instead</Link>
          </p>
        </div>
      </div>
    </div>
  );
}