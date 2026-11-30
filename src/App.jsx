import { useState, useMemo } from "react";
import Navbar from "./components/Navbar.jsx";
import SummaryCards from "./components/SummaryCards.jsx";
import StatusCharts from "./components/StatusCharts.jsx";
import ContractTable from "./components/ContractTable.jsx";
import { INIT_DATA } from "./data/contracts.js";
import { BM } from "./theme.js";
import { getPaid, getBalance } from "./utils.js";

export default function App() {
  const [data, setData] = useState(INIT_DATA);

  const totalAMC = useMemo(() => data.reduce((s, r) => s + +r.receivable, 0), [data]);
  const totalReceived = useMemo(() => data.reduce((s, r) => s + getPaid(r), 0), [data]);
  const totalPending = useMemo(() => data.reduce((s, r) => s + getBalance(r), 0), [data]);
  const countDone = data.filter((r) => r.status === "Done").length;
  const count50 = data.filter((r) => r.status === "50% Done").length;
  const countWait = data.filter((r) => r.status === "Waiting").length;

  const badges = [
    ["✓ Received", countDone, BM.green, "#EAF7EE", "#A3D9B1"],
    ["◑ 50% Paid", count50, BM.amber, "#FEF3E2", "#F5C97A"],
    ["○ Pending", countWait, BM.red, "#FEE8E8", "#F5A5A5"],
  ];

  return (
    <div style={{ minHeight: "100vh", background: BM.offWhite }}>
      <Navbar />
      <div style={{ padding: "24px 28px" }}>
        <div style={{ marginBottom: 22, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 800, color: BM.maroon, letterSpacing: -0.3 }}>AMC Collections Dashboard — FY 2026</h1>
            <p style={{ margin: "4px 0 0", fontSize: 12.5, color: BM.textLt }}>
              Annual Maintenance Contract · Payment Tracker · {data.length} Active Contracts
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {badges.map(([label, count, color, bg, border]) => (
              <div key={label} style={{ background: bg, border: `2px solid ${border}`, borderRadius: 22, padding: "7px 18px", fontSize: 13, color, fontWeight: 800 }}>
                {label}: {count}
              </div>
            ))}
          </div>
        </div>

        <SummaryCards
          count={data.length}
          totalAMC={totalAMC}
          totalReceived={totalReceived}
          totalPending={totalPending}
          countDone={countDone}
          count50={count50}
          countWait={countWait}
        />
        <StatusCharts data={data} totalAMC={totalAMC} />
        <ContractTable data={data} setData={setData} />
      </div>
    </div>
  );
}
