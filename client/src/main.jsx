import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "../index.css";

import { AuthProvider } from "./context/AuthContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { OpportunityProvider } from "./context/OpportunityContext.jsx";
import { FilterProvider } from "./context/FilterContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <OpportunityProvider>
          <FilterProvider>
            <App />
          </FilterProvider>
        </OpportunityProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);