import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./app/router";
import { AuthProvider } from "./context/AuthContext";
import { PortalDataProvider } from "./context/PortalDataContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <PortalDataProvider>
        <AppRouter />
      </PortalDataProvider>
    </AuthProvider>
  </BrowserRouter>
);