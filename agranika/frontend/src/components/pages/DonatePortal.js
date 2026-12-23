import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { donationApi } from "../../api/donationApi";
import { 
  History, 
  Plus, 
  Minus, 
  ArrowRight
} from "lucide-react";

export function DonatePortal({ pageParams, onOpenAuth, showToast }) {
  const { isAuthenticated, user } = useAuth();

  const [baseAmount, setBaseAmount] = useState(2500);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("bKash");

  const [gifts, setGifts] = useState({
    bag: 0,
    pencil: 0,
    uniform: 0,
  });

  const [donorInfo, setDonorInfo] = useState({
    name: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [historyList, setHistoryList] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  useEffect(() => {
    if (pageParams?.amount) {
      const preset = Number(pageParams.amount);
      if ([500, 2500, 5000].includes(preset)) {
        setBaseAmount(preset);
        setCustomAmount("");
      } else if (preset > 0) {
        setCustomAmount(String(preset));
      }
    }
  }, [pageParams]);

  useEffect(() => {
    if (user?.name) {
      setDonorInfo((prev) => ({
        ...prev,
        name: user.name || "",
        phone: user.phone || "",
      }));
    }
  }, [user]);

  const updateGift = (item, delta) => {
    setGifts((prev) => ({
      ...prev,
      [item]: Math.max(0, prev[item] + delta),
    }));
  };

  const currentBase = customAmount ? Number(customAmount) || 0 : baseAmount;
  const giftsTotal = gifts.bag * 500 + gifts.pencil * 200 + gifts.uniform * 1000;
  const grandTotal = currentBase + giftsTotal;

  const handleDonate = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      showToast({ type: "info", message: "Please authenticate to record your grant in the registry." });
      onOpenAuth();
      return;
    }

    if (grandTotal <= 0) {
      showToast({ type: "error", message: "Grant amount must be greater than zero." });
      return;
    }

    setLoading(true);
    try {
      await donationApi.donate({
        name: donorInfo.name,
        phone: donorInfo.phone,
        amount: grandTotal,
        gifts,
        paymentMethod,
      });

      showToast({ type: "success", message: `✅ Grant of BDT ${grandTotal} recorded successfully! Thank you for illuminating a future.` });
      // Reset gifts
      setGifts({ bag: 0, pencil: 0, uniform: 0 });
      setCustomAmount("");
      setBaseAmount(2500);
    } catch (err) {
      showToast({ type: "error", message: err.message || "Grant transaction failed." });
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    if (!isAuthenticated) {
      showToast({ type: "info", message: "Please authenticate to audit your donation ledger." });
      onOpenAuth();
      return;
    }

    setHistoryLoading(true);
    setShowHistory(true);
    try {
      const records = await donationApi.getHistory();
      setHistoryList(records || []);
    } catch (err) {
      showToast({ type: "error", message: err.message || "Failed to load donation ledger." });
    } finally {
      setHistoryLoading(false);
    }
  };

  return (
    <div className="fade-in" style={{ maxWidth: "1200px", margin: "40px auto", padding: "0 24px" }}>
      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <span className="badge-luminous badge-emerald">DIRECT EDUCATIONAL MICRO-GRANTS</span>
        <h1 style={{ fontSize: "2.8rem", color: "#FFF", marginTop: "10px" }}>
          Lumina Educational Grant Matrix
        </h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: "640px", margin: "10px auto 0 auto" }}>
          Allocate transparent funding towards scholar learning kits, digital materials, and localized classroom supplies.
        </p>

        <div style={{ marginTop: "20px" }}>
          <button
            onClick={fetchHistory}
            className="btn-secondary"
            style={{ fontSize: "0.88rem", padding: "10px 20px" }}
          >
            <History size={16} />
            Audit Personal Grant Ledger
          </button>
        </div>
      </div>

      {/* History Ledger View */}
      {showHistory ? (
        <div className="glass-panel" style={{ padding: "36px", marginBottom: "40px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
            <h3 style={{ fontSize: "1.4rem", color: "#FFF" }}>Personal Philanthropic Ledger</h3>
            <button
              onClick={() => setShowHistory(false)}
              className="btn-secondary"
              style={{ fontSize: "0.85rem", padding: "8px 16px" }}
            >
              Return to Grant Matrix
            </button>
          </div>

          {historyLoading ? (
            <p style={{ color: "var(--text-secondary)" }}>Loading records from distributed ledger...</p>
          ) : historyList.length === 0 ? (
            <p style={{ color: "var(--text-secondary)" }}>No prior grant disbursements recorded under this account.</p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", color: "#CBD5E1", fontSize: "0.9rem" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border-glass-bright)", textAlign: "left" }}>
                    <th style={{ padding: "14px 12px" }}>Timestamp</th>
                    <th style={{ padding: "14px 12px" }}>Disbursed Grant</th>
                    <th style={{ padding: "14px 12px" }}>Provisions Breakdown</th>
                    <th style={{ padding: "14px 12px" }}>Ledger Verification</th>
                  </tr>
                </thead>
                <tbody>
                  {historyList.map((item) => (
                    <tr key={item._id} style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.05)" }}>
                      <td style={{ padding: "14px 12px" }}>{new Date(item.createdAt).toLocaleDateString()}</td>
                      <td style={{ padding: "14px 12px", color: "var(--emerald-beacon)", fontWeight: 700 }}>{item.amount} BDT</td>
                      <td style={{ padding: "14px 12px" }}>
                        Satchel: {item.gifts?.bag || 0} | STEM Kit: {item.gifts?.pencil || 0} | Uniform: {item.gifts?.uniform || 0}
                      </td>
                      <td style={{ padding: "14px 12px" }}>
                        <span className="badge-luminous badge-emerald" style={{ fontSize: "0.68rem" }}>
                          CONFIRMED ON-CHAIN
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleDonate}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "32px" }}>
            {/* Step 1: Base Amount & Addon Kits */}
            <div className="glass-panel" style={{ padding: "36px" }}>
              <h3 style={{ fontSize: "1.3rem", color: "#FFF", marginBottom: "16px" }}>
                1. Select Educational Tier (BDT)
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "20px" }}>
                {[500, 2500, 5000].map((val) => (
                  <button
                    type="button"
                    key={val}
                    onClick={() => {
                      setBaseAmount(val);
                      setCustomAmount("");
                    }}
                    style={{
                      padding: "14px 10px",
                      borderRadius: "var(--radius-sm)",
                      background: baseAmount === val && !customAmount ? "rgba(0, 240, 255, 0.2)" : "rgba(255, 255, 255, 0.04)",
                      border: baseAmount === val && !customAmount ? "1px solid var(--unesco-cyan)" : "1px solid var(--border-glass)",
                      color: baseAmount === val && !customAmount ? "var(--unesco-cyan)" : "#CBD5E1",
                      fontWeight: 700,
                      fontSize: "1rem",
                      boxShadow: baseAmount === val && !customAmount ? "0 0 15px rgba(0, 240, 255, 0.3)" : "none",
                    }}
                  >
                    {val} BDT
                  </button>
                ))}
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: "6px" }}>
                  Or enter bespoke allocation
                </label>
                <input
                  type="number"
                  placeholder="Custom amount in BDT"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "var(--radius-xs)",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid var(--border-glass-bright)",
                    color: "#FFF",
                    outline: "none",
                  }}
                />
              </div>

              {/* Step 2: Physical Kit Loadouts */}
              <h3 style={{ fontSize: "1.3rem", color: "#FFF", marginTop: "32px", marginBottom: "16px" }}>
                2. Physical Kit Provisions
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {/* Backpack */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255, 255, 255, 0.03)", padding: "14px 18px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-glass)" }}>
                  <div>
                    <div style={{ color: "#FFF", fontWeight: 700, fontSize: "0.95rem" }}>Solar Satchel & Backpack</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>500 BDT per unit</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <button type="button" onClick={() => updateGift("bag", -1)} className="btn-secondary" style={{ padding: "6px 10px" }}><Minus size={14} /></button>
                    <span style={{ minWidth: "22px", textAlign: "center", fontWeight: 700, fontSize: "1rem" }}>{gifts.bag}</span>
                    <button type="button" onClick={() => updateGift("bag", 1)} className="btn-secondary" style={{ padding: "6px 10px" }}><Plus size={14} /></button>
                  </div>
                </div>

                {/* Pencil / STEM Kit */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255, 255, 255, 0.03)", padding: "14px 18px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-glass)" }}>
                  <div>
                    <div style={{ color: "#FFF", fontWeight: 700, fontSize: "0.95rem" }}>STEM Geometry & Writing Kit</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>200 BDT per unit</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <button type="button" onClick={() => updateGift("pencil", -1)} className="btn-secondary" style={{ padding: "6px 10px" }}><Minus size={14} /></button>
                    <span style={{ minWidth: "22px", textAlign: "center", fontWeight: 700, fontSize: "1rem" }}>{gifts.pencil}</span>
                    <button type="button" onClick={() => updateGift("pencil", 1)} className="btn-secondary" style={{ padding: "6px 10px" }}><Plus size={14} /></button>
                  </div>
                </div>

                {/* Uniform */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255, 255, 255, 0.03)", padding: "14px 18px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-glass)" }}>
                  <div>
                    <div style={{ color: "#FFF", fontWeight: 700, fontSize: "0.95rem" }}>Academy Uniform & Shoes</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>1,000 BDT per unit</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <button type="button" onClick={() => updateGift("uniform", -1)} className="btn-secondary" style={{ padding: "6px 10px" }}><Minus size={14} /></button>
                    <span style={{ minWidth: "22px", textAlign: "center", fontWeight: 700, fontSize: "1rem" }}>{gifts.uniform}</span>
                    <button type="button" onClick={() => updateGift("uniform", 1)} className="btn-secondary" style={{ padding: "6px 10px" }}><Plus size={14} /></button>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Identity & Gateway */}
            <div className="glass-panel" style={{ padding: "36px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <h3 style={{ fontSize: "1.3rem", color: "#FFF", marginBottom: "16px" }}>
                  3. Donor Identity & Gateway
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "26px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: "6px" }}>
                      Donor Name / Institution
                    </label>
                    <input
                      type="text"
                      value={donorInfo.name}
                      onChange={(e) => setDonorInfo({ ...donorInfo, name: e.target.value })}
                      required
                      placeholder="e.g. Dr. Aris Thorne"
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
                      Direct Contact Phone
                    </label>
                    <input
                      type="text"
                      value={donorInfo.phone}
                      onChange={(e) => setDonorInfo({ ...donorInfo, phone: e.target.value })}
                      required
                      placeholder="+880 1800-000000"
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
                      Disbursement Gateway
                    </label>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
                      {["bKash", "Nagad", "EFT / Card"].map((method) => (
                        <button
                          type="button"
                          key={method}
                          onClick={() => setPaymentMethod(method)}
                          style={{
                            padding: "12px 8px",
                            borderRadius: "var(--radius-xs)",
                            fontSize: "0.85rem",
                            fontWeight: 700,
                            background: paymentMethod === method ? "rgba(16, 185, 129, 0.22)" : "rgba(255, 255, 255, 0.04)",
                            border: paymentMethod === method ? "1px solid var(--emerald-beacon)" : "1px solid var(--border-glass)",
                            color: paymentMethod === method ? "var(--emerald-beacon)" : "var(--text-secondary)",
                            boxShadow: paymentMethod === method ? "0 0 14px rgba(16, 185, 129, 0.25)" : "none",
                          }}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Grant Calculation Summary Card */}
                <div
                  style={{
                    padding: "22px",
                    borderRadius: "var(--radius-sm)",
                    background: "rgba(16, 185, 129, 0.08)",
                    border: "1px solid var(--border-emerald-glow)",
                    marginBottom: "24px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", color: "var(--text-secondary)", marginBottom: "6px" }}>
                    <span>Academic Grant:</span>
                    <strong style={{ color: "#FFF" }}>{currentBase} BDT</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", color: "var(--text-secondary)", marginBottom: "12px" }}>
                    <span>Physical Kit Loadout:</span>
                    <strong style={{ color: "#FFF" }}>{giftsTotal} BDT</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(255, 255, 255, 0.1)", paddingTop: "12px" }}>
                    <span style={{ color: "#CBD5E1", fontWeight: 700 }}>Total Disbursement:</span>
                    <span style={{ color: "var(--emerald-beacon)", fontSize: "1.5rem", fontWeight: 800, fontFamily: "var(--font-display)" }}>
                      {grandTotal} BDT
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-emerald"
                style={{ width: "100%", padding: "15px", fontSize: "1.02rem" }}
              >
                {loading ? "Authorizing Grant..." : `Disburse Grant of ${grandTotal} BDT`}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
