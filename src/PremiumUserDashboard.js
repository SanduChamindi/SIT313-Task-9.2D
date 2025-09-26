import React, { useState } from "react";

const features = [
  { title: "Custom Messages & Banners", emoji: "✉️" },
  { title: "Themes & Layouts", emoji: "🎨" },
  { title: "Advanced Content Controls", emoji: "⚙️" },
  { title: "Analytics Dashboard", emoji: "📊" },
  { title: "Priority Support", emoji: "🚀" },
];

const toId = (str) =>
  str
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

export default function PremiumUserDashboard() {
  const [pageBackground, setPageBackground] = useState("#f5e9ff");

  const [customMessage, setCustomMessage] = useState(
    "Welcome to my DEV@Deakin Premium Dashboard!"
  );
  const [bannerColor, setBannerColor] = useState("#9333EA");

  const [contentVisibility, setContentVisibility] = useState({
    posts: true,
    comments: true,
    profileInfo: true,
  });

  const [analytics] = useState({
    postsCount: 123,
    commentsCount: 456,
    profileViews: 7890,
    engagementRate: "72%",
  });

  const [supportMessages, setSupportMessages] = useState([
    {
      from: "support",
      text: "Hi! How can we assist you today?",
      time: "10:00 AM",
    },
  ]);
  const [userInput, setUserInput] = useState("");

  const scrollToFeature = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const themeColors = [
    { name: "Lavender", color: "#f5e9ff" },
    { name: "Dark Purple", color: "#2e0a4f" },
    { name: "Rose", color: "#fce1f0" },
    { name: "White", color: "#ffffff" },
    { name: "Deep Black", color: "#000000" },
  ];

  const sendMessage = () => {
    if (userInput.trim() === "") return;
    setSupportMessages((msgs) => [
      ...msgs,
      { from: "user", text: userInput, time: new Date().toLocaleTimeString() },
      {
        from: "support",
        text: "Thanks for reaching out! Our team will reply shortly.",
        time: new Date(new Date().getTime() + 1000).toLocaleTimeString(),
      },
    ]);
    setUserInput("");
  };

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "2rem auto",
        padding: "1rem 3rem",
        backgroundColor: pageBackground,
        borderRadius: "16px",
        minHeight: "100vh",
        boxSizing: "border-box",
        transition: "background-color 0.5s ease",
        color: pageBackground === "#000000" ? "#fff" : "#4c1d95",
        fontFamily: "'Poppins', sans-serif",
        boxShadow: "0 8px 25px rgba(147, 51, 234, 0.3)",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "1rem",
          color: "#6B21A8",
          fontSize: "2.2rem",
          fontWeight: "700",
        }}
      >
        Welcome to DEV@Deakin Premium Dashboard
      </h1>
      <p
        style={{
          fontSize: "1.2rem",
          textAlign: "center",
          maxWidth: "750px",
          margin: "0 auto 3rem auto",
          color: pageBackground === "#000000" ? "#ddd" : "#6B21A8",
        }}
      >
        Explore your premium features. Click a card to jump directly to that section.
      </p>

      {/* Feature Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "2rem",
          marginBottom: "3rem",
        }}
      >
        {features.map(({ title, emoji }) => (
          <FeatureCard
            key={title}
            title={title}
            emoji={emoji}
            onClick={() => scrollToFeature(toId(title))}
            pageBackground={pageBackground}
          />
        ))}
      </div>

      {/* Custom Messages & Banners */}
      <section id={toId("Custom Messages & Banners")} style={sectionStyle(pageBackground)}>
        <h2>✉️ Custom Messages & Banners</h2>
        <p style={{ marginBottom: "1.2rem", fontSize: "1rem" }}>
          Personalize your profile with custom messages and eye-catching banners.
        </p>
        <div
          style={{
            background: bannerColor,
            color: "#fff",
            padding: "1rem 2rem",
            borderRadius: "10px",
            fontWeight: "600",
            fontSize: "1.2rem",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            marginBottom: "1rem",
          }}
        >
          {customMessage}
        </div>
        <textarea
          rows={3}
          value={customMessage}
          onChange={(e) => setCustomMessage(e.target.value)}
          placeholder="Type your custom message..."
          style={{
            width: "100%",
            borderRadius: "8px",
            padding: "10px",
            fontSize: "1rem",
            border: "1px solid #d1b3f9",
            marginBottom: "1rem",
            resize: "vertical",
            boxSizing: "border-box",
          }}
        />
        <div>
          <label htmlFor="bannerColor" style={{ fontWeight: "600" }}>
            Banner Color:
          </label>
          <input
            id="bannerColor"
            type="color"
            value={bannerColor}
            onChange={(e) => setBannerColor(e.target.value)}
            style={{
              marginLeft: "0.5rem",
              cursor: "pointer",
              width: "60px",
              height: "35px",
              border: "1px solid #6B21A8",
            }}
          />
        </div>
      </section>

      {/* Themes & Layouts */}
      <section id={toId("Themes & Layouts")} style={sectionStyle(pageBackground)}>
        <h2>🎨 Themes & Layouts</h2>
        <p style={{ marginBottom: "1rem" }}>Choose from premium themes:</p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {themeColors.map(({ name, color }) => (
            <button
              key={name}
              onClick={() => setPageBackground(color)}
              style={{
                width: "40px",
                height: "40px",
                backgroundColor: color,
                border:
                  pageBackground === color ? "3px solid #6B21A8" : "2px solid #ddd",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "border-color 0.3s ease",
              }}
              aria-label={`Set background to ${name}`}
            />
          ))}
        </div>
      </section>

      {/* Advanced Content Controls */}
      <section id={toId("Advanced Content Controls")} style={sectionStyle(pageBackground)}>
        <h2>⚙️ Advanced Content Controls</h2>
        <p style={{ marginBottom: "1.5rem", fontSize: "1rem" }}>
          Manage the visibility of content on your profile.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {Object.entries(contentVisibility).map(([key, visible]) => (
            <label
              key={key}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "1rem",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              <input
                type="checkbox"
                checked={visible}
                onChange={() =>
                  setContentVisibility((prev) => ({
                    ...prev,
                    [key]: !prev[key],
                  }))
                }
              />
              {`Show ${key.charAt(0).toUpperCase() + key.slice(1)}`}
            </label>
          ))}
        </div>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px solid #a855f7",
            borderRadius: "10px",
            backgroundColor: pageBackground === "#000000" ? "#1e1e1e" : "#faf5ff",
            color: pageBackground === "#000000" ? "#fff" : "#4c1d95",
          }}
        >
          <h3 style={{ marginBottom: "0.5rem" }}>Content Preview:</h3>
          {contentVisibility.posts && <p>📝 Posts are visible</p>}
          {contentVisibility.comments && <p>💬 Comments are visible</p>}
          {contentVisibility.profileInfo && <p>👤 Profile info is visible</p>}
          {!Object.values(contentVisibility).some(Boolean) && (
            <p style={{ fontStyle: "italic", color: "#aaa" }}>
              All content is hidden.
            </p>
          )}
        </div>
      </section>

      {/* Analytics Dashboard */}
      <section id={toId("Analytics Dashboard")} style={sectionStyle(pageBackground)}>
        <h2>📊 Analytics Dashboard</h2>
        <p style={{ marginBottom: "1.5rem", fontSize: "1rem" }}>
          Gain insights into your account performance.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {Object.entries(analytics).map(([key, value]) => (
            <div
              key={key}
              style={{
                background: "linear-gradient(135deg, #A855F7, #6B21A8)",
                color: "#fff",
                borderRadius: "12px",
                padding: "1.5rem",
                textAlign: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              }}
            >
              <div style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
                {key.replace(/([A-Z])/g, " $1")}
              </div>
              <div style={{ fontSize: "2rem", fontWeight: "700" }}>{value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Priority Support */}
      <section id={toId("Priority Support")} style={sectionStyle(pageBackground)}>
        <h2>🚀 Priority Support</h2>
        <p style={{ marginBottom: "1.5rem", fontSize: "1rem" }}>
          Chat with our dedicated premium support team.
        </p>
        <div
          style={{
            maxWidth: "600px",
            border: "1px solid #a855f7",
            borderRadius: "12px",
            padding: "1rem",
            backgroundColor: pageBackground === "#000000" ? "#1e1e1e" : "#faf5ff",
            color: pageBackground === "#000000" ? "#fff" : "#4c1d95",
            display: "flex",
            flexDirection: "column",
            height: "300px",
            overflowY: "auto",
          }}
        >
          {supportMessages.map(({ from, text, time }, idx) => (
            <div
              key={idx}
              style={{
                alignSelf: from === "user" ? "flex-end" : "flex-start",
                background:
                  from === "user"
                    ? "linear-gradient(135deg, #A855F7, #6B21A8)"
                    : "linear-gradient(135deg, #9333EA, #4C1D95)",
                color: "white",
                borderRadius: "15px",
                padding: "8px 15px",
                margin: "5px 0",
                maxWidth: "70%",
                wordWrap: "break-word",
                fontSize: "1rem",
              }}
            >
              <div>{text}</div>
              <small style={{ fontSize: "0.7rem", opacity: 0.7 }}>{time}</small>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "1rem", display: "flex", gap: "10px" }}>
          <input
            type="text"
            placeholder="Type your message..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #d1b3f9",
              fontSize: "1rem",
            }}
          />
          <button
            onClick={sendMessage}
            style={{
              background: "linear-gradient(135deg, #A855F7, #6B21A8)",
              border: "none",
              color: "white",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          >
            Send
          </button>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ title, emoji, onClick, pageBackground }) {
  return (
    <button
      onClick={onClick}
      style={{
        cursor: "pointer",
        border:
          pageBackground === "#000000" ? "2px solid #eee" : "2px solid #A855F7",
        borderRadius: "12px",
        padding: "1.7rem",
        boxShadow:
          pageBackground === "#000000"
            ? "0 6px 18px rgba(255, 255, 255, 0.3)"
            : "0 6px 18px rgba(168, 85, 247, 0.3)",
        backgroundColor: pageBackground === "#000000" ? "#333" : "#faf5ff",
        textAlign: "center",
        transition: "all 0.3s ease",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontSize: "1rem",
        color: pageBackground === "#000000" ? "#fff" : "#4c1d95",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor =
          pageBackground === "#000000" ? "#555" : "#f3e8ff";
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.boxShadow =
          "0 10px 28px rgba(168, 85, 247, 0.6)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor =
          pageBackground === "#000000" ? "#333" : "#faf5ff";
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow =
          "0 6px 18px rgba(168, 85, 247, 0.3)";
      }}
    >
      <div style={{ fontSize: "3.2rem", marginBottom: "1rem" }}>{emoji}</div>
      <h3 style={{ margin: "0.8rem 0", fontWeight: "600" }}>{title}</h3>
    </button>
  );
}

function sectionStyle(bg) {
  return {
    width: "100%",
    padding: "3rem 2rem",
    marginBottom: "2rem",
    backgroundColor: bg === "#000000" ? "#1e1e1e" : "#f3e8ff",
    borderRadius: "12px",
    boxShadow: "0 4px 18px rgba(168, 85, 247, 0.2)",
    color: bg === "#000000" ? "#fff" : "#4c1d95",
    transition: "background-color 0.5s ease, color 0.5s ease",
  };
}
