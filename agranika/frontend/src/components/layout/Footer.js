import { Globe2, Leaf, ExternalLink } from "lucide-react";

export function Footer({ navigateTo }) {
  return (
    <footer
      style={{
        marginTop: "100px",
        background: "rgba(6, 9, 17, 0.95)",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        padding: "60px 24px 30px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "40px",
          marginBottom: "50px",
        }}
      >
        {/* Brand Info */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #0077D7 0%, #00E5FF 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Globe2 size={20} color="#060911" />
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.15rem", color: "#FFF" }}>
              LUMINA <span style={{ color: "#00E5FF" }}>GLOBAL</span>
            </span>
          </div>
          <p style={{ color: "#94A3B8", fontSize: "0.88rem", lineHeight: 1.6, marginBottom: "20px" }}>
            A forward-thinking educational initiative aligned with UNESCO Sustainable Development Goal 4:
            Ensuring inclusive and equitable quality digital education for underprivileged children worldwide.
          </p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <span className="badge-luminous badge-unesco">UNESCO SDG-4</span>
            <span className="badge-luminous badge-emerald">ZERO-CARBON HOSTING</span>
          </div>
        </div>

        {/* Global Action Nodes */}
        <div>
          <h4 style={{ color: "#FFFFFF", fontSize: "1rem", marginBottom: "16px", letterSpacing: "0.02em" }}>
            Initiative Portals
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li>
              <button
                onClick={() => navigateTo("pillars")}
                style={{ background: "none", color: "#94A3B8", fontSize: "0.88rem" }}
              >
                Pillars of Impact (AI & Green Classrooms)
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo("children")}
                style={{ background: "none", color: "#94A3B8", fontSize: "0.88rem" }}
              >
                Global Children Directory
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo("sponsor")}
                style={{ background: "none", color: "#94A3B8", fontSize: "0.88rem" }}
              >
                Direct Scholar Sponsorship
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo("donate")}
                style={{ background: "none", color: "#94A3B8", fontSize: "0.88rem" }}
              >
                Educational Grant Matrix
              </button>
            </li>
          </ul>
        </div>

        {/* Diplomatic & Ambassador */}
        <div>
          <h4 style={{ color: "#FFFFFF", fontSize: "1rem", marginBottom: "16px", letterSpacing: "0.02em" }}>
            Diplomatic Network
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li>
              <button
                onClick={() => navigateTo("volunteer")}
                style={{ background: "none", color: "#94A3B8", fontSize: "0.88rem" }}
              >
                Global Ambassador Application
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo("contact")}
                style={{ background: "none", color: "#94A3B8", fontSize: "0.88rem" }}
              >
                Intergovernmental Inquiries
              </button>
            </li>
            <li>
              <a
                href="https://www.unesco.org/en/education"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#00E5FF", fontSize: "0.88rem", display: "flex", alignItems: "center", gap: "4px" }}
              >
                UNESCO Education Sector <ExternalLink size={13} />
              </a>
            </li>
          </ul>
        </div>

        {/* Security & Sustainability */}
        <div>
          <h4 style={{ color: "#FFFFFF", fontSize: "1rem", marginBottom: "16px", letterSpacing: "0.02em" }}>
            Ethical Governance
          </h4>
          <p style={{ color: "#94A3B8", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: "12px" }}>
            100% of educational sponsorships are distributed transparently through verifiable micro-grants and vetted local educators.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#10B981", fontSize: "0.82rem" }}>
            <Leaf size={16} />
            <span>Real-time Sustainable Web Design telemetry active</span>
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          paddingTop: "24px",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          color: "#64748B",
          fontSize: "0.82rem",
        }}
      >
        <div>
          © 2026 Lumina Global — A UNESCO Education Initiative. All rights reserved.
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <span>Geneva • Paris • Dhaka • Nairobi</span>
          <span>Security Protocol: TLS 1.3 & JWT Encrypted</span>
        </div>
      </div>
    </footer>
  );
}
