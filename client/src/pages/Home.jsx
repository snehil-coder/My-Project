// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col items-center">

      {/* Hero Section */}
      <section className="w-full flex flex-col items-center py-20 md:py-32">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest mb-8 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          Next-Gen Career Launchpad
        </div>

        <h1 className="text-5xl md:text-7xl font-outfit font-extrabold text-white text-center leading-[1.1] max-w-4xl mb-8 animate-fade-in">
          Your Bridge to <br />
          <span className="bg-gradient-to-r from-accent via-teal-400 to-indigo-400 bg-clip-text text-transparent">
            World-Class Opportunities
          </span>
        </h1>

        <p className="max-w-xl text-center text-white/50 text-lg md:text-xl font-medium mb-12 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          OppurtuNest uses intelligent matching to connect you with verified internships,
          scholarships, and research roles from global tech leaders.
        </p>

        <div className="flex flex-wrap justify-center gap-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {user ? (
            <Link to="/dashboard">
              <button className="btn-premium btn-accent text-lg px-10 py-4 shadow-2xl shadow-accent/20">
                Go to Dashboard
              </button>
            </Link>
          ) : (
            <>
              <Link to="/register">
                <button className="btn-premium btn-accent text-lg px-10 py-4 shadow-2xl shadow-accent/20">
                  Begin Your Journey
                </button>
              </Link>
              <Link to="/login">
                <button className="btn-premium px-10 py-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                  Sign In
                </button>
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Feature Section */}
      <section className="w-full grid md:grid-cols-3 gap-8 py-20 px-4">
        <FeatureCard
          icon="🛡️"
          title="Verified Listings"
          desc="Every opportunity is vetted by our fraud-detection engine powered by advanced ML models."
        />
        <FeatureCard
          icon="⚡"
          title="Smart Matching"
          desc="Our proprietary algorithm matches role requirements against your unique skill profile with 95% accuracy."
        />
        <FeatureCard
          icon="🎓"
          title="Scholarship Access"
          desc="Exclusive access to corporate and government scholarships that usually fly under the radar."
        />
      </section>

      {/* Decorative Divider */}
      <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent to-transparent my-10 rounded-full opacity-20" />
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent/20 transition-all flex flex-col items-center text-center group">
      <div className="text-4xl mb-6 group-hover:scale-125 transition-transform duration-500">{icon}</div>
      <h3 className="text-xl font-outfit font-bold text-white mb-4">{title}</h3>
      <p className="text-sm text-white/40 leading-relaxed font-medium">
        {desc}
      </p>
    </div>
  );
}