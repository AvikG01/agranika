import React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export function Toast({ toast, onClose }) {
  if (!toast) return null;

  const { type = "info", message } = toast;

  const icons = {
    success: <CheckCircle2 size={18} color="#10B981" />,
    error: <AlertCircle size={18} color="#F43F5E" />,
    info: <Info size={18} color="#00E5FF" />,
  };

  const borderColors = {
    success: "rgba(16, 185, 129, 0.4)",
    error: "rgba(244, 63, 94, 0.4)",
    info: "rgba(0, 229, 255, 0.4)",
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 24,
        right: 24,
        zIndex: 99999,
        background: "rgba(15, 23, 42, 0.95)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `1px solid ${borderColors[type] || borderColors.info}`,
        borderRadius: "12px",
        padding: "14px 20px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6)",
        maxWidth: "420px",
        animation: "fadeIn 0.25s ease-out",
        color: "#F8FAFC",
        fontSize: "0.9rem",
      }}
    >
      {icons[type] || icons.info}
      <span style={{ flex: 1, lineHeight: 1.4 }}>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: "transparent",
          color: "#94A3B8",
          padding: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <X size={16} />
      </button>
    </div>
  );
}
