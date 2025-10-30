import React from "react";
import { Link } from "react-router-dom";

const NavBar: React.FC = () => (
  <nav style={{ padding: "1rem", background: "#003366", color: "#fff" }}>
    <Link to="/" style={{ color: "#fff", marginRight: "1rem" }}>Dashboard</Link>
    <Link to="/products/loans" style={{ color: "#fff", marginRight: "1rem" }}>Loans</Link>
    <Link to="/products/credit-cards" style={{ color: "#fff", marginRight: "1rem" }}>Credit Cards</Link>
    <Link to="/products/investments" style={{ color: "#fff", marginRight: "1rem" }}>Investments</Link>
    <Link to="/products/structured-products" style={{ color: "#fff", marginRight: "1rem" }}>Structured Products</Link>
    <Link to="/analytics-dashboard" style={{ color: "#fff" }}>Analytics</Link>
  </nav>
);

export default NavBar;
