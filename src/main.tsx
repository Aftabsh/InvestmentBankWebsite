import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import App from "./App";

import "./styles/globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from "./pages/Login";
import LoansList from "./pages/products/LoansList";
import LoanForm from "./pages/products/LoanForm";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import CreditCardsList from "./pages/products/CreditCardsList";
import InvestmentsList from "./pages/products/InvestmentsList";
// import type { JSX } from "react/jsx-runtime";

// const ProtectedRoute = ({ element }: { element: JSX.Element }) => {
//   const [isAuthenticated, setIsAuthenticated] = React.useState<boolean | null>(null);

//   React.useEffect(() => {
//     const checkLogin = async () => {
//       try {
//         const response = await fetch("https://api.example.com/check-login", {
//           method: "GET",
//           credentials: "include",
//         });
//         setIsAuthenticated(response.ok);
//       } catch {
//         setIsAuthenticated(false);
//       }
//     };
//     checkLogin();
//   }, []);

//   if (isAuthenticated === null) {
//     return <div>Loading...</div>;
//   }

//   return isAuthenticated ? element : <Navigate to="/login" />;
// };

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products/loans" element={<LoansList />} />
        <Route
          path="/products/loans/:loanType/apply"
          element={ <LoanForm />}
        />
        <Route path="/products/credit-cards" element={<CreditCardsList />} />
        <Route
          path="/products/credit-cards/:ccType/apply"
          element={ <LoanForm />}
        />
        <Route path="/products/investments" element={<InvestmentsList />} />
        <Route path="/analytics-dashboard" element={<AnalyticsDashboard />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
