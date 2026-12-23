import React, { useState, useEffect } from "react";
import { Leaf, ChevronUp, ChevronDown } from "lucide-react";

/**
 * Modernized CarbonFootprintDisplay component.
 * Monitors client-side network transfer size via the Performance API
 * and computes estimated CO2 emission using the Sustainable Web Design model
 * at 3-second intervals.
 */
export const CarbonFootprintDisplay = () => {
  const [data, setData] = useState({ gCO2: 0, bytes: 0 });
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    const calculateFootprint = () => {
      if (
        typeof window !== "undefined" &&
        window.performance &&
        typeof window.performance.getEntriesByType === "function"
      ) {
        const resources = window.performance.getEntriesByType("resource") || [];
        const totalBytes = resources.reduce(
          (acc, res) => acc + (res.transferSize || 0),
          0
        );

        // Sustainable Web Design model: 442 grams CO2 per gigabyte of transferred data
        const carbonEmitted = (totalBytes / (1024 * 1024 * 1024)) * 442;

        setData({
          gCO2: carbonEmitted,
          bytes: totalBytes,
        });
      }
    };

    // Calculate immediately on mount
    calculateFootprint();

    // Query performance entries at exact 3-second intervals (3000ms)
    const interval = setInterval(calculateFootprint, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 9999,
        background: "rgba(11, 15, 25, 0.92)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        border: "1px solid rgba(16, 185, 129, 0.4)",
        borderRadius: "16px",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6), 0 0 25px rgba(16, 185, 129, 0.2)",
        padding: minimized ? "10px 18px" : "18px 22px",
        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        fontFamily: "var(--font-body, Arial, sans-serif)",
        minWidth: "220px",
        maxWidth: "300px",
      }}
    >
      <div
        onClick={() => setMinimized(!minimized)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          cursor: "pointer",
          userSelect: "none",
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
          <span
            style={{
              fontSize: "0.85rem",
              fontWeight: 800,
              color: "#10B981",
              letterSpacing: "0.04em",
              fontFamily: "var(--font-mono, monospace)",
              textTransform: "uppercase",
            }}
          >
            🌿 Carbon Monitor
          </span>
        </div>
        <button
          style={{
            background: "transparent",
            color: "#64748B",
            border: "none",
            display: "flex",
            alignItems: "center",
            padding: 0,
            cursor: "pointer",
          }}
          aria-label={minimized ? "Expand carbon telemetry" : "Collapse carbon telemetry"}
        >
          {minimized ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {!minimized && (
        <div style={{ marginTop: "12px", borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingTop: "10px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.82rem",
              color: "#94A3B8",
              marginBottom: "6px",
            }}
          >
            <span>Data transferred:</span>
            <strong style={{ color: "#F8FAFC" }}>{(data.bytes / 1024).toFixed(2)} KB</strong>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.82rem",
              color: "#94A3B8",
              marginBottom: "10px",
            }}
          >
            <span>Estimated CO2:</span>
            <strong style={{ color: "#10B981" }}>{data.gCO2.toFixed(5)} g</strong>
          </div>
          <div
            style={{
              width: "100%",
              height: "4px",
              background: "rgba(255, 255, 255, 0.08)",
              borderRadius: "2px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${Math.min(100, Math.max(5, (data.bytes / (1024 * 500)) * 100))}%`,
                height: "100%",
                background: "linear-gradient(90deg, #10B981 0%, #00F0FF 100%)",
                boxShadow: "0 0 10px #10B981",
                transition: "width 0.4s ease",
              }}
            />
          </div>
          <p
            style={{
              fontSize: "0.7rem",
              color: "#64748B",
              marginTop: "8px",
              fontFamily: "var(--font-mono, monospace)",
            }}
          >
            SWD 442g/GB Model • 3s Sampling
          </p>
        </div>
      )}
    </div>
  );
};

export default CarbonFootprintDisplay;