import React from "react";
import { Link, useNavigate } from "react-router-dom";
//import { usePageTracking } from "../../analytics/usePageTracking";
import { track } from "../../analytics/tracker";
import { usePageTracking } from "../../analytics/usePageTracking";

interface CardProduct {
  name: string;
  tagline: string;
  rewards: string;
  apr: string;
  annualFee: string;
  imageUrl: string;
  // applyLink: string;
}

const cardProducts: CardProduct[] = [
  {
    name: "Platinum Rewards Card",
    tagline: "5% cash back on travel & dining",
    rewards: "5% on travel & dining, 1% other",
    apr: "14.99% – 24.99% variable",
    annualFee: "₹0 first year, ₹2,500 next years",
    imageUrl: "/images/platinum-card.png",
    // applyLink: "/products/credit-cards/platinum-rewards/apply",
  },
  {
    name: "Student Starter Card",
    tagline: "Build credit with no annual fee",
    rewards: "1% on all purchases",
    apr: "19.99% variable",
    annualFee: "₹0",
    imageUrl: "/images/student-card.png",
    // applyLink: "/products/credit-cards/student-starter/apply",
  },
  {
    name: "Travel Elite Card",
    tagline: "Unlimited lounge access + global benefits",
    rewards: "2X points on airfare, hotel stays",
    apr: "17.99% variable",
    annualFee: "₹7,500 (waived first year)",
    imageUrl: "/images/travel-elite-card.png",
    // applyLink: "/products/credit-cards/travel-elite/apply",
  },
  // add more cards as needed
];

const CreditCardsList: React.FC = () => {
  const navigate = useNavigate();
  usePageTracking("CreditCards products page");

  const handleApplyClick = async (cardName: string) => {
    // try {
    //   const response = await fetch("https://api.example.com/check-login", {
    //     method: "GET",
    //     credentials: "include", // Include cookies for session-based authentication
    //   });

    //   if (response.ok) {
        track('form_interaction', "CreditcardList", {
          loanType: cardName,
          action: "apply_clicked",
          timestamp: new Date().toISOString(),
        });
        navigate(`/products/credit-cards/${encodeURIComponent(cardName)}/apply`);
    //   } else {
    //     navigate("/login");
    //   }
    // } catch (error) {
    //   console.error("Erkjlror checking login status:", error);
    //   navigate("/login");
    // }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="text-center mb-4">
        <h2>Choose Your Credit Card</h2>
        <p className="lead">Find the right card for your lifestyle and rewards.</p>
      </div>

      <div className="row">
        {cardProducts.map((card) => (
          <div key={card.name} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={card.imageUrl}
                className="card-img-top"
                alt={card.name}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{card.name}</h5>
                <p className="card-text text-muted">{card.tagline}</p>
                <ul className="list-unstyled mt-3 mb-4">
                  <li><strong>Rewards:</strong> {card.rewards}</li>
                  <li><strong>APR:</strong> {card.apr}</li>
                  <li><strong>Annual Fee:</strong> {card.annualFee}</li>
                </ul>
                <div className="mt-auto">
                   <div className="text-center mt-3">
                                        <Link
                                          to={`/products/credit-cards/${encodeURIComponent(card.name)}/apply`}
                                          className="btn btn-primary"
                                          onClick={(e) => {
                                            e.stopPropagation(); // prevent closing details
                                            handleApplyClick(card.name);
                                          }}
                                        >
                                          Apply
                                        </Link>
                                      </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <small className="text-muted">
          ⋆ Conditions apply. Offers valid subject to credit approval.
        </small>
      </div>
    </div>
  );
};

export default CreditCardsList;


