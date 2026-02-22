import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import "./index.css";

import { AuthProvider } from "./context/AuthContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { OppurtunityProvider } from "./context/OppurtunityContext.jsx";
import { FilterProvider } from "./context/FilterContext.jsx";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <OppurtunityProvider>
            <FilterProvider>
              <App />
            </FilterProvider>
          </OppurtunityProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  </React.StrictMode>
);