import React, { useState } from "react";
import { auth } from "./firebase-config";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #f4f0ff 0%, #e6dbff 100%)",
        padding: "2rem",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
          padding: "3rem 4rem",
          maxWidth: "480px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* Title */}
        <h2
          style={{
            textAlign: "center",
            color: "#5b21b6", // deep purple
            fontWeight: "700",
            fontSize: "2.2rem",
            marginBottom: "1.5rem",
          }}
        >
          {isRegister ? "Create Your Account" : "Welcome Back"}
        </h2>

        {/* Error Message */}
        {error && (
          <div
            style={{
              backgroundColor: "#f3e8ff",
              color: "#9d174d",
              borderRadius: "8px",
              padding: "12px 16px",
              marginBottom: "1.5rem",
              fontWeight: "600",
              textAlign: "center",
              boxShadow: "inset 0 0 8px rgba(157,23,77,0.3)",
            }}
          >
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="username"
            style={{
              width: "100%",
              padding: "14px 16px",
              marginBottom: "1.25rem",
              borderRadius: "10px",
              border: "1.8px solid #c4b5fd",
              fontSize: "1rem",
              color: "#4c1d95",
              outline: "none",
              transition: "border-color 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
            onBlur={(e) => (e.target.style.borderColor = "#c4b5fd")}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete={isRegister ? "new-password" : "current-password"}
            style={{
              width: "100%",
              padding: "14px 16px",
              marginBottom: "2rem",
              borderRadius: "10px",
              border: "1.8px solid #c4b5fd",
              fontSize: "1rem",
              color: "#4c1d95",
              outline: "none",
              transition: "border-color 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
            onBlur={(e) => (e.target.style.borderColor = "#c4b5fd")}
          />

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "16px",
              backgroundColor: "#7c3aed",
              color: "white",
              fontSize: "1.15rem",
              fontWeight: "700",
              borderRadius: "12px",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 6px 12px rgba(124,58,237,0.5)",
              transition: "background-color 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#6d28d9";
              e.currentTarget.style.boxShadow =
                "0 8px 20px rgba(109,40,217,0.7)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#7c3aed";
              e.currentTarget.style.boxShadow =
                "0 6px 12px rgba(124,58,237,0.5)";
            }}
          >
            {isRegister ? "Sign Up" : "Login"}
          </button>
        </form>

        {/* Switch Login/Register */}
        <p
          style={{
            marginTop: "2rem",
            textAlign: "center",
            color: "#6b7280",
            fontSize: "1rem",
          }}
        >
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            onClick={() => setIsRegister(!isRegister)}
            style={{
              background: "none",
              border: "none",
              color: "#7c3aed",
              cursor: "pointer",
              fontWeight: "700",
              fontSize: "1rem",
              textDecoration: "underline",
              padding: 0,
              marginLeft: "6px",
            }}
          >
            {isRegister ? "Login here" : "Register now"}
          </button>
        </p>
      </div>
    </div>
  );
}
