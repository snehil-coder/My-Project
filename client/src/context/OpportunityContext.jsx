// src/context/OpportunityContext.jsx
import { createContext, useState } from "react";

export const OpportunityContext = createContext();

export const OpportunityProvider = ({ children }) => {
  const [opportunities, setOpportunities] = useState([]);

  return (
    <OpportunityContext.Provider value={{ opportunities, setOpportunities }}>
      {children}
    </OpportunityContext.Provider>
  );
};