import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePageTracking } from "../../analytics/usePageTracking";
import { track } from "../../analytics/tracker"; // <-- import your tracking util

const LoansList: React.FC = () => {
  usePageTracking("Loan products page");

  const loans = [
    {
      name: "Home Loan",
      interestRate: "8.5% p.a.",
      tenure: "5 - 30 years",
      description:
        "Our Home Loan helps you purchase your dream house with flexible repayment options and quick approvals.",
    },
    {
      name: "Education Loan",
      interestRate: "9.2% p.a.",
      tenure: "1 - 10 years",
      description:
        "Pursue higher studies in India or abroad with our Education Loan offering competitive rates and easy EMIs.",
    },
    {
      name: "Personal Loan",
      interestRate: "10.5% p.a.",
      tenure: "1 - 5 years",
      description:
        "Get instant funds for personal needs like weddings, travel, or emergencies with minimal documentation.",
    },
  ];

  const [selectedLoan, setSelectedLoan] = useState<string | null>(null);
  const navigate = useNavigate();

  // Handles clicking on a loan card
  const handleSelect = (loanName: string) => {
    setSelectedLoan((prev) => (prev === loanName ? null : loanName));

    // If user expands a loan, capture "Loan Details Viewed" event
    if (selectedLoan !== loanName) {
      track('page_view', "LoansList", {
        loanType: loanName,
        action: "view_details",
        timestamp: new Date().toISOString(),
      });
    }
  };

  // Handles Apply Loan click
  const handleApplyClick = async (loanName: string) => {
    // try {
    //   const response = await fetch("https://api.example.com/check-login", {
    //     method: "GET",
    //     credentials: "include", // Include cookies for session-based authentication
    //   });

    //   if (response.ok) {
        track('form_interaction', "LoansList", {
          loanType: loanName,
          action: "apply_clicked",
          timestamp: new Date().toISOString(),
        });
        navigate(`/products/loans/${encodeURIComponent(loanName)}/apply`);
    //   } else {
    //     navigate("/login");
    //   }
    // } catch (error) {
    //   console.error("Error checking login status:", error);
    //   navigate("/login");
    // }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Loan Products</h2>
      <div className="row">
        {loans.map((loan) => (
          <div className="col-md-4 mb-4" key={loan.name}>
            <div
              className="card h-100 shadow-sm border-0"
              onClick={() => handleSelect(loan.name)}
              style={{ cursor: "pointer" }}
            >
              <div className="card-body text-center">
                <h5 className="card-title">{loan.name}</h5>
                <p className="text-muted mb-2">Click to view details</p>

                {selectedLoan === loan.name && (
                  <div className="mt-3 text-start">
                    <hr />
                    <p>
                      <strong>Interest Rate:</strong> {loan.interestRate}
                    </p>
                    <p>
                      <strong>Tenure:</strong> {loan.tenure}
                    </p>
                    <p>
                      <strong>Details:</strong> {loan.description}
                    </p>
                    <div className="text-center mt-3">
                      <Link
                        to={`/products/loans/${encodeURIComponent(loan.name)}/apply`}
                        className="btn btn-primary"
                        onClick={(e) => {
                          e.stopPropagation(); // prevent closing details
                          handleApplyClick(loan.name);
                        }}
                      >
                        Apply Loan
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoansList;
