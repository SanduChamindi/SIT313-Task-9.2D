import React from "react";
import { useUser } from "./UserContext";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  return (
    <nav
      style={{
        width: "100%",
        background: "linear-gradient(135deg, #6d28d9 0%, #8b5cf6 100%)", // Purple gradient
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          fontWeight: "800",
          fontSize: "1.5rem",
          cursor: "pointer",
          userSelect: "none",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
        onClick={() => navigate("/")}
      >
        <span style={{ color: "#d8b4fe" }}>DEV</span>
        <span style={{ color: "#fff" }}>@</span>
        <span style={{ color: "#e9d5ff" }}>Deakin</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
        <button
          onClick={() => navigate("/plans")}
          style={navButtonStyle}
          title="Plans & Upgrades"
        >
          <span style={{ marginRight: "8px" }}>💎</span>Plans
        </button>
        <button
          onClick={() =>
            user?.subscription === "premium"
              ? navigate("/premium-dashboard")
              : navigate("/free-dashboard")
          }
          style={navButtonStyle}
          title="Dashboard"
        >
          <span style={{ marginRight: "8px" }}>📊</span>Dashboard
        </button>
        {user ? (
          <button onClick={logout} style={navButtonStyle}>
            <span style={{ marginRight: "8px" }}>🚪</span>Logout
          </button>
        ) : (
          <button onClick={() => navigate("/login")} style={navButtonStyle}>
            <span style={{ marginRight: "8px" }}>🔑</span>Login
          </button>
        )}
      </div>
    </nav>
  );
}

const navButtonStyle = {
  backgroundColor: "rgba(255, 255, 255, 0.15)",
  border: "none",
  color: "#fff",
  padding: "10px 18px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "1rem",
  transition: "all 0.3s ease",
  display: "flex",
  alignItems: "center",
  backdropFilter: "blur(5px)",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

export default function HomePage() {
  const { user } = useUser();
  const navigate = useNavigate();

  const isPremium = user?.subscription === "premium";

  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "calc(100vh - 72px)",
          background: "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)", // Soft purple background
          padding: "3rem 2rem",
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          color: "#4c1d95",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxSizing: "border-box",
        }}
      >
        <header
          style={{
            maxWidth: "900px",
            width: "100%",
            marginBottom: "3rem",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontSize: "3.5rem",
              fontWeight: "800",
              background: "linear-gradient(135deg, #6d28d9 0%, #8b5cf6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
              lineHeight: "1.2",
            }}
          >
            Welcome to DEV@Deakin
          </h1>
          <p
            style={{
              fontSize: "1.3rem",
              maxWidth: "700px",
              margin: "auto",
              color: "#6b21a8",
              lineHeight: "1.6",
            }}
          >
            {user
              ? `Hello, ${user.email}! You are currently ${
                  isPremium ? "a Premium" : "a Free"
                } user.`
              : "Your journey to skill mastery starts here. Please login or register."}
          </p>
        </header>

        {/* Feature cards */}
        <section
          style={{
            maxWidth: "1100px",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
            marginBottom: "3rem",
          }}
        >
          <FeatureBox
            icon="💻"
            title="Learn & Grow"
            description="Access tutorials, articles, and community projects to level up your skills."
            bgColor="linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)"
            hoverColor="#7c3aed"
          />
          <FeatureBox
            icon="🗣️"
            title="Community Support"
            description="Join lively discussions, ask questions, and collaborate with peers."
            bgColor="linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)"
            hoverColor="#9333ea"
          />
          <FeatureBox
            icon="🚀"
            title="Fast Updates"
            description="Stay ahead with the latest in tech and exclusive content."
            bgColor="linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)"
            hoverColor="#a855f7"
          />
        </section>

        {/* User-specific content */}
        {user ? (
          isPremium ? (
            <PremiumSection navigate={navigate} />
          ) : (
            <FreeSection navigate={navigate} />
          )
        ) : (
          <div
            style={{
              maxWidth: "700px",
              padding: "3rem",
              backgroundColor: "#fff",
              borderRadius: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              textAlign: "center",
              border: "1px solid rgba(0,0,0,0.05)",
            }}
          >
            <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>👋</div>
            <p style={{ fontSize: "1.3rem", marginBottom: "2rem", lineHeight: "1.7" }}>
              Join our community of developers and unlock a world of learning opportunities!
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <button
                onClick={() => navigate("/login")}
                style={{
                  padding: "14px 28px",
                  background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                  color: "white",
                  fontSize: "1.15rem",
                  fontWeight: "600",
                  borderRadius: "12px",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 6px 15px rgba(124,58,237,0.4)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                style={{
                  padding: "14px 28px",
                  background: "linear-gradient(135deg, #a855f7 0%, #9333ea 100%)",
                  color: "white",
                  fontSize: "1.15rem",
                  fontWeight: "600",
                  borderRadius: "12px",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 6px 15px rgba(168,85,247,0.4)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                Register
              </button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}

function FeatureBox({ icon, title, description, bgColor, hoverColor }) {
  return (
    <div
      style={{
        background: bgColor,
        borderRadius: "20px",
        padding: "2.5rem 2rem",
        textAlign: "center",
        boxShadow: "0 8px 24px rgba(0,0,0,0.07)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1.5rem",
        transition: "all 0.3s ease",
        border: `2px solid ${hoverColor}20`,
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = `0 12px 28px ${hoverColor}40`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.07)";
      }}
    >
      <div
        style={{
          fontSize: "3.5rem",
          transition: "transform 0.3s ease",
          transform: "scale(1)",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        {icon}
      </div>
      <h3
        style={{
          fontWeight: "700",
          fontSize: "1.5rem",
          color: hoverColor,
          margin: "0.5rem 0",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: "1.1rem",
          color: "#4c1d95",
          lineHeight: "1.7",
        }}
      >
        {description}
      </p>
    </div>
  );
}

function PremiumSection({ navigate }) {
  return (
    <section
      style={{
        maxWidth: "900px",
        width: "100%",
        background: "linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)",
        borderRadius: "20px",
        padding: "3rem",
        boxShadow: "0 10px 30px rgba(139,92,246,0.2)",
        border: "2px solid #8b5cf6",
        position: "relative",
      }}
    >
      <h2
        style={{
          color: "#6d28d9",
          fontSize: "2.2rem",
          fontWeight: "800",
          marginBottom: "1.5rem",
          textAlign: "center",
        }}
      >
        <span
          style={{
            background: "linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Premium Benefits
        </span>
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
          marginBottom: "2.5rem",
        }}
      >
        <BenefitItem emoji="🌟" title="Custom Profiles" description="Personalize with messages & banners" />
        <BenefitItem emoji="🎨" title="Exclusive Themes" description="Access premium layouts and styles" />
        <BenefitItem emoji="⚙️" title="Advanced Controls" description="Fine-tune your content experience" />
      </div>

      <div style={{ textAlign: "center" }}>
        <button
          onClick={() => navigate("/premium-dashboard")}
          style={{
            background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
            color: "white",
            padding: "16px 40px",
            fontSize: "1.2rem",
            fontWeight: "600",
            borderRadius: "14px",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 8px 20px rgba(124,58,237,0.4)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          Go to Premium Dashboard
        </button>
      </div>
    </section>
  );
}

function BenefitItem({ emoji, title, description }) {
  return (
    <div
      style={{
        backgroundColor: "rgba(255,255,255,0.8)",
        borderRadius: "14px",
        padding: "1.5rem",
        textAlign: "center",
        backdropFilter: "blur(5px)",
        border: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{emoji}</div>
      <h3 style={{ fontWeight: "700", color: "#6d28d9", marginBottom: "0.5rem" }}>{title}</h3>
      <p style={{ color: "#4c1d95", lineHeight: "1.6" }}>{description}</p>
    </div>
  );
}

function FreeSection({ navigate }) {
  return (
    <section
      style={{
        maxWidth: "900px",
        width: "100%",
        background: "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)",
        borderRadius: "20px",
        padding: "3rem",
        boxShadow: "0 10px 30px rgba(168,85,247,0.2)",
        border: "2px solid #a855f7",
      }}
    >
      <h2
        style={{
          fontSize: "2.2rem",
          fontWeight: "800",
          marginBottom: "1.5rem",
          textAlign: "center",
          background: "linear-gradient(135deg, #9333ea 0%, #a855f7 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Free User Highlights
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
          marginBottom: "2.5rem",
        }}
      >
        <BenefitItem emoji="💬" title="Community Forums" description="Participate in discussions and ask questions" />
        <BenefitItem emoji="📚" title="Learning Content" description="Access basic tutorials and articles" />
        <BenefitItem emoji="📰" title="Daily Updates" description="Get the latest tech news and tips" />
      </div>

      <div style={{ textAlign: "center" }}>
        <button
          onClick={() => navigate("/plans")}
          style={{
            background: "linear-gradient(135deg, #a855f7 0%, #9333ea 100%)",
            color: "white",
            padding: "16px 40px",
            fontSize: "1.2rem",
            fontWeight: "600",
            borderRadius: "14px",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 8px 20px rgba(168,85,247,0.4)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          Explore Premium Plans
        </button>
      </div>
    </section>
  );
}
