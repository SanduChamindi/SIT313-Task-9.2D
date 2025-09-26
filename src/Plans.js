// src/Plans.js
import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useUser } from "./UserContext";
import Navbar from "./Navbar";

export default function Plans() {
  const { user, logout, upgradeToPremium } = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("paid") === "true" && user) {
      console.log("Payment success detected via URL query.");
      (async () => {
        try {
          await upgradeToPremium();
          console.log("User upgraded to premium successfully.");
          alert("Payment successful! You are now a Premium user.");
          navigate("/premium-dashboard");
        } catch (error) {
          console.error("Upgrade failed:", error);
          alert("Upgrade failed. Please contact support.");
        }
      })();
    }
  }, [location.search, upgradeToPremium, navigate, user]);

  if (!user) return <p>Loading user...</p>;

  return (
    <>
      <Navbar role={user.subscription} onLogout={logout} />

      <div
        style={{
          maxWidth: "900px",
          margin: "2rem auto",
          padding: "1rem",
          fontFamily: "'Inter', sans-serif",
          color: "#4c1d95",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "2rem",
            fontSize: "2.5rem",
            fontWeight: "800",
            background: "linear-gradient(135deg, #6d28d9 0%, #8b5cf6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Subscription Plans for DEV@Deakin
        </h1>

        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <p style={{ fontSize: "1.2rem" }}>
            Hello, <strong>{user.email}</strong> (You are currently{" "}
            <strong
              style={{
                color: user.subscription === "premium" ? "#7c3aed" : "#6b7280",
              }}
            >
              {user.subscription === "premium" ? "Premium" : "Free"}
            </strong>
            )
          </p>

          {/* Logout Button */}
          <button
            onClick={logout}
            style={{
              background: "linear-gradient(135deg, #9333ea, #7c3aed)",
              color: "white",
              padding: "10px 24px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              marginBottom: "1rem",
              marginRight: "1rem",
              boxShadow: "0 4px 12px rgba(124,58,237,0.4)",
              fontWeight: "600",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-2px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            Logout
          </button>

          {/* Dashboard Button */}
          <button
            onClick={() =>
              navigate(
                user.subscription === "premium"
                  ? "/premium-dashboard"
                  : "/free-dashboard"
              )
            }
            style={{
              background: "linear-gradient(135deg, #a855f7, #9333ea)",
              color: "white",
              padding: "10px 24px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(168,85,247,0.4)",
              fontWeight: "600",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-2px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            Go to Dashboard
          </button>
        </div>

        {/* Plan Cards */}
        <div
          style={{
            display: "flex",
            gap: "2rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Free Plan Card */}
          <div
            style={{
              flex: "1 1 300px",
              border: "2px solid #8b5cf6",
              borderRadius: "16px",
              padding: "2rem",
              background: "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)",
              boxShadow: "0 8px 20px rgba(139,92,246,0.15)",
              transition: "all 0.3s ease",
              textAlign: "center",
            }}
          >
            <h2 style={{ color: "#7c3aed", fontWeight: "700", fontSize: "1.8rem" }}>
              Free Plan
            </h2>
            <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
              Enjoy basic access to DEV@Deakin features at no cost.
            </p>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                lineHeight: "1.8",
                fontSize: "1rem",
                color: "#4c1d95",
              }}
            >
              <li>✅ Basic access to posts and content</li>
              <li>✅ View-only permissions</li>
              <li>✅ Access to community discussions</li>
            </ul>
            <button
              disabled
              style={{
                marginTop: "2rem",
                padding: "12px 20px",
                backgroundColor: "#ddd6fe",
                color: "#6b7280",
                border: "none",
                borderRadius: "8px",
                cursor: "not-allowed",
                width: "100%",
                fontWeight: "600",
              }}
            >
              Current Plan
            </button>
          </div>

          {/* Premium Plan Card */}
          <div
            style={{
              flex: "1 1 300px",
              border: "2px solid #7c3aed",
              borderRadius: "16px",
              padding: "2rem",
              background: "linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)",
              boxShadow: "0 8px 24px rgba(124,58,237,0.25)",
              position: "relative",
              transition: "all 0.3s ease",
              textAlign: "center",
            }}
          >
            {/* Popular Badge */}
            <div
              style={{
                position: "absolute",
                top: "-12px",
                right: "-12px",
                background: "linear-gradient(135deg, #a855f7, #7c3aed)",
                color: "white",
                padding: "6px 14px",
                borderRadius: "30px",
                fontWeight: "bold",
                fontSize: "0.85rem",
                boxShadow: "0 4px 10px rgba(124,58,237,0.4)",
              }}
            >
              Popular
            </div>

            <h2 style={{ color: "#6d28d9", fontWeight: "700", fontSize: "1.8rem" }}>
              Premium Plan
            </h2>
            <p
              style={{
                fontSize: "1.3rem",
                marginBottom: "1.5rem",
                fontWeight: "bold",
                color: "#4c1d95",
              }}
            >
              $10/month - Full Access & Customization
            </p>

            <ul
              style={{
                listStyle: "none",
                padding: 0,
                lineHeight: "1.8",
                fontSize: "1rem",
                color: "#4c1d95",
              }}
            >
              <li>🌟 Customize messages and banners</li>
              <li>🎨 Choose from exclusive themes</li>
              <li>⚙️ Advanced content controls</li>
              <li>📊 Access analytics dashboard</li>
              <li>🚀 Priority admin & support</li>
            </ul>

            <button
              onClick={() => navigate("/payment")}
              disabled={user.subscription === "premium"}
              style={{
                marginTop: "2rem",
                padding: "14px 28px",
                background:
                  user.subscription === "premium"
                    ? "#a1a1aa"
                    : "linear-gradient(135deg, #9333ea, #7c3aed)",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor:
                  user.subscription === "premium" ? "not-allowed" : "pointer",
                width: "100%",
                fontWeight: "700",
                fontSize: "1rem",
                boxShadow:
                  user.subscription === "premium"
                    ? "none"
                    : "0 6px 15px rgba(124,58,237,0.4)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                if (user.subscription !== "premium") {
                  e.currentTarget.style.transform = "translateY(-2px)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {user.subscription === "premium"
                ? "You Have Premium"
                : "Choose Premium"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
