// src/hooks/useOpportunities.js
import { useContext } from "react";
import { OpportunityContext } from "../context/OpportunityContext.jsx";

const useOpportunities = () => {
  return useContext(OpportunityContext);
};

export default useOpportunities;