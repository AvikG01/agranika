import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useSponsorContext } from "../../context/SponsorContext";
import { sponsorApi } from "../../api/sponsorApi";
import { 
  HeartHandshake, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight
} from "lucide-react";

export function SponsorPortal({ pageParams, onOpenAuth, showToast }) {
  const { isAuthenticated, user } = useAuth();
  const { unsponsored, decrementUnsponsored } = useSponsorContext();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    children: "1",
    interval: "monthly",
  });

  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState(null);

  useEffect(() => {
    if (user?.name) {
      const parts = user.name.split(" ");
      setFormData((prev) => ({
        ...prev,
        firstName: parts[0] || "",
        lastName: parts.slice(1).join(" ") || "",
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
      showToast({ type: "info", message: "Please authenticate to formalize scholar sponsorship." });
      onOpenAuth();
      return;
    }

    setLoading(true);
    try {
      const res = await sponsorApi.createSponsorship(formData);
      decrementUnsponsored(Number(formData.children));
      setSuccessData(res.sponsor);
      showToast({ type: "success", message: "✅ Scholar sponsorship protocol confirmed!" });
    } catch (err) {
      showToast({ type: "error", message: err.message || "Sponsorship submission failed." });
    } finally {
      setLoading(false);
    }
  };

  const scholarTarget = pageParams?.scholarName;
  const numChildren = Number(formData.children) || 1;
  const monthlyCost = numChildren * 2500;

  return (
    <div className="fade-in" style={{ maxWidth: "1140px", margin: "40px auto", padding: "0 24px" }}>
      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <span className="badge-luminous badge-unesco">GLOBAL SCHOLARSHIP COVENANT</span>
        <h1 style={{ fontSize: "2.8rem", color: "#FFF", marginTop: "10px" }}>
          Sponsor a Global Scholar
        </h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: "640px", margin: "10px auto 0 auto" }}>
          {scholarTarget ? (
            <span style={{ color: "var(--unesco-cyan)", fontWeight: 700 }}>
              Directly initiating educational covenant for {scholarTarget}.
            </span>
          ) : (
            "Empower marginalized students with consistent financial backing, personalized learning tablets, and nutritional support."
          )}
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "32px" }}>
        {/* Left Column: Mission Covenant Info */}
        <div className="glass-panel" style={{ padding: "40px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "16px",
              background: "rgba(0, 240, 255, 0.15)",
              border: "1px solid var(--border-cyan-glow)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "24px",
            }}
          >
            <HeartHandshake size={28} color="var(--unesco-cyan)" />
          </div>

          <h3 style={{ fontSize: "1.45rem", color: "#FFF", marginBottom: "14px" }}>
            The Lumina Guarantee
          </h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem", lineHeight: 1.65, marginBottom: "24px" }}>
            With an investment of <strong style={{ color: "var(--unesco-cyan)" }}>BDT 2,500/month</strong> per scholar,
            you directly cover:
          </p>

          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px", fontSize: "0.9rem", color: "#CBD5E1" }}>
            <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <ShieldCheck size={20} color="var(--emerald-beacon)" />
              <span>Full academic tuition & certified educator salaries</span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <ShieldCheck size={20} color="var(--emerald-beacon)" />
              <span>Low-power digital tablet pre-loaded with STEM curriculum</span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <ShieldCheck size={20} color="var(--emerald-beacon)" />
              <span>Nutritious daily meal program & pediatric health monitoring</span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <ShieldCheck size={20} color="var(--emerald-beacon)" />
              <span>Uniforms, geometry kits, and eco-friendly school satchels</span>
            </li>
          </ul>

          <div
            style={{
              marginTop: "36px",
              padding: "24px",
              borderRadius: "var(--radius-sm)",
              background: "rgba(0, 119, 215, 0.12)",
              border: "1px solid var(--border-blue-glow)",
            }}
          >
            <div style={{ fontSize: "0.82rem", color: "#38BDF8", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "var(--font-mono)", fontWeight: 700 }}>
              Scholars Seeking Sponsors
            </div>
            <div style={{ fontSize: "2.4rem", fontWeight: 800, color: "#FFF", fontFamily: "var(--font-display)", marginTop: "4px" }}>
              {unsponsored} Children
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "2px" }}>
              Ready for immediate cohort assignment
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Covenant Builder */}
        <div className="glass-panel" style={{ padding: "40px" }}>
          {successData ? (
            <div style={{ textAlign: "center", padding: "30px 10px" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  margin: "0 auto 20px auto",
                  borderRadius: "50%",
                  background: "rgba(16, 185, 129, 0.2)",
                  border: "1px solid var(--emerald-beacon)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CheckCircle2 size={38} color="var(--emerald-beacon)" />
              </div>
              <h2 style={{ fontSize: "1.7rem", color: "#FFF", marginBottom: "8px" }}>
                Sponsorship Enrolled
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem", lineHeight: 1.6, marginBottom: "26px" }}>
                Thank you, {successData.firstName}! Your covenant for {successData.children} scholar(s) on a {successData.interval} schedule has been officially registered in the UNESCO ledger.
              </p>
              <button
                onClick={() => setSuccessData(null)}
                className="btn-secondary"
                style={{ padding: "12px 24px" }}
              >
                Sponsor Another Scholar
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <h3 style={{ fontSize: "1.35rem", color: "#FFF", marginBottom: "6px" }}>
                  Sponsor Dossier Enrollment
                </h3>
                {scholarTarget && (
                  <span className="badge-luminous badge-unesco" style={{ marginBottom: "12px" }}>
                    Binding To: {scholarTarget}
                  </span>
                )}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: "6px" }}>
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "var(--radius-xs)",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid var(--border-glass-bright)",
                      color: "#FFF",
                      outline: "none",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: "6px" }}>
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "var(--radius-xs)",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid var(--border-glass-bright)",
                      color: "#FFF",
                      outline: "none",
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: "6px" }}>
                  Primary Contact Phone
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+880 1700-000000"
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "var(--radius-xs)",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid var(--border-glass-bright)",
                    color: "#FFF",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: "6px" }}>
                    Number of Scholars
                  </label>
                  <input
                    type="number"
                    name="children"
                    min="1"
                    max="50"
                    value={formData.children}
                    onChange={handleChange}
                    required
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "var(--radius-xs)",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid var(--border-glass-bright)",
                      color: "#FFF",
                      outline: "none",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: "6px" }}>
                    Schedule
                  </label>
                  <select
                    name="interval"
                    value={formData.interval}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "var(--radius-xs)",
                      background: "var(--bg-surface)",
                      border: "1px solid var(--border-glass-bright)",
                      color: "#FFF",
                      outline: "none",
                    }}
                  >
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
              </div>

              {/* Calculated Monthly Allocation Card */}
              <div
                style={{
                  padding: "16px 20px",
                  borderRadius: "var(--radius-sm)",
                  background: "rgba(0, 240, 255, 0.08)",
                  border: "1px solid var(--border-cyan-glow)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: "0.85rem", color: "#CBD5E1" }}>Sponsorship Covenant:</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{numChildren} Scholar(s) ({formData.interval})</div>
                </div>
                <div style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--unesco-cyan)", fontFamily: "var(--font-display)" }}>
                  {monthlyCost} BDT / mo
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ width: "100%", padding: "15px", fontSize: "1rem", marginTop: "10px" }}
              >
                {loading ? "Formalizing Covenant..." : "Confirm Scholar Sponsorship"}
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
