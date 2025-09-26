// src/FreeUserDashboard.js
import React, { useState } from "react";
import Navbar from "./Navbar"; // Adjust path if needed

const features = [
  {
    title: "Community Forums",
    emoji: "💬",
  },
  {
    title: "Basic Content Access",
    emoji: "📚",
  },
  {
    title: "Daily Updates",
    emoji: "📰",
  },
];

const toId = (str) =>
  str
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

export default function FreeUserDashboard() {
  // Example state for Community Forums
  const [forumPosts] = useState([
    { id: 1, author: "Alice", content: "How to start with React?" },
    { id: 2, author: "Bob", content: "Any good tutorials for JavaScript?" },
  ]);

  // Example state for Basic Content Access
  const [viewingMaterial, setViewingMaterial] = useState(
    "Introduction to Web Development"
  );

  // Example state for Daily Updates
  const [updates] = useState([
    "New tutorial on JavaScript ES6 features!",
    "Community meetup scheduled for next Friday.",
    "Tips to improve coding productivity.",
  ]);

  const scrollToFeature = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Navbar role="free" />
      <div
        style={{
          maxWidth: "1100px",
          margin: "2rem auto",
          padding: "1rem 3rem",
          backgroundColor: "#f0f8ff",
          borderRadius: "12px",
          minHeight: "100vh",
          boxSizing: "border-box",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          color: "#003366",
        }}
      >
        <h1
          style={{ textAlign: "center", marginBottom: "1rem", color: "#0070f3" }}
        >
          Welcome to DEV@Deakin - Free User
        </h1>
        <p
          style={{
            fontSize: "1.2rem",
            textAlign: "center",
            maxWidth: "700px",
            margin: "0 auto 3rem auto",
            color: "#004080",
          }}
        >
          Enjoy our basic features and join the community discussions.
        </p>

        {/* Feature cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "2.5rem",
            marginBottom: "3rem",
          }}
        >
          {features.map(({ title, emoji }) => (
            <FeatureCard
              key={title}
              title={title}
              emoji={emoji}
              onClick={() => scrollToFeature(toId(title))}
            />
          ))}
        </div>

        {/* Feature detail sections */}
        <section id={toId("Community Forums")} style={sectionStyle()}>
          <h2>💬 Community Forums</h2>
          <p style={{ marginBottom: "1.5rem", fontSize: "1.1rem" }}>
            Join the conversation with other learners.
          </p>
          <div
            style={{
              maxWidth: "700px",
              backgroundColor: "#e3f2fd",
              borderRadius: "12px",
              padding: "1rem",
              boxShadow: "0 4px 12px rgba(0, 112, 243, 0.15)",
            }}
          >
            {forumPosts.map((post) => (
              <div
                key={post.id}
                style={{
                  borderBottom: "1px solid #90caf9",
                  padding: "0.5rem 0",
                }}
              >
                <strong>{post.author}</strong>: {post.content}
              </div>
            ))}
            {forumPosts.length === 0 && (
              <p style={{ fontStyle: "italic", color: "#555" }}>
                No posts yet — be the first to post!
              </p>
            )}
          </div>
        </section>

        <section id={toId("Basic Content Access")} style={sectionStyle()}>
          <h2>📚 Basic Content Access</h2>
          <p style={{ marginBottom: "1rem" }}>
            View shared materials and tutorials.
          </p>
          <div
            style={{
              maxWidth: "700px",
              padding: "1rem",
              backgroundColor: "#bbdefb",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0, 112, 243, 0.2)",
            }}
          >
            <h3>Currently Viewing:</h3>
            <p style={{ fontSize: "1.1rem", fontWeight: "600" }}>
              {viewingMaterial}
            </p>
            <button
              onClick={() => setViewingMaterial("CSS Basics Tutorial")}
              style={buttonStyle}
            >
              CSS Basics Tutorial
            </button>
            <button
              onClick={() => setViewingMaterial("JavaScript ES6 Overview")}
              style={buttonStyle}
            >
              JavaScript ES6 Overview
            </button>
            <button
              onClick={() => setViewingMaterial("React Introduction")}
              style={buttonStyle}
            >
              React Introduction
            </button>
          </div>
        </section>

        <section id={toId("Daily Updates")} style={sectionStyle()}>
          <h2>📰 Daily Updates</h2>
          <p style={{ marginBottom: "1rem" }}>
            Stay updated with daily tips and news.
          </p>
          <ul
            style={{
              maxWidth: "700px",
              backgroundColor: "#cce4ff",
              padding: "1rem 1.5rem",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0, 112, 243, 0.2)",
              listStyle: "disc inside",
              fontSize: "1.1rem",
            }}
          >
            {updates.map((update, i) => (
              <li key={i} style={{ marginBottom: "0.5rem" }}>
                {update}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

function FeatureCard({ title, emoji, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        cursor: "pointer",
        border: "2px solid #0070f3",
        borderRadius: "12px",
        padding: "1.7rem",
        boxShadow: "0 6px 18px rgba(0, 112, 243, 0.3)",
        backgroundColor: "#f0f8ff",
        textAlign: "center",
        transition: "all 0.3s ease",
        outline: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontSize: "1rem",
        userSelect: "none",
        color: "#003366",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "#d6e7ff";
        e.currentTarget.style.boxShadow = "0 10px 28px rgba(0, 112, 243, 0.6)";
        e.currentTarget.style.borderColor = "#004080";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "#f0f8ff";
        e.currentTarget.style.boxShadow = "0 6px 18px rgba(0, 112, 243, 0.3)";
        e.currentTarget.style.borderColor = "#0070f3";
      }}
    >
      <div style={{ fontSize: "3.5rem", marginBottom: "1.1rem" }}>{emoji}</div>
      <h3 style={{ margin: "0.8rem 0" }}>{title}</h3>
    </button>
  );
}

function sectionStyle() {
  return {
    width: "100%",
    padding: "3rem 2rem",
    marginBottom: 0,
    backgroundColor: "#dbe9ff",
    borderRadius: "10px",
    boxShadow: "0 4px 18px rgba(0, 112, 243, 0.15)",
    boxSizing: "border-box",
    color: "#004080",
    transition: "background-color 0.5s ease, color 0.5s ease",
  };
}

const buttonStyle = {
  marginRight: "10px",
  marginBottom: "10px",
  padding: "8px 15px",
  backgroundColor: "#0070f3",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "1rem",
};
