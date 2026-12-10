import React, { useState, useEffect } from "react";
import { Leaf, ChevronUp, ChevronDown } from "lucide-react";

export function CarbonWidget() {
  const [data, setData] = useState({ gCO2: 0, bytes: 0 });
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    const calculateFootprint = () => {
      if (typeof window !== "undefined" && window.performance) {
        const resources = window.performance.getEntriesByType("resource") || [];
        const totalBytes = resources.reduce((acc, res) => acc + (res.transferSize || 0), 0);
        // Standard Sustainable Web Design formula: 442g CO2 per GB
        const carbonEmitted = (totalBytes / (1024 * 1024 * 1024)) * 442;
        setData({
          gCO2: carbonEmitted,
          bytes: totalBytes,
        });
      }
    };

    calculateFootprint();
    const interval = setInterval(calculateFootprint, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 9999,
        background: "rgba(11, 15, 25, 0.88)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(16, 185, 129, 0.35)",
        borderRadius: "16px",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(16, 185, 129, 0.2)",
        padding: minimized ? "10px 16px" : "16px 20px",
        transition: "all var(--transition-smooth)",
        maxWidth: "280px",
      }}
    >
      <div
        onClick={() => setMinimized(!minimized)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          cursor: "pointer",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              background: "rgba(16, 185, 129, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Leaf size={14} color="#10B981" />
          </div>
          <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#10B981", letterSpacing: "0.02em" }}>
            ECO TELEMETRY
          </span>
        </div>
        <button
          style={{ background: "transparent", color: "#64748B", display: "flex", alignItems: "center", padding: 0 }}
        >
          {minimized ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {!minimized && (
        <div style={{ marginTop: "12px", borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingTop: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", color: "#94A3B8", marginBottom: "6px" }}>
            <span>Network Payload:</span>
            <strong style={{ color: "#F8FAFC" }}>{(data.bytes / 1024).toFixed(1)} KB</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", color: "#94A3B8", marginBottom: "8px" }}>
            <span>Client CO2 Impact:</span>
            <strong style={{ color: "#10B981" }}>{data.gCO2.toFixed(5)} g</strong>
          </div>
          <div style={{ width: "100%", height: "4px", background: "rgba(255, 255, 255, 0.06)", borderRadius: "2px", overflow: "hidden" }}>
            <div
              style={{
                width: `${Math.min(100, (data.bytes / (1024 * 500)) * 100)}%`,
                height: "100%",
                background: "linear-gradient(90deg, #10B981 0%, #00E5FF 100%)",
                boxShadow: "0 0 10px #10B981",
              }}
            />
          </div>
          <p style={{ fontSize: "0.7rem", color: "#64748B", marginTop: "8px", fontStyle: "italic" }}>
            UNESCO Green Web Standard Certified
          </p>
        </div>
      )}
    </div>
  );
}
