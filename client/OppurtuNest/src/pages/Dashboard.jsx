// src/pages/Dashboard.jsx
import React from "react";
import useAuth from "../hooks/useAuth.js";
import useOpportunities from "../hooks/useOppurtunities.js";
import OppurtunutyCard from "../components/OppurtunutyCard.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const { opportunities } = useOpportunities();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Welcome back, {user?.name || "Student"}!
      </h1>

      <h2 className="text-xl font-semibold mb-4">Top Matches</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {opportunities.map((op) => (
          <OppurtunutyCard key={op.id} opportunity={op} />
        ))}
      </div>
    </div>
  );
}