import { BM } from "../theme.js";

// Branding shown in the top bar. Change these to rebrand the dashboard.
const COMPANY_NAME = "Acme IT Solutions";
const COMPANY_SHORT = "AITS";
const AUTHOR = "S. Deepak Godson";

export default function Navbar() {
  return (
    <>
      <div
        style={{
          background: `linear-gradient(135deg,${BM.maroonDk} 0%,${BM.maroon} 60%,${BM.maroon2} 100%)`,
          padding: "0 30px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 3px 16px rgba(90,15,15,0.45)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: `linear-gradient(135deg,${BM.gold},${BM.goldLt})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 3px 10px rgba(0,0,0,0.3)",
            }}
          >
            <span style={{ color: BM.maroonDk, fontWeight: 900, fontSize: 13, letterSpacing: -1 }}>{COMPANY_SHORT}</span>
          </div>
          <div>
            <div style={{ color: BM.white, fontSize: 15, fontWeight: 700, letterSpacing: 0.3 }}>{COMPANY_NAME}</div>
            <div style={{ color: BM.goldLt, fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", marginTop: 1 }}>
              AMC Collection Management
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 9.5, letterSpacing: 1.2, textTransform: "uppercase" }}>
              Report Date
            </div>
            <div style={{ color: BM.white, fontSize: 12, fontWeight: 600 }}>
              {new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}
            </div>
          </div>
          <div style={{ width: 1, height: 32, background: "rgba(255,255,255,0.15)" }} />
          <div style={{ textAlign: "right" }}>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, textTransform: "uppercase", letterSpacing: 1 }}>
              Created by
            </div>
            <div style={{ color: "#FFFFFF", fontSize: 12, fontWeight: 800, letterSpacing: 0.3 }}>{AUTHOR}</div>
          </div>
        </div>
      </div>
      <div style={{ height: 4, background: `linear-gradient(90deg,${BM.gold},${BM.goldLt},${BM.gold})` }} />
    </>
  );
}
