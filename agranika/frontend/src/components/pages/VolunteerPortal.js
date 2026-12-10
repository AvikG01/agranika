import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { volunteerApi } from "../../api/volunteerApi";
import { Users, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";

export function VolunteerPortal({ onOpenAuth, showToast }) {
  const { isAuthenticated, user } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    age: "24",
    address: "",
    interest: "Digital Literacy & STEM Mentorship",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user?.name) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.name,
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
      showToast({ type: "info", message: "Please authenticate to submit your diplomatic ambassadorship dossier." });
      onOpenAuth();
      return;
    }

    setLoading(true);
    try {
      await volunteerApi.apply(formData);
      setSuccess(true);
      showToast({ type: "success", message: "✅ Ambassador application successfully logged!" });
    } catch (err) {
      showToast({ type: "error", message: err.message || "Application transmission failed." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in" style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 24px" }}>
      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <span className="badge-luminous badge-unesco">GLOBAL AMBASSADOR DEPLOYMENT</span>
        <h1 style={{ fontSize: "2.6rem", color: "#FFF", marginTop: "10px" }}>
          Become a Lumina Global Ambassador
        </h1>
        <p style={{ color: "#94A3B8", maxWidth: "620px", margin: "10px auto 0 auto" }}>
          Lend your expertise in computer science, scientific instruction, logistical coordination, or linguistic translation
          to empower youth across underserved regional learning hubs.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "30px" }}>
        {/* Info Column */}
        <div className="glass-panel" style={{ padding: "36px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "rgba(0, 119, 215, 0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "20px",
            }}
          >
            <Users size={26} color="#38BDF8" />
          </div>

          <h3 style={{ fontSize: "1.35rem", color: "#FFF", marginBottom: "12px" }}>
            The Ambassador Corps
          </h3>
          <p style={{ color: "#94A3B8", fontSize: "0.92rem", lineHeight: 1.6, marginBottom: "20px" }}>
            Volunteers and field ambassadors constitute the backbone of Lumina Global's grassroots distribution network.
          </p>

          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", fontSize: "0.88rem", color: "#CBD5E1" }}>
            <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <ShieldCheck size={18} color="#00E5FF" />
              <span>Accreditation through UNESCO volunteer certifications</span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <ShieldCheck size={18} color="#00E5FF" />
              <span>Remote or field deployment based on your availability</span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <ShieldCheck size={18} color="#00E5FF" />
              <span>Direct mentorship matching with enrolled student cohorts</span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <ShieldCheck size={18} color="#00E5FF" />
              <span>Full training in trauma-informed & child-safe pedagogical methods</span>
            </li>
          </ul>
        </div>

        {/* Application Form */}
        <div className="glass-panel" style={{ padding: "36px" }}>
          {success ? (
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
                Dossier Received
              </h2>
              <p style={{ color: "#94A3B8", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: "20px" }}>
                Thank you for offering your talents. Our Global Coordination Secretariat will contact you via email to schedule your orientation.
              </p>
              <button onClick={() => setSuccess(false)} className="btn-secondary" style={{ padding: "8px 16px" }}>
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <h3 style={{ fontSize: "1.25rem", color: "#FFF" }}>Ambassador Profile</h3>

              <div>
                <label style={{ display: "block", fontSize: "0.8rem", color: "#94A3B8", marginBottom: "6px" }}>
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Maya Lin"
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

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", color: "#94A3B8", marginBottom: "6px" }}>
                    Contact Phone
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+1 (555) 012-3456"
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
                    Age
                  </label>
                  <input
                    type="number"
                    name="age"
                    min="16"
                    max="99"
                    value={formData.age}
                    onChange={handleChange}
                    required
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
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.8rem", color: "#94A3B8", marginBottom: "6px" }}>
                  Residential Location / Territory
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="City, Country"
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
                  Discipline of Primary Contribution
                </label>
                <select
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    background: "#0D1424",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "#FFF",
                    outline: "none",
                  }}
                >
                  <option value="Digital Literacy & STEM Mentorship">Digital Literacy & STEM Mentorship</option>
                  <option value="Curriculum Translation & Language Instruction">Curriculum Translation & Language Instruction</option>
                  <option value="Eco-Campus Engineering & Solar Assembly">Eco-Campus Engineering & Solar Assembly</option>
                  <option value="Field Logistics & Physical Kit Distribution">Field Logistics & Physical Kit Distribution</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.8rem", color: "#94A3B8", marginBottom: "6px" }}>
                  Statement of Intent / Motivation
                </label>
                <textarea
                  rows="3"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your background, linguistic capabilities, or motivation..."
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
                {loading ? "Transmitting Dossier..." : "Submit Ambassador Application"}
                <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
