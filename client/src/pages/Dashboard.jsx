// src/pages/Dashboard.jsx
import React from "react";
import useAuth from "../hooks/useAuth.js";
import useOpportunities from "../hooks/useOpportunities.js";
import OpportunityCard from "../components/OpportunityCard.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const { opportunities } = useOpportunities();

  // Sort and filter for "Top Matches"
  const topMatches = [...opportunities].sort((a, b) => (b.match || 0) - (a.match || 0)).slice(0, 6);

  return (
    <div className="space-y-12">
      {/* Welcome & Stats Section */}
      <section className="flex flex-col lg:flex-row gap-8 items-stretch">
        <div className="flex-1 glass-card p-8 rounded-3xl flex flex-col justify-center">
          <span className="text-accent font-bold tracking-widest text-[10px] uppercase mb-2 block animate-fade-in">Student Workspace</span>
          <h1 className="text-4xl font-outfit font-extrabold text-white mb-4">
            Welcome back, {user?.name?.split(' ')[0] || "Scholar"} 👋
          </h1>
          <p className="text-white/40 font-medium max-w-md">
            Your AI matching engine has processed {opportunities.length} new roles since your last visit.
            Based on your {user?.onboarding?.field || 'tech'} profile, we've found several high-credibility matches.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 h-full">
          <StatCard label="Matches" value={opportunities.length} icon="🎯" color="text-accent" />
          <StatCard label="Saved" value="12" icon="⭐" color="text-warning" />
          <StatCard label="Success Rate" value="94%" icon="📈" color="text-white" />
        </div>
      </section>

      {/* Main Content Area */}
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-outfit font-bold text-white tracking-tight">Smart Match Feed</h2>
            <p className="text-xs text-white/30 font-bold uppercase tracking-widest">Optimized for your career goals</p>
          </div>
          <button className="text-xs font-bold text-accent hover:underline">View All Matches →</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 staggered-list">
          {topMatches.length === 0 ? (
            [1, 2, 3].map(i => <div key={i} className="h-64 rounded-2xl bg-white/5 animate-pulse border border-white/5" />)
          ) : (
            topMatches.map((op, idx) => (
              <div key={op.id} className="animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <OpportunityCard opportunity={op} />
              </div>
            ))
          )}
        </div>
      </div>

      {/* Profile Completion Callout */}
      {!user?.onboarding?.profileCompletion || user.onboarding.profileCompletion < 100 ? (
        <div className="glass-card p-6 rounded-2xl border border-accent/20 flex flex-col md:flex-row items-center justify-between gap-6 bg-accent/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-accent border-t-transparent animate-spin flex items-center justify-center text-accent font-bold text-xs uppercase">
              {user?.onboarding?.profileCompletion || 0}%
            </div>
            <div>
              <h4 className="font-outfit font-bold text-white">Complete your profile</h4>
              <p className="text-xs text-white/40">Higher completion leads to 3x better matches.</p>
            </div>
          </div>
          <button className="btn-premium btn-accent whitespace-nowrap px-6 py-2.5">
            Update Profile
          </button>
        </div>
      ) : null}
    </div>
  );
}

function StatCard({ label, value, icon, color }) {
  return (
    <div className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center text-center min-w-[120px]">
      <span className="text-2xl mb-2">{icon}</span>
      <span className={`text-2xl font-outfit font-extrabold ${color}`}>{value}</span>
      <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold mt-1">{label}</span>
    </div>
  )
}