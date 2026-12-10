import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { adminApi } from "../../api/adminApi";
import { 
  Users, 
  HeartHandshake, 
  Coins, 
  Database, 
  Trash2, 
  RefreshCw, 
  Sparkles,
  Radio
} from "lucide-react";

export function AdminConsole({ navigateTo, showToast }) {
  const { isAdmin, isAuthenticated } = useAuth();

  const [data, setData] = useState({
    stats: {
      totalUsers: 0,
      totalChildren: 0,
      totalDonationAmount: 0,
      sponsoredChildrenCount: 0,
    },
    donations: [],
    users: [],
  });

  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const result = await adminApi.getStats();
      setData(result);
    } catch (err) {
      showToast({ type: "error", message: `Admin metrics retrieval error: ${err.message}` });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      showToast({ type: "error", message: "Access Restricted: Security clearance requires Admin role." });
      navigateTo("home");
      return;
    }
    fetchStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, isAdmin]);

  const handleSeedChildren = async () => {
    if (!window.confirm("Initialize/Seed 20 verified children profiles into the MongoDB database?")) return;
    setSeeding(true);
    try {
      const res = await adminApi.seedChildren();
      showToast({ type: "success", message: res.message || "Database seeded with 20 children profiles." });
      await fetchStats();
    } catch (err) {
      showToast({ type: "error", message: `Seeding error: ${err.message}` });
    } finally {
      setSeeding(false);
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (!window.confirm(`Are you certain you wish to purge user "${userName}" from the registry?`)) return;
    try {
      await adminApi.deleteUser(userId);
      showToast({ type: "success", message: `User "${userName}" successfully revoked and removed.` });
      await fetchStats();
    } catch (err) {
      showToast({ type: "error", message: `Delete error: ${err.message}` });
    }
  };

  if (!isAdmin) return null;

  return (
    <div className="fade-in" style={{ maxWidth: "1320px", margin: "40px auto", padding: "0 24px" }}>
      {/* HUD Header */}
      <div
        className="glass-panel"
        style={{
          padding: "30px 36px",
          marginBottom: "36px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <span className="badge-luminous badge-gold">
              <Radio size={12} className="pulse-beacon" /> MISSION CONTROL COMMAND
            </span>
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
              SECURITY CLEARANCE: LEVEL 1 (DIRECTOR)
            </span>
          </div>
          <h1 style={{ fontSize: "2.4rem", color: "#FFF" }}>
            Lumina Administrative Telemetry Hub
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", marginTop: "4px" }}>
            Decentralized node monitoring, real-time donation verification, and scholar directory management.
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button
            onClick={fetchStats}
            disabled={loading}
            className="btn-secondary"
            style={{ fontSize: "0.88rem", padding: "10px 18px" }}
          >
            <RefreshCw size={15} className={loading ? "spin" : ""} />
            Sync Telemetry
          </button>

          <button
            onClick={handleSeedChildren}
            disabled={seeding}
            className="btn-emerald"
            style={{ fontSize: "0.88rem", padding: "10px 20px" }}
          >
            <Database size={15} />
            {seeding ? "Injecting Dataset..." : "Seed 20 Scholar Records"}
          </button>
        </div>
      </div>

      {/* Futuristic KPI Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "22px",
          marginBottom: "40px",
        }}
      >
        <div className="glass-card" style={{ padding: "26px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)", marginBottom: "10px" }}>
            <span style={{ fontSize: "0.82rem", textTransform: "uppercase", fontWeight: 700, fontFamily: "var(--font-mono)" }}>
              Authenticated Users
            </span>
            <Users size={18} color="var(--unesco-cyan)" />
          </div>
          <div style={{ fontSize: "2.6rem", fontWeight: 800, color: "#FFF", fontFamily: "var(--font-display)" }}>
            {data.stats.totalUsers}
          </div>
          <div style={{ fontSize: "0.78rem", color: "var(--unesco-cyan)", marginTop: "4px" }}>
            Active verified patrons & sponsors
          </div>
        </div>

        <div className="glass-card" style={{ padding: "26px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)", marginBottom: "10px" }}>
            <span style={{ fontSize: "0.82rem", textTransform: "uppercase", fontWeight: 700, fontFamily: "var(--font-mono)" }}>
              Scholars in Roster
            </span>
            <Sparkles size={18} color="#38BDF8" />
          </div>
          <div style={{ fontSize: "2.6rem", fontWeight: 800, color: "#38BDF8", fontFamily: "var(--font-display)" }}>
            {data.stats.totalChildren}
          </div>
          <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: "4px" }}>
            Validated children profiles in DB
          </div>
        </div>

        <div className="glass-card" style={{ padding: "26px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)", marginBottom: "10px" }}>
            <span style={{ fontSize: "0.82rem", textTransform: "uppercase", fontWeight: 700, fontFamily: "var(--font-mono)" }}>
              Sponsored Scholars
            </span>
            <HeartHandshake size={18} color="var(--emerald-beacon)" />
          </div>
          <div style={{ fontSize: "2.6rem", fontWeight: 800, color: "var(--emerald-beacon)", fontFamily: "var(--font-display)" }}>
            {data.stats.sponsoredChildrenCount}
          </div>
          <div style={{ fontSize: "0.78rem", color: "var(--emerald-beacon)", marginTop: "4px" }}>
            Active monthly covenants funded
          </div>
        </div>

        <div className="glass-card" style={{ padding: "26px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)", marginBottom: "10px" }}>
            <span style={{ fontSize: "0.82rem", textTransform: "uppercase", fontWeight: 700, fontFamily: "var(--font-mono)" }}>
              Cumulative Grants
            </span>
            <Coins size={18} color="var(--solar-amber)" />
          </div>
          <div style={{ fontSize: "2.6rem", fontWeight: 800, color: "var(--solar-amber)", fontFamily: "var(--font-display)" }}>
            {data.stats.totalDonationAmount.toLocaleString()} <span style={{ fontSize: "1.1rem" }}>BDT</span>
          </div>
          <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: "4px" }}>
            Recorded through digital gateways
          </div>
        </div>
      </div>

      {/* Dual Mission Control Tables */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))", gap: "30px" }}>
        {/* Real-time Grants Ledger */}
        <div className="glass-panel" style={{ padding: "30px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
            <h3 style={{ fontSize: "1.3rem", color: "#FFF" }}>
              💰 Disbursed Grants Ledger
            </h3>
            <span className="badge-luminous badge-emerald" style={{ fontSize: "0.68rem" }}>
              LIVE AUDIT
            </span>
          </div>

          <div style={{ overflowX: "auto", maxHeight: "420px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", color: "#CBD5E1", fontSize: "0.86rem" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-glass-bright)", textAlign: "left" }}>
                  <th style={{ padding: "12px 10px" }}>Patron</th>
                  <th style={{ padding: "12px 10px" }}>Amount</th>
                  <th style={{ padding: "12px 10px" }}>Gateway</th>
                  <th style={{ padding: "12px 10px" }}>Recorded Date</th>
                </tr>
              </thead>
              <tbody>
                {data.donations.length > 0 ? (
                  data.donations.map((d) => (
                    <tr key={d._id} style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.04)" }}>
                      <td style={{ padding: "12px 10px", color: "#FFF", fontWeight: 600 }}>{d.name}</td>
                      <td style={{ padding: "12px 10px", color: "var(--emerald-beacon)", fontWeight: 700 }}>{d.amount} BDT</td>
                      <td style={{ padding: "12px 10px" }}>
                        <span style={{ padding: "3px 10px", borderRadius: "12px", background: "rgba(255, 255, 255, 0.05)", fontSize: "0.75rem", fontFamily: "var(--font-mono)" }}>
                          {d.paymentMethod || "bKash"}
                        </span>
                      </td>
                      <td style={{ padding: "12px 10px", color: "var(--text-muted)", fontSize: "0.8rem" }}>
                        {new Date(d.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ padding: "26px", textAlign: "center", color: "var(--text-muted)" }}>
                      No grants currently recorded in the database.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Account Registry */}
        <div className="glass-panel" style={{ padding: "30px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
            <h3 style={{ fontSize: "1.3rem", color: "#FFF" }}>
              👤 User Accounts Governance
            </h3>
            <span className="badge-luminous badge-unesco" style={{ fontSize: "0.68rem" }}>
              RBAC ACTIVE
            </span>
          </div>

          <div style={{ overflowX: "auto", maxHeight: "420px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", color: "#CBD5E1", fontSize: "0.86rem" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-glass-bright)", textAlign: "left" }}>
                  <th style={{ padding: "12px 10px" }}>Account Name</th>
                  <th style={{ padding: "12px 10px" }}>Email</th>
                  <th style={{ padding: "12px 10px" }}>Access Role</th>
                  <th style={{ padding: "12px 10px", textAlign: "right" }}>Revoke</th>
                </tr>
              </thead>
              <tbody>
                {data.users.length > 0 ? (
                  data.users.map((u) => (
                    <tr key={u._id} style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.04)" }}>
                      <td style={{ padding: "12px 10px", color: "#FFF", fontWeight: 600 }}>{u.name}</td>
                      <td style={{ padding: "12px 10px", color: "var(--text-secondary)" }}>{u.email}</td>
                      <td style={{ padding: "12px 10px" }}>
                        <span className="badge-luminous badge-unesco" style={{ fontSize: "0.7rem", padding: "2px 8px" }}>
                          {u.role}
                        </span>
                      </td>
                      <td style={{ padding: "12px 10px", textAlign: "right" }}>
                        <button
                          onClick={() => handleDeleteUser(u._id, u.name)}
                          style={{
                            background: "rgba(244, 63, 94, 0.12)",
                            color: "#F43F5E",
                            border: "1px solid rgba(244, 63, 94, 0.3)",
                            padding: "6px 10px",
                            borderRadius: "var(--radius-xs)",
                            cursor: "pointer",
                          }}
                          title="Purge user from database"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ padding: "26px", textAlign: "center", color: "var(--text-muted)" }}>
                      No standard user accounts found in registry.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
