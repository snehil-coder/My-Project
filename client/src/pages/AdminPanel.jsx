// src/pages/AdminPanel.jsx
import React from "react";

export default function AdminPanel() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="space-y-1">
        <h1 className="text-4xl font-outfit font-extrabold text-white">System Overview</h1>
        <p className="text-white/40 font-medium">Monitoring platform health and opportunity integrity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard label="Total Users" value="1,284" change="+12% this week" />
        <MetricCard label="Active Roles" value="415" change="+5 today" />
        <MetricCard label="Pending Verify" value="28" change="Require Action" alert />
        <MetricCard label="Flags raised" value="4" change="-80% from last month" />
      </div>

      <section className="glass-card p-8 rounded-3xl border border-white/5 min-h-[400px] flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-3xl mb-6">⚙️</div>
        <h2 className="text-2xl font-outfit font-bold text-white mb-2">Management Module Initializing</h2>
        <p className="text-white/40 max-w-sm font-medium">
          The data management layer is currently indexing new scholarship entries.
          Full CRUD operations will be available shortly.
        </p>
        <button className="btn-premium btn-accent mt-8 opacity-50 cursor-not-allowed">
          Access Database Shell
        </button>
      </section>
    </div>
  );
}

function MetricCard({ label, value, change, alert }) {
  return (
    <div className="glass-card p-6 rounded-2xl border border-white/5">
      <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.15em] mb-4">{label}</p>
      <div className="flex items-end justify-between">
        <h3 className="text-3xl font-outfit font-extrabold text-white">{value}</h3>
        <span className={`text-[10px] font-bold px-2 py-1 rounded bg-white/5 ${alert ? 'text-error animate-pulse' : 'text-accent'}`}>
          {change}
        </span>
      </div>
    </div>
  )
}