// src/Payment.js
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Payment() {
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!window.Stripe) {
      alert("Stripe.js not loaded. Please refresh.");
      console.error("Stripe.js not loaded.");
      return;
    }

    const stripePublicKey =
      "pk_test_51RuR0H2VLPjslE5Bdli97SK4EMFmB784s7MXXCfx1NFgY2HdIYcKWhvZx8m59ZuEiAJ2sfBcuaZpqEwN7I7WXmTA000OqUpLQx";
    const stripe = window.Stripe(stripePublicKey);

    try {
      const { error } = await stripe.redirectToCheckout({
        lineItems: [{ price: "price_1RuR5X2VLPjslE5BTd7RRtA3", quantity: 1 }],
        mode: "subscription",
        successUrl: window.location.origin + "/premium-dashboard",
        cancelUrl: window.location.origin + "/plans",
      });

      if (error) {
        console.error("Stripe Checkout redirect failed:", error.message);
        alert("Payment failed: " + error.message);
      }
    } catch (err) {
      console.error("Error during Stripe Checkout:", err.message);
      alert("Error during payment: " + err.message);
    }
  };

  return (
    <div
      style={{
        maxWidth: "420px",
        margin: "3rem auto",
        padding: "2rem",
        textAlign: "center",
        borderRadius: "15px",
        background:
          "linear-gradient(135deg, rgba(131,56,236,0.9), rgba(58,12,163,0.95))",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        color: "#fff",
        fontFamily: "'Poppins', sans-serif",
        transition: "all 0.3s ease",
      }}
    >
      <h2 style={{ marginBottom: "1rem", fontSize: "1.8rem", fontWeight: "600" }}>
        Premium Plan Payment
      </h2>
      <p style={{ marginBottom: "2rem", fontSize: "1.1rem" }}>
        Unlock all premium features for just <strong>$10/month</strong>.
      </p>

      {/* Stripe Payment Button */}
      <button
        onClick={handleCheckout}
        style={{
          padding: "12px 24px",
          background: "linear-gradient(135deg, #A855F7, #6B21A8)",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          fontSize: "1rem",
          fontWeight: "600",
          cursor: "pointer",
          width: "100%",
          boxShadow: "0 5px 15px rgba(168,85,247,0.4)",
          transition: "all 0.3s ease",
        }}
        onMouseOver={(e) =>
          (e.target.style.background = "linear-gradient(135deg, #9333EA, #4C1D95)")
        }
        onMouseOut={(e) =>
          (e.target.style.background = "linear-gradient(135deg, #A855F7, #6B21A8)")
        }
      >
        Pay with Stripe
      </button>

      {/* Back Button */}
      <button
        onClick={() => navigate("/plans")}
        style={{
          marginTop: "1.5rem",
          background: "transparent",
          border: "2px solid #E9D5FF",
          color: "#E9D5FF",
          padding: "10px 20px",
          borderRadius: "8px",
          fontSize: "0.95rem",
          fontWeight: "500",
          cursor: "pointer",
          transition: "all 0.3s ease",
          width: "100%",
        }}
        onMouseOver={(e) => {
          e.target.style.background = "#E9D5FF";
          e.target.style.color = "#4B0082";
        }}
        onMouseOut={(e) => {
          e.target.style.background = "transparent";
          e.target.style.color = "#E9D5FF";
        }}
      >
        Back to Plans
      </button>
    </div>
  );
}
