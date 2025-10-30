import { useNavigate } from "react-router-dom";
import { Banknote, CreditCard, BarChart3, Boxes } from "lucide-react";

function App() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Loans",
      description: "Explore home, education, and personal loan options.",
      icon: <Banknote size={40} className="text-primary mb-2" />,
      route: "/products/loans",
    },
    {
      title: "Credit Cards",
      description: "Apply for premium and travel-friendly credit cards.",
      icon: <CreditCard size={40} className="text-success mb-2" />,
      route: "/products/credit-cards",
    },
    {
      title: "Investments",
      description: "Manage your equity, bonds, and mutual fund portfolios.",
      icon: <BarChart3 size={40} className="text-warning mb-2" />,
      route: "/products/investments",
    },
    // { if u want ENABLE THIS IN FUTURE
    //   title: "Structured Products",
    //   description: "Explore derivatives and structured investment products.",
    //   icon: <Boxes size={40} className="text-danger mb-2" />,
    //   route: "/structured-products",
    // },
    {
      title: "Analytic dashbord",
      description: "Explore derivatives and structured investment products.",
      icon: <Boxes size={40} className="text-danger mb-2" />,
      route: "/analytics-dashboard",
    },
  ];

  return (
    <>
      <div className="container py-5">
        <div className="d-flex justify-content-end">
          <button
            className="btn btn-primary"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
        <h1 className="text-center mb-5 fw-bold text-primary">
          Société Générale Digital Banking
        </h1>

        {/* Bootstrap Grid System */}
        <div className="row justify-content-center g-4">
          {cards.map((card) => (
            <div className="col-12 col-sm-6 col-lg-3 d-flex" key={card.title}>
              <div
                className="card shadow-sm border-0 text-center flex-fill p-3"
                onClick={() => navigate(card.route)}
                style={{
                  cursor: "pointer",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.transform =
                    "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.transform = "")
                }
              >
                <div className="card-body">
                  {card.icon}
                  <h5 className="card-title fw-bold mt-3">{card.title}</h5>
                  <p className="card-text text-muted">{card.description}</p>
                  <button
                    onClick={() => navigate(card.route)}
                    className="btn btn-outline-primary btn-sm mt-2"
                  >
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
