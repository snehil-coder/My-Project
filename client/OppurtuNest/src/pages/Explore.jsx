// src/pages/Explore.jsx
import React, { useEffect } from "react";
import { getOpportunities } from "../utils/api.js";
import useOpportunities from "../hooks/useOppurtunities.js";
import OppurtunutyCard from "../components/OppurtunutyCard.jsx";

export default function Explore() {
  const { opportunities, setOpportunities } = useOpportunities();

  useEffect(() => {
    async function fetchData() {
      const data = await getOpportunities();
      setOpportunities(data);
    }
    fetchData();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {opportunities.length === 0 ? (
        <p>Loading opportunities...</p>
      ) : (
        opportunities.map((op) => (
          <OppurtunutyCard key={op.id} opportunity={op} />
        ))
      )}
    </div>
  );
}