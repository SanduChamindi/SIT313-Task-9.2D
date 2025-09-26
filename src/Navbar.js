import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ role }) {
  const navigate = useNavigate();

  const handleFeaturesClick = () => {
    if (role === "premium") {
      navigate("/premium-dashboard");
    } else {
      navigate("/free-dashboard");
    }
  };

  return (
    <>
      <style>{`
        .navbar {
          background: linear-gradient(90deg, #004080, #00264d);
          padding: 16px 32px;
          display: flex;
          align-items: center;
          gap: 28px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
        }
        .logo {
          font-weight: 800;
          font-size: 1.5rem;
          color: white;
          text-decoration: none;
          letter-spacing: 1px;
        }
        .nav-link {
          color: white;
          text-decoration: none;
          font-weight: 600;
          font-size: 1.1rem;
          position: relative;
          padding: 6px 8px;
          transition: color 0.25s ease;
        }
        .nav-link::after {
          content: "";
          position: absolute;
          width: 0%;
          height: 2.5px;
          background: white;
          bottom: -6px;
          left: 0;
          transition: width 0.35s ease;
          border-radius: 2px;
        }
        .nav-link:hover {
          color: #a0d8ff;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-button {
          background: transparent;
          border: 2.5px solid white;
          color: white;
          padding: 8px 20px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1.05rem;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.25s ease;
        }
        .nav-button:hover {
          background: rgba(255, 255, 255, 0.18);
          transform: translateY(-3px);
        }
        @media (max-width: 768px) {
          .navbar {
            flex-wrap: wrap;
            justify-content: center;
            gap: 16px;
            padding: 16px 20px;
          }
        }
      `}</style>

      <nav className="navbar">
        <Link to="/" className="logo">
          Home
        </Link>

        {role === "premium" ? (
          <>
            <Link to="/premium" className="nav-link">
              Premium Features
            </Link>
            <Link to="/settings" className="nav-link">
              Settings
            </Link>
          </>
        ) : (
          <button onClick={handleFeaturesClick} className="nav-button">
            Features
          </button>
        )}

        {role === "premium" && (
          <button onClick={handleFeaturesClick} className="nav-button">
            Features
          </button>
        )}
      </nav>
    </>
  );
}
