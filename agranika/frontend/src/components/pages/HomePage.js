import React, { useState } from "react";
import { useSponsorContext } from "../../context/SponsorContext";
import { 
  Globe2, 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  Laptop, 
  Leaf, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Activity,
  Award
} from "lucide-react";

export function HomePage({ navigateTo, onOpenAuth }) {
  const { unsponsored } = useSponsorContext();
  const [simulatedGrant, setSimulatedGrant] = useState(2500);

  const grantTiers = [
    {
      amount: 500,
      title: "Essential Scholar Kit",
      impact: "Supplies 1 durable solar satchel and complete writing & geometry materials.",
      metrics: "1 Scholar Equipped",
      icon: <BookOpen size={20} color="var(--unesco-cyan)" />,
    },
    {
      amount: 2500,
      title: "Comprehensive Monthly Sponsorship",
      impact: "Covers 1 month of full tuition, digital learning tablet access, daily nutrition, and medical audits.",
      metrics: "1 Scholar Fully Sponsored",
      icon: <Sparkles size={20} color="var(--unesco-cyan)" />,
    },
    {
      amount: 5000,
      title: "Cohort STEM Acceleration Pack",
      impact: "Provides 2 scholars with comprehensive schooling plus localized digital library units.",
      metrics: "2 Scholars Sponsored",
      icon: <Zap size={20} color="var(--unesco-cyan)" />,
    },
    {
      amount: 10000,
      title: "Micro-Classroom Solar Energy Rig",
      impact: "Deploys a low-power solar microgrid and edge educational server to power an entire rural pod.",
      metrics: "15 Scholars Powered",
      icon: <Leaf size={20} color="var(--emerald-beacon)" />,
    },
  ];

  const currentTier = grantTiers.find((t) => t.amount === simulatedGrant) || grantTiers[1];

  return (
    <div className="fade-in">
      {/* Hero Canvas */}
      <section
        style={{
          position: "relative",
          padding: "100px 24px 80px 24px",
          textAlign: "center",
          maxWidth: "1240px",
          margin: "0 auto",
        }}
      >
        <div style={{ display: "inline-flex", marginBottom: "26px" }}>
          <span className="badge-luminous badge-unesco">
            <Globe2 size={13} /> UNESCO GLOBAL EDUCATION COALITION INITIATIVE
          </span>
        </div>

        <h1
          style={{
            fontSize: "clamp(2.6rem, 6.2vw, 4.4rem)",
            lineHeight: 1.1,
            marginBottom: "26px",
            letterSpacing: "-0.035em",
            fontWeight: 800,
          }}
        >
          Universal Digital Education for <br />
          <span className="text-gradient">Every Child on Earth</span>
        </h1>

        <p
          style={{
            fontSize: "clamp(1.08rem, 2vw, 1.25rem)",
            color: "var(--text-secondary)",
            maxWidth: "760px",
            margin: "0 auto 44px auto",
            lineHeight: 1.65,
          }}
        >
          Lumina Global establishes decentralized, zero-carbon digital learning pods across
          underserved rural communities. We connect global sponsors directly to marginalized
          scholars with cryptographic transparency and UNESCO-certified curriculum standards.
        </p>

        {/* Primary Call to Actions */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "18px",
            flexWrap: "wrap",
            marginBottom: "70px",
          }}
        >
          <button
            onClick={() => navigateTo("sponsor")}
            className="btn-primary"
            style={{ fontSize: "1.02rem", padding: "15px 32px" }}
          >
            <Sparkles size={19} />
            Sponsor a Scholar (BDT 2,500/mo)
          </button>

          <button
            onClick={() => navigateTo("donate")}
            className="btn-emerald"
            style={{ fontSize: "1.02rem", padding: "15px 30px" }}
          >
            <Zap size={19} />
            Deploy Grant Matrix
          </button>

          <button
            onClick={() => navigateTo("children")}
            className="btn-secondary"
            style={{ fontSize: "1.02rem", padding: "15px 28px" }}
          >
            View 20 Scholar Profiles
            <ArrowRight size={17} />
          </button>
        </div>

        {/* Live Telemetry Matrix Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "22px",
            marginTop: "20px",
          }}
        >
          <div className="glass-card" style={{ padding: "28px 22px", textAlign: "left" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
                Pending Sponsorship
              </span>
              <Activity size={16} color="var(--unesco-cyan)" />
            </div>
            <div style={{ color: "var(--unesco-cyan)", fontSize: "2.5rem", fontWeight: 800, fontFamily: "var(--font-display)" }}>
              {unsponsored}
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "4px" }}>
              Registered scholars in immediate queue
            </div>
          </div>

          <div className="glass-card" style={{ padding: "28px 22px", textAlign: "left" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
                Enrolled Scholars
              </span>
              <Award size={16} color="var(--emerald-beacon)" />
            </div>
            <div style={{ color: "var(--emerald-beacon)", fontSize: "2.5rem", fontWeight: 800, fontFamily: "var(--font-display)" }}>
              5,280+
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "4px" }}>
              Active students across 142 micro-pods
            </div>
          </div>

          <div className="glass-card" style={{ padding: "28px 22px", textAlign: "left" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
                Digital Attainment
              </span>
              <Zap size={16} color="#38BDF8" />
            </div>
            <div style={{ color: "#38BDF8", fontSize: "2.5rem", fontWeight: 800, fontFamily: "var(--font-display)" }}>
              98.4%
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "4px" }}>
              Achieved baseline computing & STEM literacy
            </div>
          </div>

          <div className="glass-card" style={{ padding: "28px 22px", textAlign: "left" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
                Micro-Fund Audits
              </span>
              <ShieldCheck size={16} color="var(--solar-amber)" />
            </div>
            <div style={{ color: "var(--solar-amber)", fontSize: "2.5rem", fontWeight: 800, fontFamily: "var(--font-display)" }}>
              100%
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "4px" }}>
              Verifiable ledger transparency
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Grant Impact Simulation Hub */}
      <section
        style={{
          maxWidth: "1240px",
          margin: "60px auto 90px auto",
          padding: "0 24px",
        }}
      >
        <div
          className="glass-panel"
          style={{
            padding: "50px 40px",
            border: "1px solid var(--border-cyan-glow)",
            boxShadow: "var(--shadow-glass), 0 0 30px rgba(0, 240, 255, 0.12)",
          }}
        >
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 40px auto" }}>
            <span className="badge-luminous badge-unesco">INTERACTIVE GRANT SIMULATOR</span>
            <h2 style={{ fontSize: "2.2rem", color: "#FFF", marginTop: "12px", marginBottom: "8px" }}>
              Quantify Your Philanthropic Trajectory
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
              Select a grant threshold to simulate real-world classroom supplies and digital access.
            </p>
          </div>

          {/* Tier Buttons */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "14px",
              marginBottom: "36px",
            }}
          >
            {grantTiers.map((tier) => {
              const isSelected = simulatedGrant === tier.amount;
              return (
                <button
                  key={tier.amount}
                  onClick={() => setSimulatedGrant(tier.amount)}
                  style={{
                    padding: "16px 20px",
                    borderRadius: "var(--radius-sm)",
                    background: isSelected ? "rgba(0, 240, 255, 0.18)" : "rgba(255, 255, 255, 0.03)",
                    border: isSelected ? "1px solid var(--unesco-cyan)" : "1px solid var(--border-glass)",
                    color: isSelected ? "#FFFFFF" : "var(--text-secondary)",
                    boxShadow: isSelected ? "0 0 20px rgba(0, 240, 255, 0.3)" : "none",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: "1.3rem", fontWeight: 800, color: isSelected ? "var(--unesco-cyan)" : "#FFF" }}>
                    {tier.amount} BDT
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "4px" }}>
                    {tier.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Simulation Result Card */}
          <div
            style={{
              background: "rgba(3, 6, 17, 0.8)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "var(--radius-sm)",
              padding: "30px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "24px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "20px", maxWidth: "600px" }}>
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "16px",
                  background: "rgba(0, 240, 255, 0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {currentTier.icon}
              </div>
              <div>
                <h3 style={{ color: "#FFF", fontSize: "1.3rem", marginBottom: "4px" }}>
                  {currentTier.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.5 }}>
                  {currentTier.impact}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <div style={{ textAlign: "right" }}>
                <span className="badge-luminous badge-emerald" style={{ fontSize: "0.75rem" }}>
                  {currentTier.metrics}
                </span>
                <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--unesco-cyan)", marginTop: "4px" }}>
                  {simulatedGrant} BDT
                </div>
              </div>
              <button
                onClick={() => navigateTo("donate", { amount: simulatedGrant })}
                className="btn-primary"
                style={{ padding: "12px 24px", fontSize: "0.92rem" }}
              >
                Authorize Allocation <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic UNESCO Pillars Section */}
      <section
        style={{
          maxWidth: "1240px",
          margin: "0 auto 100px auto",
          padding: "0 24px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <span className="badge-luminous badge-unesco">UNESCO SDG-4 STRATEGIC TENETS</span>
          <h2 style={{ fontSize: "2.4rem", color: "#FFF", marginTop: "12px" }}>
            The Three Pillars of Educational Sovereignty
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "620px", margin: "12px auto 0 auto" }}>
            Delivering equitable literacy, digital computing autonomy, and climate-resilient schools.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "28px" }}>
          {/* Pillar 1 */}
          <div className="glass-card" style={{ padding: "36px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "14px",
                  background: "rgba(0, 119, 215, 0.15)",
                  border: "1px solid rgba(0, 119, 215, 0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px",
                }}
              >
                <BookOpen size={24} color="#38BDF8" />
              </div>
              <h3 style={{ fontSize: "1.35rem", marginBottom: "12px", color: "#FFF" }}>
                Foundational & STEM Academics
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                Certified national curricula enriched with advanced mathematics, scientific inquiry, and language fluency.
                Every child is supported by trained regional educators.
              </p>
            </div>
            <button
              onClick={() => navigateTo("pillars")}
              style={{
                background: "none",
                color: "var(--unesco-cyan)",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "6px",
                marginTop: "24px",
                padding: 0,
              }}
            >
              Examine Curricula <ChevronRight size={16} />
            </button>
          </div>

          {/* Pillar 2 */}
          <div className="glass-card" style={{ padding: "36px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "14px",
                  background: "rgba(0, 240, 255, 0.15)",
                  border: "1px solid rgba(0, 240, 255, 0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px",
                }}
              >
                <Laptop size={24} color="var(--unesco-cyan)" />
              </div>
              <h3 style={{ fontSize: "1.35rem", marginBottom: "12px", color: "#FFF" }}>
                Digital & AI Classroom Equity
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                Ruggedized solar tablets with offline digital libraries, interactive simulations, and foundational coding platforms.
                Democratizing advanced skills for vulnerable youth.
              </p>
            </div>
            <button
              onClick={() => navigateTo("pillars")}
              style={{
                background: "none",
                color: "var(--unesco-cyan)",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "6px",
                marginTop: "24px",
                padding: 0,
              }}
            >
              Explore Tech Stack <ChevronRight size={16} />
            </button>
          </div>

          {/* Pillar 3 */}
          <div className="glass-card" style={{ padding: "36px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "14px",
                  background: "rgba(16, 185, 129, 0.15)",
                  border: "1px solid rgba(16, 185, 129, 0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px",
                }}
              >
                <Leaf size={24} color="var(--emerald-beacon)" />
              </div>
              <h3 style={{ fontSize: "1.35rem", marginBottom: "12px", color: "#FFF" }}>
                Regenerative Eco-Campuses
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                Off-grid solar generation, rainwater collection, and ecological stewardship programs.
                Preparing the next generation to safeguard our planetary ecosystems.
              </p>
            </div>
            <button
              onClick={() => navigateTo("pillars")}
              style={{
                background: "none",
                color: "var(--emerald-beacon)",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "6px",
                marginTop: "24px",
                padding: 0,
              }}
            >
              Inspect Climate Framework <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
