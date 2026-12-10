import React, { useState } from "react";
import { BookOpen, Laptop, Leaf, ArrowRight } from "lucide-react";

export function PillarsPage({ navigateTo }) {
  const [activePillar, setActivePillar] = useState("stem");

  const pillarsData = {
    stem: {
      id: "stem",
      title: "Foundational & STEM Academics",
      badge: "CORE CURRICULUM",
      subtitle: "Universal foundational literacy and mathematics frameworks for early-stage learners.",
      icon: <BookOpen size={30} color="#38BDF8" />,
      color: "#38BDF8",
      points: [
        {
          title: "Standardized Learning Trajectories",
          desc: "Curriculums mapped to UNESCO learning standards, providing progressive reading, critical thinking, and mathematics milestones.",
        },
        {
          title: "Bilingual Cognitive Development",
          desc: "Instruction in native regional dialects alongside foundational international English to prepare students for global knowledge access.",
        },
        {
          title: "Continuous Assessment & Scholar Analytics",
          desc: "Periodic non-punitive diagnostic evaluations tracking scholar progression and diagnosing reading hurdles early.",
        },
      ],
      stats: { metric: "99.4%", label: "Curriculum Completion Rate" },
    },
    digital: {
      id: "digital",
      title: "Digital Classrooms & AI Equity",
      badge: "FUTURE TECH",
      subtitle: "Deploying low-cost edge computing, digital libraries, and foundational coding laboratories.",
      icon: <Laptop size={30} color="#00E5FF" />,
      color: "#00E5FF",
      points: [
        {
          title: "Low-Power Solar Tablets",
          desc: "Ruggedized tablets pre-loaded with offline open-source educational software (Kolibri, Wikipedia for Schools, Scratch).",
        },
        {
          title: "AI-Assisted Adaptive Tutoring",
          desc: "Local, privacy-first AI assistance adapting to individual student pacing, offering personalized practice challenges.",
        },
        {
          title: "Code Literacy & Algorithmic Problem Solving",
          desc: "Hands-on visual and block-based programming exercises teaching logical problem-solving from primary grades.",
        },
      ],
      stats: { metric: "140+", label: "Connected Micro-Labs" },
    },
    green: {
      id: "green",
      title: "Regenerative Eco-Campuses",
      badge: "CLIMATE RESILIENCE",
      subtitle: "Integrating renewable power, sustainable infrastructure, and environmental stewardship.",
      icon: <Leaf size={30} color="#10B981" />,
      color: "#10B981",
      points: [
        {
          title: "Solar Microgrid Infrastructure",
          desc: "Independent clean energy generation guaranteeing uninterrupted classroom lighting and digital device charging.",
        },
        {
          title: "Circular Learning Essentials",
          desc: "Classroom furniture and supplies crafted from biodegradable and locally recycled materials, eliminating single-use waste.",
        },
        {
          title: "Climate Education Curriculum",
          desc: "Interactive ecological stewardship programs educating scholars on local biodiversity preservation and regenerative agriculture.",
        },
      ],
      stats: { metric: "0g Net", label: "Classroom Carbon Footprint" },
    },
  };

  const current = pillarsData[activePillar];

  return (
    <div className="fade-in" style={{ maxWidth: "1240px", margin: "40px auto", padding: "0 24px" }}>
      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <span className="badge-luminous badge-unesco">UNESCO STRATEGIC FRAMEWORK</span>
        <h1 style={{ fontSize: "2.6rem", color: "#FFF", marginTop: "10px" }}>
          Pillars of Global Educational Impact
        </h1>
        <p style={{ color: "#94A3B8", maxWidth: "620px", margin: "10px auto 0 auto" }}>
          Lumina Global operates across three interdependent structural pillars to guarantee holistic, future-proof development for every child.
        </p>
      </div>

      {/* Pillar Tabs */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}
      >
        {Object.values(pillarsData).map((p) => {
          const isSelected = activePillar === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setActivePillar(p.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "12px 24px",
                borderRadius: "12px",
                background: isSelected ? "rgba(0, 229, 255, 0.15)" : "rgba(255, 255, 255, 0.04)",
                border: isSelected ? `1px solid ${p.color}` : "1px solid rgba(255, 255, 255, 0.08)",
                color: isSelected ? "#FFF" : "#94A3B8",
                fontWeight: 600,
                fontSize: "0.95rem",
              }}
            >
              {p.icon}
              <span>{p.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Focus Detail Card */}
      <div
        className="glass-panel"
        style={{
          padding: "48px 40px",
          border: `1px solid ${current.color}44`,
          boxShadow: `0 20px 60px rgba(0, 0, 0, 0.5), 0 0 30px ${current.color}18`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "24px", marginBottom: "36px" }}>
          <div style={{ maxWidth: "700px" }}>
            <span className="badge-luminous" style={{ color: current.color, borderColor: `${current.color}55`, background: `${current.color}15` }}>
              {current.badge}
            </span>
            <h2 style={{ fontSize: "2.2rem", color: "#FFF", marginTop: "12px", marginBottom: "10px" }}>
              {current.title}
            </h2>
            <p style={{ color: "#CBD5E1", fontSize: "1.05rem", lineHeight: 1.6 }}>
              {current.subtitle}
            </p>
          </div>

          <div
            style={{
              padding: "20px 28px",
              borderRadius: "14px",
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              textAlign: "right",
            }}
          >
            <div style={{ fontSize: "2.4rem", fontWeight: 800, color: current.color, fontFamily: "var(--font-display)" }}>
              {current.stats.metric}
            </div>
            <div style={{ fontSize: "0.8rem", color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              {current.stats.label}
            </div>
          </div>
        </div>

        {/* Pillar Points Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          {current.points.map((pt, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: "24px",
                background: "rgba(255, 255, 255, 0.02)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: `${current.color}22`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: current.color,
                    fontWeight: 700,
                    fontSize: "0.85rem",
                  }}
                >
                  {idx + 1}
                </div>
                <h4 style={{ color: "#FFF", fontSize: "1.05rem" }}>{pt.title}</h4>
              </div>
              <p style={{ color: "#94A3B8", fontSize: "0.88rem", lineHeight: 1.6 }}>
                {pt.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Footer */}
        <div style={{ marginTop: "40px", borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <span style={{ color: "#94A3B8", fontSize: "0.9rem" }}>
            Want to accelerate this specific initiative with a tailored grant or partnership?
          </span>
          <button
            onClick={() => navigateTo("donate")}
            className="btn-primary"
            style={{ padding: "10px 22px", fontSize: "0.9rem" }}
          >
            Contribute to {current.title}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
