import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { 
  Globe2, 
  Sparkles, 
  User, 
  LogOut, 
  Menu, 
  X, 
  LayoutDashboard,
  Radio
} from "lucide-react";

export function Header({ currentPage, navigateTo, onOpenAuth }) {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { key: "home", label: "Mission Hub" },
    { key: "pillars", label: "UNESCO Pillars" },
    { key: "children", label: "Scholar Directory" },
    { key: "sponsor", label: "Sponsor Scholar" },
    { key: "donate", label: "Grant Matrix" },
    { key: "volunteer", label: "Ambassadors" },
    { key: "contact", label: "Secretariat" },
  ];

  const handleNav = (key) => {
    navigateTo(key);
    setMobileMenuOpen(false);
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "var(--bg-glass-nav)",
        backdropFilter: "blur(24px) saturate(180%)",
        WebkitBackdropFilter: "blur(24px) saturate(180%)",
        borderBottom: "1px solid var(--border-glass)",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.45)",
      }}
    >
      {/* Top Telemetry Beacon Bar */}
      <div
        style={{
          borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
          background: "rgba(0, 0, 0, 0.3)",
          padding: "5px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "0.74rem",
          color: "var(--text-muted)",
          fontFamily: "var(--font-mono)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--emerald-beacon)" }}>
            <Radio size={12} className="pulse-beacon" />
            LIVE SATELLITE NETWORK: 142 MICRO-HUBS CONNECTED
          </span>
          <span style={{ display: "none", color: "var(--text-muted)" }} className="telemetry-desktop">
            | LATENCY: 24ms | ZERO-CARBON PROTOCOL VERIFIED
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span>PARIS • DHAKA • GENEVA • NAIROBI</span>
          <span className="badge-luminous badge-unesco" style={{ padding: "1px 8px", fontSize: "0.65rem" }}>
            SDG-4 ALIGNED
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
        }}
      >
        {/* Brand Identity */}
        <div
          onClick={() => handleNav("home")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #0077D7 0%, #00F0FF 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 25px rgba(0, 240, 255, 0.45)",
              position: "relative",
            }}
          >
            <Globe2 size={26} color="#030611" />
            <div
              style={{
                position: "absolute",
                inset: -2,
                borderRadius: "16px",
                border: "1px solid rgba(0, 240, 255, 0.4)",
                pointerEvents: "none",
              }}
            />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "1.3rem",
                  letterSpacing: "-0.03em",
                  color: "#FFFFFF",
                }}
              >
                LUMINA <span style={{ color: "var(--unesco-cyan)" }}>GLOBAL</span>
              </span>
            </div>
            <div
              style={{
                fontSize: "0.7rem",
                color: "var(--text-secondary)",
                letterSpacing: "0.08em",
                fontFamily: "var(--font-mono)",
                textTransform: "uppercase",
              }}
            >
              UNESCO Educational Equity Protocol
            </div>
          </div>
        </div>

        {/* Central Floating Navigation Pill */}
        <nav
          className="desktop-nav"
          style={{
            display: "flex",
            alignItems: "center",
            background: "rgba(255, 255, 255, 0.03)",
            border: "1px solid var(--border-glass)",
            borderRadius: "var(--radius-full)",
            padding: "4px 8px",
            boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.08)",
          }}
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.key;
            return (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                style={{
                  background: isActive ? "linear-gradient(135deg, rgba(0, 240, 255, 0.18) 0%, rgba(0, 119, 215, 0.22) 100%)" : "transparent",
                  color: isActive ? "#FFFFFF" : "var(--text-secondary)",
                  padding: "7px 15px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.85rem",
                  fontWeight: isActive ? 700 : 500,
                  border: isActive ? "1px solid rgba(0, 240, 255, 0.35)" : "1px solid transparent",
                  boxShadow: isActive ? "0 0 16px rgba(0, 240, 255, 0.2)" : "none",
                  transition: "all var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "#FFFFFF";
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "var(--text-secondary)";
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls & Authentication Profile */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {isAdmin && (
            <button
              onClick={() => handleNav("admin")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                background: "rgba(245, 158, 11, 0.15)",
                color: "#FBBF24",
                border: "1px solid rgba(245, 158, 11, 0.4)",
                padding: "8px 16px",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.84rem",
                fontWeight: 700,
                boxShadow: "0 0 18px rgba(245, 158, 11, 0.2)",
              }}
            >
              <LayoutDashboard size={15} />
              Command Console
            </button>
          )}

          {isAuthenticated ? (
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                onClick={() => handleNav("profile")}
                title="View Patron Profile & Security Dossier"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid var(--border-glass-bright)",
                  padding: "6px 14px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  transition: "all var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--unesco-cyan)";
                  e.currentTarget.style.boxShadow = "0 0 16px rgba(0, 240, 255, 0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-glass-bright)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: "rgba(0, 240, 255, 0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <User size={13} color="var(--unesco-cyan)" />
                </div>
                <span style={{ color: "#FFF", fontWeight: 600 }}>{user?.name}</span>
                {user?.role === "admin" && (
                  <span className="badge-luminous badge-gold" style={{ fontSize: "0.62rem", padding: "1px 6px" }}>
                    DIRECTOR
                  </span>
                )}
              </div>
              <button
                onClick={logout}
                title="Disconnect Session"
                style={{
                  background: "rgba(244, 63, 94, 0.12)",
                  color: "#F43F5E",
                  border: "1px solid rgba(244, 63, 94, 0.3)",
                  padding: "8px",
                  borderRadius: "var(--radius-sm)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="btn-primary"
              style={{ padding: "9px 20px", fontSize: "0.88rem" }}
            >
              <Sparkles size={16} />
              Access Gateway
            </button>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-btn"
            style={{
              background: "transparent",
              color: "#FFFFFF",
              padding: "6px",
              display: "none",
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            background: "rgba(6, 11, 24, 0.98)",
            borderBottom: "1px solid var(--border-glass)",
            padding: "20px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNav(item.key)}
              style={{
                textAlign: "left",
                padding: "12px 16px",
                borderRadius: "var(--radius-sm)",
                background: currentPage === item.key ? "rgba(0, 240, 255, 0.12)" : "transparent",
                color: currentPage === item.key ? "var(--unesco-cyan)" : "var(--text-secondary)",
                fontWeight: 600,
                border: currentPage === item.key ? "1px solid var(--border-cyan-glow)" : "none",
              }}
            >
              {item.label}
            </button>
          ))}
          {isAdmin && (
            <button
              onClick={() => handleNav("admin")}
              style={{
                textAlign: "left",
                padding: "12px 16px",
                borderRadius: "var(--radius-sm)",
                background: "rgba(245, 158, 11, 0.12)",
                color: "#FBBF24",
                fontWeight: 600,
              }}
            >
              Command Console
            </button>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 1080px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 768px) {
          .telemetry-desktop { display: inline !important; }
        }
      `}</style>
    </header>
  );
}
