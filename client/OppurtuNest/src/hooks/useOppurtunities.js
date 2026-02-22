// src/hooks/useOppurtunities.js
import { useContext } from "react";
import { OppurtunityContext } from "../context/OppurtunityContext";

const useOpportunities = () => {
  return useContext(OppurtunityContext);
};

export default useOpportunities;