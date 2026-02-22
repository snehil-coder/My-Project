// src/pages/Explore.jsx
import React, { useEffect, useState } from "react";
import { getOpportunities } from "../utils/api.js";
import useOpportunities from "../hooks/useOpportunities.js";
import OpportunityCard from "../components/OpportunityCard.jsx";

export default function Explore() {
  const { opportunities, setOpportunities } = useOpportunities();
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const data = await getOpportunities();
      setOpportunities(data);
      setLoading(false);
    }
    fetchData();
  }, []);

  const filtered = opportunities.filter(op =>
    op.title?.toLowerCase().includes(search.toLowerCase()) ||
    op.company?.toLowerCase().includes(search.toLowerCase()) ||
    op.organization?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-10">
      {/* Page Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-outfit font-extrabold text-white">Explore Roles</h1>
          <p className="text-white/40 font-medium">Discover {opportunities.length} active internships and scholarships.</p>
        </div>

        <div className="relative group w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="text-white/30 group-focus-within:text-accent transition-colors">🔍</span>
          </div>
          <input
            type="text"
            placeholder="Search by role, company or field..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
          />
        </div>
      </div>

      {/* Grid Layout */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-96 rounded-2xl bg-white/5 animate-pulse border border-white/5" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 glass-card rounded-3xl">
          <span className="text-6xl mb-6">🏜️</span>
          <h2 className="text-2xl font-outfit font-bold text-white mb-2">No matching opportunities</h2>
          <p className="text-white/30">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 staggered-list">
          {filtered.map((op, idx) => (
            <div key={op.id} className="animate-fade-in" style={{ animationDelay: `${idx * 0.05}s` }}>
              <OpportunityCard opportunity={op} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}