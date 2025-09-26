// src/PremiumContent.js
import React from "react";
import { useUser } from "./UserContext";

export default function PremiumContent() {
  const { user } = useUser();

  // If user is NOT premium
  if (user.subscription !== "premium") {
    return (
      <div
        style={{
          padding: "2rem",
          textAlign: "center",
          maxWidth: "500px",
          margin: "3rem auto",
          background: "linear-gradient(135deg, #6B21A8, #4C1D95)",
          borderRadius: "12px",
          color: "white",
          fontFamily: "'Poppins', sans-serif",
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.25)",
        }}
      >
        <h2 style={{ marginBottom: "1rem", fontSize: "1.8rem" }}>Access Denied</h2>
        <p style={{ fontSize: "1rem", opacity: 0.9 }}>
          This content is only available to <strong>Premium users</strong>.
        </p>
      </div>
    );
  }

  // If user IS premium
  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "3rem auto",
        padding: "2rem",
        background: "linear-gradient(135deg, rgba(131,56,236,0.9), rgba(58,12,163,0.95))",
        borderRadius: "15px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        color: "#fff",
        fontFamily: "'Poppins', sans-serif",
        textAlign: "center",
      }}
    >
      <h1 style={{ marginBottom: "1.5rem", fontSize: "2rem", fontWeight: "600" }}>
        Premium Features Dashboard
      </h1>
      <p style={{ marginBottom: "2rem", fontSize: "1.1rem", opacity: 0.95 }}>
        Welcome <strong>{user.email}</strong>, enjoy your exclusive premium features!
      </p>

      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {[
          "✨ Customize your messages and banners",
          "🎨 Access advanced premium themes",
          "⚙️ Manage your content with enhanced controls",
          "📊 View detailed analytics",
          "🚀 Get priority admin and dedicated support",
        ].map((feature, index) => (
          <li
            key={index}
            style={{
              background: "rgba(255,255,255,0.1)",
              margin: "0.8rem 0",
              padding: "0.9rem 1rem",
              borderRadius: "10px",
              fontSize: "1rem",
              textAlign: "left",
              transition: "all 0.3s ease",
              cursor: "default",
            }}
            onMouseOver={(e) => {
              e.target.style.background = "rgba(255,255,255,0.2)";
              e.target.style.transform = "scale(1.02)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "rgba(255,255,255,0.1)";
              e.target.style.transform = "scale(1)";
            }}
          >
            {feature}
          </li>
        ))}
      </ul>

      {/* Footer button */}
      <div style={{ marginTop: "2rem" }}>
        <button
          onClick={() => alert("More premium tools coming soon!")}
          style={{
            padding: "12px 24px",
            background: "linear-gradient(135deg, #A855F7, #6B21A8)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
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
          Explore More Features
        </button>
      </div>
    </div>
  );
}
