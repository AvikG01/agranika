import React, { useState } from "react";
import { 
  Sparkles, 
  Search, 
  Filter, 
  X
} from "lucide-react";

export function ChildrenDirectory({ navigateTo, onSelectScholar }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGender, setSelectedGender] = useState("all");
  const [activeScholarModal, setActiveScholarModal] = useState(null);

  const childrenDataset = [
    { id: 1, regId: "LUM-2601", name: "Amina", age: 11, className: "Class 5", gender: "Female", region: "Khulna Delta", ambition: "Environmental Scientist", gpa: "97.4%", status: "Needs Sponsor" },
    { id: 2, regId: "LUM-2602", name: "Rahim", age: 8, className: "Class 2", gender: "Male", region: "Sylhet Valley", ambition: "Software Engineer", gpa: "94.8%", status: "Needs Sponsor" },
    { id: 3, regId: "LUM-2603", name: "Sumaiya", age: 12, className: "Class 6", gender: "Female", region: "Dhaka Riverside", ambition: "Medical Doctor", gpa: "98.2%", status: "Needs Sponsor" },
    { id: 4, regId: "LUM-2604", name: "Karim", age: 10, className: "Class 4", gender: "Male", region: "Chittagong Hills", ambition: "Solar Architect", gpa: "92.6%", status: "Needs Sponsor" },
    { id: 5, regId: "LUM-2605", name: "Nusrat", age: 11, className: "Class 5", gender: "Female", region: "Barisal Coast", ambition: "Educator & Writer", gpa: "95.1%", status: "Needs Sponsor" },
    { id: 6, regId: "LUM-2606", name: "Hasan", age: 12, className: "Class 6", gender: "Male", region: "Rangpur Plains", ambition: "Robotics Engineer", gpa: "96.7%", status: "Needs Sponsor" },
    { id: 7, regId: "LUM-2607", name: "Mim", age: 8, className: "Class 2", gender: "Female", region: "Rajshahi", ambition: "Agritech Specialist", gpa: "93.5%", status: "Needs Sponsor" },
    { id: 8, regId: "LUM-2608", name: "Sabbir", age: 10, className: "Class 4", gender: "Male", region: "Dhaka Suburbs", ambition: "Civil Infrastructure Engineer", gpa: "91.8%", status: "Needs Sponsor" },
    { id: 9, regId: "LUM-2609", name: "Tania", age: 12, className: "Class 6", gender: "Female", region: "Mymensingh", ambition: "Biochemist", gpa: "97.9%", status: "Needs Sponsor" },
    { id: 10, regId: "LUM-2610", name: "Jony", age: 11, className: "Class 5", gender: "Male", region: "Bogra", ambition: "Mathematician", gpa: "95.4%", status: "Needs Sponsor" },
    { id: 11, regId: "LUM-2611", name: "Priya", age: 13, className: "Class 7", gender: "Female", region: "Jessore", ambition: "Humanitarian Journalist", gpa: "98.0%", status: "Needs Sponsor" },
    { id: 12, regId: "LUM-2612", name: "Rakib", age: 12, className: "Class 6", gender: "Male", region: "Comilla", ambition: "Data Systems Analyst", gpa: "94.2%", status: "Needs Sponsor" },
    { id: 13, regId: "LUM-2613", name: "Lamia", age: 8, className: "Class 2", gender: "Female", region: "Cox's Bazar", ambition: "Marine Biologist", gpa: "96.3%", status: "Needs Sponsor" },
    { id: 14, regId: "LUM-2614", name: "Rifat", age: 11, className: "Class 5", gender: "Male", region: "Dinajpur", ambition: "Aerospace Pioneer", gpa: "93.9%", status: "Needs Sponsor" },
    { id: 15, regId: "LUM-2615", name: "Sadia", age: 12, className: "Class 6", gender: "Female", region: "Faridpur", ambition: "Pediatric Surgeon", gpa: "99.1%", status: "Needs Sponsor" },
    { id: 16, regId: "LUM-2616", name: "Nabil", age: 9, className: "Class 3", gender: "Male", region: "Pabna", ambition: "Cybersecurity Analyst", gpa: "94.0%", status: "Needs Sponsor" },
    { id: 17, regId: "LUM-2617", name: "Mahi", age: 7, className: "Class 1", gender: "Female", region: "Kushtia", ambition: "Creative Technologist", gpa: "92.8%", status: "Needs Sponsor" },
    { id: 18, regId: "LUM-2618", name: "Omar", age: 6, className: "Class KG", gender: "Male", region: "Tangail", ambition: "Astronomer", gpa: "95.0%", status: "Needs Sponsor" },
    { id: 19, regId: "LUM-2619", name: "Tuba", age: 14, className: "Class 8", gender: "Female", region: "Narayanganj", ambition: "Diplomat & Advocate", gpa: "97.5%", status: "Needs Sponsor" },
    { id: 20, regId: "LUM-2620", name: "Farhan", age: 15, className: "Class 9", gender: "Male", region: "Gazipur", ambition: "AI Systems Pioneer", gpa: "98.7%", status: "Needs Sponsor" },
  ];

  const filteredChildren = childrenDataset.filter((child) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      !query ||
      child.name.toLowerCase().includes(query) ||
      child.age.toString() === query ||
      child.className.toLowerCase().includes(query) ||
      child.ambition.toLowerCase().includes(query) ||
      child.region.toLowerCase().includes(query);

    const matchesGender = selectedGender === "all" || child.gender.toLowerCase() === selectedGender.toLowerCase();
    return matchesSearch && matchesGender;
  });

  const handleSponsorClick = (child) => {
    if (onSelectScholar) onSelectScholar(child);
    navigateTo("sponsor", { scholarName: child.name });
  };

  return (
    <div className="fade-in" style={{ maxWidth: "1320px", margin: "40px auto", padding: "0 24px" }}>
      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <span className="badge-luminous badge-unesco">UNESCO SCHOLAR REGISTRY</span>
        <h1 style={{ fontSize: "2.6rem", color: "#FFF", marginTop: "10px" }}>
          Global Scholar Dossier Directory
        </h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: "660px", margin: "10px auto 0 auto" }}>
          Discover the verified profiles of enrolled learners. Select a scholar to inspect their educational progress
          and commit a direct monthly sponsorship.
        </p>
      </div>

      {/* Advanced Filter Matrix */}
      <div
        className="glass-panel"
        style={{
          padding: "20px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
          marginBottom: "36px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: "1 1 320px" }}>
          <Search size={18} color="var(--unesco-cyan)" />
          <input
            type="text"
            placeholder="Search scholar by name, aspiration, region, or age..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: "100%",
              padding: "11px 16px",
              borderRadius: "var(--radius-sm)",
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid var(--border-glass-bright)",
              color: "#FFF",
              fontSize: "0.9rem",
              outline: "none",
            }}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <Filter size={16} color="var(--text-muted)" />
          <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Cohort Filter:</span>
          {["all", "female", "male"].map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGender(g)}
              style={{
                padding: "7px 16px",
                borderRadius: "var(--radius-full)",
                fontSize: "0.82rem",
                textTransform: "capitalize",
                fontWeight: 600,
                background: selectedGender === g ? "rgba(0, 240, 255, 0.2)" : "rgba(255, 255, 255, 0.04)",
                color: selectedGender === g ? "var(--unesco-cyan)" : "var(--text-secondary)",
                border: selectedGender === g ? "1px solid var(--unesco-cyan)" : "1px solid var(--border-glass)",
                boxShadow: selectedGender === g ? "0 0 15px rgba(0, 240, 255, 0.25)" : "none",
              }}
            >
              {g === "all" ? "All Scholars" : `${g} Scholars`}
            </button>
          ))}
        </div>

        <div style={{ fontSize: "0.88rem", color: "var(--unesco-cyan)", fontWeight: 700, fontFamily: "var(--font-mono)" }}>
          {filteredChildren.length} SCHOLARS READY
        </div>
      </div>

      {/* Grid of Scholar Holographic Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
          gap: "24px",
        }}
      >
        {filteredChildren.map((child) => (
          <div
            key={child.id}
            className="glass-card"
            style={{
              padding: "26px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              {/* Card Header: Reg ID & Badge */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>
                  {child.regId}
                </span>
                <span className="badge-luminous badge-emerald" style={{ fontSize: "0.68rem", padding: "2px 8px" }}>
                  AWAITING SPONSOR
                </span>
              </div>

              {/* Scholar Identity Avatar & Name */}
              <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "16px" }}>
                <div
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "16px",
                    background: child.gender === "Female"
                      ? "linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)"
                      : "linear-gradient(135deg, #0077D7 0%, #00F0FF 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.3rem",
                    fontWeight: 800,
                    color: "#FFF",
                    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.4)",
                  }}
                >
                  {child.name.charAt(0)}
                </div>
                <div>
                  <h3 style={{ fontSize: "1.3rem", color: "#FFF", marginBottom: "2px" }}>
                    {child.name}
                  </h3>
                  <div style={{ color: "#38BDF8", fontSize: "0.82rem", fontWeight: 600 }}>
                    Aspiration: {child.ambition}
                  </div>
                </div>
              </div>

              {/* Scholar Details Matrix */}
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  borderRadius: "var(--radius-sm)",
                  padding: "12px 14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  fontSize: "0.84rem",
                  color: "var(--text-secondary)",
                  marginBottom: "20px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Age & Grade:</span>
                  <strong style={{ color: "#FFF" }}>{child.age} yrs • {child.className}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Territory:</span>
                  <strong style={{ color: "#FFF" }}>{child.region}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Academic Trajectory:</span>
                  <strong style={{ color: "var(--emerald-beacon)" }}>{child.gpa} STEM Benchmark</strong>
                </div>
              </div>
            </div>

            {/* Action Row */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => setActiveScholarModal(child)}
                className="btn-secondary"
                style={{ flex: 1, padding: "10px", fontSize: "0.84rem" }}
              >
                Dossier
              </button>
              <button
                onClick={() => handleSponsorClick(child)}
                className="btn-primary"
                style={{ flex: 1.4, padding: "10px", fontSize: "0.84rem" }}
              >
                <Sparkles size={14} />
                Sponsor
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Holographic Scholar Dossier Modal */}
      {activeScholarModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            background: "rgba(3, 6, 17, 0.85)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
          onClick={() => setActiveScholarModal(null)}
        >
          <div
            className="glass-panel"
            style={{
              width: "100%",
              maxWidth: "520px",
              padding: "40px",
              background: "var(--bg-glass-modal)",
              position: "relative",
              border: "1px solid var(--border-cyan-glow)",
              boxShadow: "var(--shadow-glass-elevated), 0 0 40px rgba(0, 240, 255, 0.25)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveScholarModal(null)}
              style={{
                position: "absolute",
                top: 20,
                right: 20,
                background: "transparent",
                color: "var(--text-secondary)",
                padding: 4,
              }}
            >
              <X size={20} />
            </button>

            <span className="badge-luminous badge-unesco" style={{ marginBottom: "16px" }}>
              UNESCO VERIFIED SCHOLAR DOSSIER
            </span>

            <div style={{ display: "flex", alignItems: "center", gap: "18px", margin: "16px 0 24px 0" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "20px",
                  background: activeScholarModal.gender === "Female"
                    ? "linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)"
                    : "linear-gradient(135deg, #0077D7 0%, #00F0FF 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  color: "#FFF",
                }}
              >
                {activeScholarModal.name.charAt(0)}
              </div>
              <div>
                <h2 style={{ fontSize: "1.8rem", color: "#FFF" }}>{activeScholarModal.name}</h2>
                <div style={{ color: "var(--unesco-cyan)", fontWeight: 600 }}>
                  Future {activeScholarModal.ambition}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                  ID: {activeScholarModal.regId}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "30px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255, 255, 255, 0.06)", paddingBottom: "8px" }}>
                <span>Curriculum Placement:</span>
                <strong style={{ color: "#FFF" }}>{activeScholarModal.className} (Age {activeScholarModal.age})</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255, 255, 255, 0.06)", paddingBottom: "8px" }}>
                <span>Regional Micro-Pod:</span>
                <strong style={{ color: "#FFF" }}>{activeScholarModal.region}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255, 255, 255, 0.06)", paddingBottom: "8px" }}>
                <span>Academic Evaluation:</span>
                <strong style={{ color: "var(--emerald-beacon)" }}>{activeScholarModal.gpa} Highest Honors</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Monthly Funding Requirement:</span>
                <strong style={{ color: "var(--unesco-cyan)" }}>BDT 2,500 / month</strong>
              </div>
            </div>

            <button
              onClick={() => {
                setActiveScholarModal(null);
                handleSponsorClick(activeScholarModal);
              }}
              className="btn-primary"
              style={{ width: "100%", padding: "14px", fontSize: "1rem" }}
            >
              <Sparkles size={18} />
              Bind Sponsorship to {activeScholarModal.name}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
