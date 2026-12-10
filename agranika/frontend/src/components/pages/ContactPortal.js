import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { contactApi } from "../../api/contactApi";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export function ContactPortal({ onOpenAuth, showToast }) {
  const { isAuthenticated, user } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (user?.name) {
      setFormData((prev) => ({
        ...prev,
        name: user.name,
        phone: user.phone || "",
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      showToast({ type: "info", message: "Please authenticate to dispatch diplomatic inquiries." });
      onOpenAuth();
      return;
    }

    setLoading(true);
    try {
      await contactApi.sendMessage(formData);
      setSent(true);
      showToast({ type: "success", message: "✅ Diplomatic inquiry logged in secretariat queue!" });
    } catch (err) {
      showToast({ type: "error", message: err.message || "Dispatch failed." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in" style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 24px" }}>
      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <span className="badge-luminous badge-unesco">DIPLOMATIC COMMUNICATIONS</span>
        <h1 style={{ fontSize: "2.6rem", color: "#FFF", marginTop: "10px" }}>
          Contact Secretariat
        </h1>
        <p style={{ color: "#94A3B8", maxWidth: "620px", margin: "10px auto 0 auto" }}>
          Connect with Lumina Global directors, institutional donor liaisons, or regional field coordinators.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "30px" }}>
        {/* Secretariat Details */}
        <div className="glass-panel" style={{ padding: "36px" }}>
          <h3 style={{ fontSize: "1.35rem", color: "#FFF", marginBottom: "16px" }}>
            Global Operations Offices
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px", color: "#CBD5E1", fontSize: "0.9rem" }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <MapPin size={20} color="#00E5FF" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong style={{ color: "#FFF", display: "block" }}>UNESCO Education Headquarters</strong>
                <span>7 Place de Fontenoy, 75007 Paris, France</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <MapPin size={20} color="#38BDF8" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong style={{ color: "#FFF", display: "block" }}>South Asia Regional Coordination Hub</strong>
                <span>Gulshan-2, Dhaka 1212, Bangladesh</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <Mail size={20} color="#10B981" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong style={{ color: "#FFF", display: "block" }}>Diplomatic Secretariat Email</strong>
                <span>inquiries@lumina-global.unesco.org</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <Phone size={20} color="#FBBF24" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong style={{ color: "#FFF", display: "block" }}>Global Direct Line</strong>
                <span>+880 2 883 4560 / +33 1 45 68 10 00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Message Form */}
        <div className="glass-panel" style={{ padding: "36px" }}>
          {sent ? (
            <div style={{ textAlign: "center", padding: "30px 10px" }}>
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  margin: "0 auto 20px auto",
                  borderRadius: "50%",
                  background: "rgba(16, 185, 129, 0.2)",
                  border: "1px solid #10B981",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CheckCircle2 size={36} color="#10B981" />
              </div>
              <h2 style={{ fontSize: "1.5rem", color: "#FFF", marginBottom: "8px" }}>
                Inquiry Transmitted
              </h2>
              <p style={{ color: "#94A3B8", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: "20px" }}>
                Your dispatch has been registered in our diplomatic queue. An assigned officer will review and reply within 24 operational hours.
              </p>
              <button onClick={() => setSent(false)} className="btn-secondary" style={{ padding: "8px 16px" }}>
                Send Another Dispatch
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <h3 style={{ fontSize: "1.25rem", color: "#FFF" }}>Direct Dispatch Form</h3>

              <div>
                <label style={{ display: "block", fontSize: "0.8rem", color: "#94A3B8", marginBottom: "6px" }}>
                  Sender Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Amb. Sarah Jenkins"
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "#FFF",
                    outline: "none",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.8rem", color: "#94A3B8", marginBottom: "6px" }}>
                  Direct Phone / Callback Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+880 1711-000000"
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "#FFF",
                    outline: "none",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.8rem", color: "#94A3B8", marginBottom: "6px" }}>
                  Detailed Inquiries / Partnership Proposal
                </label>
                <textarea
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Outline your partnership objectives, corporate grant, or regional query..."
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "#FFF",
                    outline: "none",
                    resize: "none",
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ width: "100%", padding: "14px", fontSize: "0.95rem", marginTop: "10px" }}
              >
                {loading ? "Transmitting Dispatch..." : "Transmit Dispatch to Secretariat"}
                <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
