import { BM } from "../theme.js";
import { fmt } from "../utils.js";

export default function SummaryCards({ count, totalAMC, totalReceived, totalPending, countDone, count50, countWait }) {
  const collPct = totalAMC ? (totalReceived / totalAMC) * 100 : 0;
  const balPct = totalAMC ? (totalPending / totalAMC) * 100 : 0;

  const cards = [
    {
      label: "Total AMC Value",
      val: totalAMC,
      icon: "📋",
      col: BM.maroon,
      pct: 100,
      sub: `${count} Contracts`,
      bdr: BM.maroon,
      gradTop: BM.goldPale,
      gradBar: `linear-gradient(90deg,${BM.maroon},${BM.gold})`,
      badgeBg: BM.goldPale,
      badgeBdr: BM.gold,
      iconBg: `linear-gradient(135deg,${BM.maroon},${BM.maroon2})`,
    },
    {
      label: "Total Collected",
      val: totalReceived,
      icon: "💳",
      col: BM.green,
      pct: collPct,
      sub: `${countDone} Full · ${count50} Partial`,
      bdr: BM.green,
      gradTop: "#EAF7EE",
      gradBar: "linear-gradient(90deg,#1A7A3A,#4ADE80)",
      badgeBg: "#EAF7EE",
      badgeBdr: "#A3D9B1",
      iconBg: "linear-gradient(135deg,#1A7A3A,#2EA84E)",
    },
    {
      label: "Balance Receivable",
      val: totalPending,
      icon: "⏱",
      col: BM.red,
      pct: balPct,
      sub: `${countWait} Waiting · ${count50} Partial`,
      bdr: BM.red,
      gradTop: "#FEE8E8",
      gradBar: "linear-gradient(90deg,#B91C1C,#F87171)",
      badgeBg: "#FEE8E8",
      badgeBdr: "#F5A5A5",
      iconBg: "linear-gradient(135deg,#B91C1C,#DC2626)",
    },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, marginBottom: 22 }}>
      {cards.map((c) => (
        <div
          key={c.label}
          style={{
            background: BM.white,
            borderRadius: 14,
            padding: "22px 24px",
            boxShadow: "0 2px 16px rgba(90,15,15,0.09)",
            borderTop: `4px solid ${c.bdr}`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 90,
              height: 90,
              background: `radial-gradient(circle at top right,${c.gradTop},transparent)`,
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                background: c.iconBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
              }}
            >
              {c.icon}
            </div>
            <span
              style={{
                background: c.badgeBg,
                color: c.col,
                borderRadius: 18,
                padding: "3px 12px",
                fontSize: 11.5,
                fontWeight: 700,
                border: `1px solid ${c.badgeBdr}`,
              }}
            >
              {Math.round(c.pct)}%
            </span>
          </div>
          <div style={{ color: BM.textLt, fontSize: 11, textTransform: "uppercase", letterSpacing: 1, fontWeight: 600 }}>
            {c.label}
          </div>
          <div style={{ color: c.col, fontSize: 19, fontWeight: 900, marginTop: 4, letterSpacing: -0.3 }}>{fmt(c.val)}</div>
          <div style={{ color: BM.textLt, fontSize: 11, marginTop: 4 }}>{c.sub}</div>
          <div style={{ background: BM.greyMid, borderRadius: 6, height: 5, marginTop: 14, overflow: "hidden" }}>
            <div
              style={{
                background: c.gradBar,
                height: 5,
                width: `${Math.min(c.pct, 100)}%`,
                borderRadius: 6,
                transition: "width 0.8s ease",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
