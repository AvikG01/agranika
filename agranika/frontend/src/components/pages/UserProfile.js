import React from "react";
import { useAuth } from "../../context/AuthContext";
import { parseJwt } from "../../utils/security";
import { 
  Mail, 
  Phone, 
  Key, 
  LogOut, 
  Sparkles,
  ArrowRight,
  HeartHandshake
} from "lucide-react";

export function UserProfile({ navigateTo, showToast }) {
  const { user, role, token, logout } = useAuth();
  const decoded = parseJwt(token);

  const expirationDate = decoded?.exp 
    ? new Date(decoded.exp * 1000).toLocaleString() 
    : "Active Session";

  const handleLogout = async () => {
    await logout();
    showToast({ type: "info", message: "Session securely terminated." });
    navigateTo("home");
  };

  return (
    <div className="fade-in" style={{ maxWidth: "1080px", margin: "40px auto", padding: "0 24px" }}>
      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <span className="badge-luminous badge-unesco">SECURE PATRON DOSSIER</span>
        <h1 style={{ fontSize: "2.8rem", color: "#FFF", marginTop: "10px" }}>
          Lumina Patron Profile
        </h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: "620px", margin: "10px auto 0 auto" }}>
          Authenticated patron credentials, security clearance status, and personal cryptographic session metrics.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px" }}>
        {/* Profile Card */}
        <div className="glass-panel" style={{ padding: "36px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "26px" }}>
            <div
              style={{
                width: "68px",
                height: "68px",
                borderRadius: "20px",
                background: "linear-gradient(135deg, #0077D7 0%, #00F0FF 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.8rem",
                fontWeight: 800,
                color: "#030611",
                boxShadow: "0 0 30px rgba(0, 240, 255, 0.4)",
              }}
            >
              {user?.name?.charAt(0) || "U"}
            </div>
            <div>
              <h2 style={{ fontSize: "1.6rem", color: "#FFF", marginBottom: "4px" }}>
                {user?.name || "Authenticated Patron"}
              </h2>
              <span
                className={`badge-luminous ${role === "admin" ? "badge-gold" : "badge-unesco"}`}
                style={{ fontSize: "0.72rem" }}
              >
                {role === "admin" ? "DIRECTOR / ADMINISTRATOR" : "GLOBAL PATRON"}
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px", color: "var(--text-secondary)", fontSize: "0.92rem", marginBottom: "32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Mail size={18} color="var(--unesco-cyan)" />
              <div>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block" }}>Email Address</span>
                <strong style={{ color: "#FFF" }}>{user?.email || "N/A"}</strong>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Phone size={18} color="var(--unesco-cyan)" />
              <div>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block" }}>Direct Contact Phone</span>
                <strong style={{ color: "#FFF" }}>{user?.phone || "Not recorded"}</strong>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Key size={18} color="var(--unesco-cyan)" />
              <div>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block" }}>Account Hash Identifier</span>
                <strong style={{ color: "#FFF", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
                  {user?._id || "SECURE-CLIENT-ID"}
                </strong>
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "var(--radius-sm)",
              background: "rgba(244, 63, 94, 0.15)",
              color: "#F43F5E",
              border: "1px solid rgba(244, 63, 94, 0.35)",
              fontWeight: 700,
              fontSize: "0.92rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
          >
            <LogOut size={16} />
            Revoke Session & Disconnect
          </button>
        </div>

        {/* Security & Cryptographic Session Diagnostics */}
        <div className="glass-panel" style={{ padding: "36px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <h3 style={{ fontSize: "1.35rem", color: "#FFF", marginBottom: "16px" }}>
              Session & Security Diagnostics
            </h3>

            <div
              style={{
                background: "rgba(0, 0, 0, 0.35)",
                border: "1px solid var(--border-glass)",
                borderRadius: "var(--radius-sm)",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                fontSize: "0.86rem",
                fontFamily: "var(--font-mono)",
                marginBottom: "24px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-muted)" }}>TOKEN TYPE:</span>
                <span style={{ color: "var(--unesco-cyan)" }}>JWT (HMAC-SHA256)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-muted)" }}>TRANSPORT:</span>
                <span style={{ color: "var(--emerald-beacon)" }}>HTTP-ONLY COOKIE + BEARER</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-muted)" }}>EXPIRES AT:</span>
                <span style={{ color: "#FFF" }}>{expirationDate}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-muted)" }}>ACCESS CLEARANCE:</span>
                <span style={{ color: role === "admin" ? "var(--solar-amber)" : "var(--unesco-cyan)" }}>
                  {role?.toUpperCase()}
                </span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <button
                onClick={() => navigateTo("donate")}
                className="btn-secondary"
                style={{ width: "100%", justifyContent: "space-between", padding: "12px 18px", fontSize: "0.9rem" }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Sparkles size={16} color="var(--unesco-cyan)" />
                  Audit Grant Matrix & Personal Ledger
                </span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => navigateTo("sponsor")}
                className="btn-secondary"
                style={{ width: "100%", justifyContent: "space-between", padding: "12px 18px", fontSize: "0.9rem" }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <HeartHandshake size={16} color="var(--emerald-beacon)" />
                  Review Active Scholar Covenants
                </span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div style={{ marginTop: "24px", paddingTop: "16px", borderTop: "1px solid rgba(255, 255, 255, 0.06)", fontSize: "0.8rem", color: "var(--text-muted)" }}>
            🛡️ Protected by UNESCO Digital Security & TLS 1.3 Encryption.
          </div>
        </div>
      </div>
    </div>
  );
}
