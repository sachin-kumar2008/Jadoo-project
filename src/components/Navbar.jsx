import { useState } from "react";

const navLinks = ["Destinations", "Hotels", "Flights", "Bookings"];

export default function JadooNavbar() {
  const [active, setActive] = useState("Flights");

  return (
    <nav
      style={{
        background: "#FFF8F0",
        padding: "0 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "68px",
        borderBottom: "1px solid #F0E6D8",
        position: "sticky",
        top: 0,
        zIndex: 100,
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "2px", cursor: "pointer" }}>
        <span style={{ fontSize: "26px", fontWeight: "800", color: "#1A1A2E", letterSpacing: "-1px", fontFamily: "'Georgia', serif" }}>
          Jadoo
        </span>
        <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F1A33A", display: "inline-block", marginBottom: "12px", marginLeft: "1px" }} />
        <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#E05C5C", display: "inline-block", marginBottom: "12px", marginLeft: "1px" }} />
      </div>

      {/* Nav Links */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {navLinks.map((link) => (
          <button
            key={link}
            onClick={() => setActive(link)}
            style={{
              background: "none",
              border: "none",
              padding: "8px 18px",
              fontSize: "14.5px",
              fontWeight: active === link ? "600" : "400",
              color: active === link ? "#1A1A2E" : "#6B6B6B",
              cursor: "pointer",
              borderRadius: "8px",
              position: "relative",
            }}
          >
            {link}
            {active === link && (
              <span style={{ position: "absolute", bottom: "4px", left: "50%", transform: "translateX(-50%)", width: "20px", height: "3px", background: "#F1A33A", borderRadius: "2px", display: "block" }} />
            )}
          </button>
        ))}
      </div>

      {/* Right Side */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <button style={{ background: "none", border: "none", fontSize: "14.5px", color: "#6B6B6B", cursor: "pointer", padding: "8px 12px" }}>
          Login
        </button>

        <button
          style={{ background: "none", border: "1.5px solid #1A1A2E", borderRadius: "8px", padding: "8px 22px", fontSize: "14.5px", fontWeight: "600", color: "#1A1A2E", cursor: "pointer" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "#1A1A2E"; e.currentTarget.style.color = "#FFF8F0"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "#1A1A2E"; }}
        >
          Sign up
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "14px", color: "#6B6B6B", cursor: "pointer" }}>
          EN
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </nav>
  );
}