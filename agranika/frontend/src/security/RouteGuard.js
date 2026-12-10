import React from "react";
import { validateClientSession } from "../utils/security";
import { ShieldAlert, Lock, ArrowRight, Home } from "lucide-react";

export const ROUTE_PERMISSIONS = {
  home: { requiresAuth: false, requiresAdmin: false, title: "Mission Hub" },
  pillars: { requiresAuth: false, requiresAdmin: false, title: "UNESCO Pillars" },
  children: { requiresAuth: false, requiresAdmin: false, title: "Scholar Directory" },
  donate: { requiresAuth: true, requiresAdmin: false, title: "Grant Matrix" },
  profile: { requiresAuth: true, requiresAdmin: false, title: "Patron Profile" },
  sponsor: { requiresAuth: true, requiresAdmin: false, title: "Sponsor Scholar" },
  volunteer: { requiresAuth: true, requiresAdmin: false, title: "Ambassadors" },
  contact: { requiresAuth: true, requiresAdmin: false, title: "Secretariat Inquiries" },
  admin: { requiresAuth: true, requiresAdmin: true, title: "Command Console" },
};

export function verifyRouteAccess(routeKey) {
  const perm = ROUTE_PERMISSIONS[routeKey] || { requiresAuth: false, requiresAdmin: false };
  if (!perm.requiresAuth && !perm.requiresAdmin) {
    return { allowed: true, reason: null, title: perm.title };
  }

  const session = validateClientSession();

  // Validate token existence and expiry
  if (!session.isValid) {
    return {
      allowed: false,
      reason: "AUTH_REQUIRED",
      title: perm.title,
      session,
    };
  }

  // Validate admin role
  if (perm.requiresAdmin && session.role !== "admin") {
    return {
      allowed: false,
      reason: "ADMIN_REQUIRED",
      title: perm.title,
      session,
    };
  }

  return { allowed: true, reason: null, title: perm.title, session };
}

export function RouteGuard({ routeKey, onOpenAuth, navigateTo, children }) {
  const check = verifyRouteAccess(routeKey);

  if (!check.allowed) {
    if (check.reason === "AUTH_REQUIRED") {
      return (
        <div className="fade-in" style={{ maxWidth: "640px", margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
          <div className="glass-panel" style={{ padding: "50px 36px", border: "1px solid var(--border-cyan-glow)" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                margin: "0 auto 20px auto",
                borderRadius: "20px",
                background: "rgba(0, 240, 255, 0.15)",
                border: "1px solid var(--border-cyan-glow)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Lock size={32} color="var(--unesco-cyan)" />
            </div>

            <span className="badge-luminous badge-unesco" style={{ marginBottom: "16px" }}>
              AUTHENTICATION RESTRICTION
            </span>

            <h2 style={{ fontSize: "1.8rem", color: "#FFF", marginTop: "8px", marginBottom: "12px" }}>
              Patron Authentication Required
            </h2>

            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "28px" }}>
              The module <strong style={{ color: "#FFF" }}>"{check.title}"</strong> is secured by UNESCO patron security protocols.
              Please authenticate your credentials to proceed.
            </p>

            <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
              <button
                onClick={onOpenAuth}
                className="btn-primary"
                style={{ padding: "12px 26px" }}
              >
                Authenticate Credentials <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigateTo("home")}
                className="btn-secondary"
                style={{ padding: "12px 20px" }}
              >
                Return to Hub
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (check.reason === "ADMIN_REQUIRED") {
      return (
        <div className="fade-in" style={{ maxWidth: "640px", margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
          <div className="glass-panel" style={{ padding: "50px 36px", border: "1px solid rgba(244, 63, 94, 0.4)" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                margin: "0 auto 20px auto",
                borderRadius: "20px",
                background: "rgba(244, 63, 94, 0.15)",
                border: "1px solid rgba(244, 63, 94, 0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ShieldAlert size={32} color="#F43F5E" />
            </div>

            <span className="badge-luminous" style={{ color: "#F43F5E", borderColor: "rgba(244, 63, 94, 0.4)", background: "rgba(244, 63, 94, 0.15)", marginBottom: "16px" }}>
              SECURITY CLEARANCE VIOLATION
            </span>

            <h2 style={{ fontSize: "1.8rem", color: "#FFF", marginTop: "8px", marginBottom: "12px" }}>
              Director Clearance Required
            </h2>

            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "28px" }}>
              Access to <strong style={{ color: "#FFF" }}>"{check.title}"</strong> is restricted exclusively to
              authorized UNESCO Administrative Directors (<code style={{ color: "var(--solar-amber)" }}>role === 'admin'</code>).
            </p>

            <button
              onClick={() => navigateTo("home")}
              className="btn-primary"
              style={{ padding: "12px 28px" }}
            >
              <Home size={16} />
              Return to Safe Mission Hub
            </button>
          </div>
        </div>
      );
    }
  }

  return children;
}
