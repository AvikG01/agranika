import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Mail, Lock, User, Phone, X, ArrowRight, ShieldCheck } from "lucide-react";

export function AuthModal({ isOpen, onClose, initialMode = "login", onSuccess }) {
  const { login, signup, loading } = useAuth();
  const [mode, setMode] = useState(initialMode); // "login" | "signup"
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    try {
      if (mode === "login") {
        await login({ email: formData.email, password: formData.password });
        setSuccessMsg("Authorization verified. Welcome to Lumina Global.");
        setTimeout(() => {
          if (onSuccess) onSuccess();
          onClose();
        }, 800);
      } else {
        await signup(formData);
        setSuccessMsg("Profile registered successfully. Please authenticate to continue.");
        setTimeout(() => {
          setMode("login");
          setSuccessMsg("");
        }, 1200);
      }
    } catch (err) {
      setErrorMsg(err.message || "Authentication transaction failed");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        background: "rgba(6, 9, 17, 0.8)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel"
        style={{
          width: "100%",
          maxWidth: "460px",
          padding: "36px",
          background: "rgba(13, 20, 36, 0.95)",
          position: "relative",
          border: "1px solid rgba(0, 229, 255, 0.3)",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 229, 255, 0.2)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            background: "transparent",
            color: "#94A3B8",
            padding: 4,
          }}
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div
            style={{
              width: "50px",
              height: "50px",
              margin: "0 auto 16px auto",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #0077D7 0%, #00E5FF 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 25px rgba(0, 229, 255, 0.5)",
            }}
          >
            <ShieldCheck size={28} color="#060911" />
          </div>
          <h2 style={{ fontSize: "1.5rem", color: "#FFF", marginBottom: "6px" }}>
            {mode === "login" ? "Global Security Gateway" : "Join Lumina Initiative"}
          </h2>
          <p style={{ color: "#94A3B8", fontSize: "0.85rem" }}>
            {mode === "login"
              ? "Authenticate your credentials to access scholar metrics & governance."
              : "Register as an educational supporter, sponsor, or global ambassador."}
          </p>
        </div>

        {errorMsg && (
          <div
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              background: "rgba(244, 63, 94, 0.15)",
              border: "1px solid rgba(244, 63, 94, 0.35)",
              color: "#F43F5E",
              fontSize: "0.85rem",
              marginBottom: "18px",
            }}
          >
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              background: "rgba(16, 185, 129, 0.15)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              color: "#10B981",
              fontSize: "0.85rem",
              marginBottom: "18px",
            }}
          >
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {mode === "signup" && (
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", color: "#94A3B8", marginBottom: "6px" }}>
                Full Name / Organization
              </label>
              <div style={{ position: "relative" }}>
                <User size={16} color="#64748B" style={{ position: "absolute", left: 14, top: 14 }} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Dr. Elena Vance"
                  required
                  style={{
                    width: "100%",
                    padding: "12px 14px 12px 42px",
                    borderRadius: "10px",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "#FFF",
                    fontSize: "0.9rem",
                    outline: "none",
                  }}
                />
              </div>
            </div>
          )}

          <div>
            <label style={{ display: "block", fontSize: "0.8rem", color: "#94A3B8", marginBottom: "6px" }}>
              Diplomatic / Personal Email
            </label>
            <div style={{ position: "relative" }}>
              <Mail size={16} color="#64748B" style={{ position: "absolute", left: 14, top: 14 }} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@unesco-partner.org"
                required
                style={{
                  width: "100%",
                  padding: "12px 14px 12px 42px",
                  borderRadius: "10px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#FFF",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
            </div>
          </div>

          {mode === "signup" && (
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", color: "#94A3B8", marginBottom: "6px" }}>
                Contact Phone / Hotline
              </label>
              <div style={{ position: "relative" }}>
                <Phone size={16} color="#64748B" style={{ position: "absolute", left: 14, top: 14 }} />
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 019-2834"
                  required
                  style={{
                    width: "100%",
                    padding: "12px 14px 12px 42px",
                    borderRadius: "10px",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "#FFF",
                    fontSize: "0.9rem",
                    outline: "none",
                  }}
                />
              </div>
            </div>
          )}

          <div>
            <label style={{ display: "block", fontSize: "0.8rem", color: "#94A3B8", marginBottom: "6px" }}>
              Security Password
            </label>
            <div style={{ position: "relative" }}>
              <Lock size={16} color="#64748B" style={{ position: "absolute", left: 14, top: 14 }} />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••••••"
                required
                style={{
                  width: "100%",
                  padding: "12px 14px 12px 42px",
                  borderRadius: "10px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#FFF",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: "100%", padding: "14px", marginTop: "10px" }}
          >
            {loading ? "Transmitting..." : mode === "login" ? "Verify & Enter Portal" : "Establish Lumina Account"}
            <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ marginTop: "24px", textAlign: "center", fontSize: "0.85rem", color: "#94A3B8" }}>
          {mode === "login" ? (
            <>
              First time with Lumina Global?{" "}
              <button
                onClick={() => {
                  setMode("signup");
                  setErrorMsg("");
                }}
                style={{ background: "none", color: "#00E5FF", fontWeight: 600 }}
              >
                Create Account
              </button>
            </>
          ) : (
            <>
              Already registered in network?{" "}
              <button
                onClick={() => {
                  setMode("login");
                  setErrorMsg("");
                }}
                style={{ background: "none", color: "#00E5FF", fontWeight: 600 }}
              >
                Sign In
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
