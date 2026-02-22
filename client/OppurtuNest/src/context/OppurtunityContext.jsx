// src/context/OppurtunityContext.jsx
import { createContext, useState } from "react";

export const OppurtunityContext = createContext();

export const OppurtunityProvider = ({ children }) => {
  const [opportunities, setOpportunities] = useState([]);

  return (
    <OppurtunityContext.Provider value={{ opportunities, setOpportunities }}>
      {children}
    </OppurtunityContext.Provider>
  );
};