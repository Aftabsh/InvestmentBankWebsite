import React from "react";
import { usePageTracking } from "../../analytics/usePageTracking";

const COLORS = ["#007bff", "#28a745", "#ffc107", "#dc3545", "#6610f2"];

const investmentData = {
  Stocks: [
    { name: "Societe Generale", value: 55, change: 1.8, risk: "Low" },
    { name: "Apple Inc. (AAPL)", value: 1500, change: 2.5, risk: "Medium" },
    { name: "Tesla Inc. (TSLA)", value: 100, change: -1.1, risk: "High" },
  ],
  Bonds: [{ name: "US Treasury 10Y", value: 8000, change: 0.4, risk: "Low" }],
  "Mutual Funds": [
    { name: "HDFC Equity Fund", value: 12000, change: 1.2, risk: "Medium" },
  ],
  Crypto: [{ name: "Bitcoin (BTC)", value: 9000, change: -3.5, risk: "High" }],
  "Real Estate": [
    {
      name: "Rental Property - Mumbai",
      value: 20000,
      change: 0.5,
      risk: "Low",
    },
  ],
};

interface InvestmentItem {
  name: string;
  value: number;
  change: number;
  risk: string;
}

const InvestmentCard: React.FC<{ item: InvestmentItem }> = ({ item }) => {
  const riskColor =
    item.risk === "High"
      ? "danger"
      : item.risk === "Medium"
      ? "warning"
      : "success";

  return (
    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "15px" }}>
      <div className="card-body">
        <h5 className="card-title fw-bold text-primary">{item.name}</h5>
        <p className="card-text mb-2">
          💰 <strong>Value:</strong> {item.value.toLocaleString()} €
        </p>
        <p
          className={`fw-semibold mb-2 ${
            item.change >= 0 ? "text-success" : "text-danger"
          }`}
        >
          📈 Change: {item.change}%
        </p>
        <span className={`badge bg-${riskColor}`}>Risk: {item.risk}</span>
      </div>
    </div>
  );
};

const InvestmentsList = () => {
  usePageTracking("Investments Product Page");

  return (
    <div className="container py-5" style={{ background: "#f8f9fa", minHeight: "100vh" }}>
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-dark mb-3">
          <span className="text-primary">Investment Products</span>
        </h1>
        <p className="text-muted">
          A detailed view of your diversified investments with performance overview
        </p>
      </div>

      {/* Investment Categories */}
      {Object.entries(investmentData).map(([category, items], index) => (
        <div key={category} className="mb-5">
          <div
            className="p-3 mb-4 rounded text-white"
            style={{
              background: COLORS[index % COLORS.length],
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3 className="fw-bold mb-0">
              {category === "Stocks" && "📊 "}
              {category === "Bonds" && "💵 "}
              {category === "Mutual Funds" && "📈 "}
              {category === "Crypto" && "🪙 "}
              {category === "Real Estate" && "🏠 "}
              {category}
            </h3>
          </div>

          <div className="row">
            {items.map((item, i) => (
              <div key={i} className="col-md-4 col-sm-6">
                <InvestmentCard item={item} />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Footer Note */}
      <div className="text-center mt-4">
        <small className="text-muted">
          📊 Data shown for demonstration purposes only. Values are indicative.
        </small>
      </div>
    </div>
  );
};

export default InvestmentsList;
