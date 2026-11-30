import { useMemo } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { BM, PIE_COLORS, BAR_COLORS, BAR_ORDER } from "../theme.js";
import { fmt, fmtShort } from "../utils.js";

function BarTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const vm = {};
  payload.forEach((p) => {
    vm[p.dataKey] = p.value;
  });
  return (
    <div
      style={{
        background: "rgba(5,15,8,0.97)",
        border: "1px solid rgba(255,255,255,0.18)",
        borderRadius: 12,
        padding: "13px 18px",
        minWidth: 240,
        boxShadow: "0 8px 30px rgba(0,0,0,0.65)",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          color: "#a7f3d0",
          fontWeight: 800,
          fontSize: 13,
          marginBottom: 10,
          paddingBottom: 8,
          borderBottom: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        {label}
      </div>
      {BAR_ORDER.map((k) => (
        <div
          key={k}
          style={{ display: "flex", justifyContent: "space-between", gap: 20, color: BAR_COLORS[k], fontSize: 12.5, fontWeight: 600, marginBottom: 5 }}
        >
          <span>{k}</span>
          <span>{fmt(vm[k] ?? 0)}</span>
        </div>
      ))}
    </div>
  );
}

function PieTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{ background: BM.white, border: `1px solid ${BM.greyMid}`, borderRadius: 10, padding: "12px 16px", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}>
      <div style={{ color: BM.maroon, fontWeight: 700, fontSize: 12, marginBottom: 4 }}>{payload[0].name}</div>
      <div style={{ color: BM.textDk, fontSize: 13, fontWeight: 700 }}>{fmt(payload[0].value)}</div>
    </div>
  );
}

const boxStyle = {
  background: BM.white,
  borderRadius: 14,
  padding: "22px 24px",
  boxShadow: "0 2px 16px rgba(90,15,15,0.09)",
};

const headStyle = { borderBottom: `2px solid ${BM.greyMid}`, paddingBottom: 12, marginBottom: 16 };

export default function StatusCharts({ data, totalAMC }) {
  const pieData = [
    { name: "Received", value: data.filter((r) => r.status === "Done").reduce((s, r) => s + +r.receivable, 0) },
    { name: "50% Paid", value: data.filter((r) => r.status === "50% Done").reduce((s, r) => s + +r.receivable / 2, 0) },
    { name: "Pending", value: data.filter((r) => r.status === "Waiting").reduce((s, r) => s + +r.receivable, 0) },
  ];

  const barData = useMemo(() => {
    const map = {};
    data.forEach((r) => {
      const k = r.product.length > 13 ? r.product.slice(0, 13) + "…" : r.product;
      if (!map[k]) map[k] = { product: k, Received: 0, "50% Paid": 0, Pending: 0 };
      if (r.status === "Done") map[k].Received += +r.receivable;
      if (r.status === "50% Done") map[k]["50% Paid"] += +r.receivable / 2;
      if (r.status === "Waiting") map[k].Pending += +r.receivable;
    });
    return Object.values(map);
  }, [data]);

  const bg2 = ["#EAF7EE", "#FEF3E2", "#FEE8E8"];
  const brd = ["#A3D9B1", "#F5C97A", "#F5A5A5"];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "5fr 7fr", gap: 18, marginBottom: 22 }}>
      <div style={boxStyle}>
        <div style={headStyle}>
          <div style={{ fontSize: 13.5, fontWeight: 800, color: BM.maroon }}>Payment Status Split</div>
          <div style={{ color: BM.textLt, fontSize: 11, marginTop: 2 }}>Distribution by amount (OMR)</div>
        </div>
        <ResponsiveContainer width="100%" height={185}>
          <PieChart>
            <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={78} dataKey="value" paddingAngle={4} stroke={BM.white} strokeWidth={2}>
              {pieData.map((_, i) => (
                <Cell key={i} fill={PIE_COLORS[i]} />
              ))}
            </Pie>
            <Tooltip content={<PieTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
          {pieData.map((e, i) => {
            const pct = totalAMC ? ((e.value / totalAMC) * 100).toFixed(1) : 0;
            return (
              <div
                key={e.name}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: bg2[i], borderRadius: 9, padding: "8px 14px", border: `1px solid ${brd[i]}` }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <div style={{ width: 9, height: 9, borderRadius: "50%", background: PIE_COLORS[i] }} />
                  <span style={{ color: BM.textDk, fontSize: 12, fontWeight: 600 }}>{e.name}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: PIE_COLORS[i], fontSize: 12, fontWeight: 800 }}>{fmtShort(e.value)}</span>
                  <span style={{ color: BM.textLt, fontSize: 10, background: BM.white, borderRadius: 10, padding: "1px 7px", border: `1px solid ${BM.greyMid}` }}>
                    {pct}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={boxStyle}>
        <div style={headStyle}>
          <div style={{ fontSize: 13.5, fontWeight: 800, color: BM.maroon }}>Product-wise Collection</div>
          <div style={{ color: BM.textLt, fontSize: 11, marginTop: 2 }}>
            Hover over any product to see Received · 50% Paid · Pending amounts
          </div>
        </div>
        <ResponsiveContainer width="100%" height={265}>
          <BarChart data={barData} margin={{ top: 5, right: 10, left: 5, bottom: 65 }} barGap={2} barCategoryGap="25%">
            <XAxis dataKey="product" tick={{ fontSize: 9, fill: BM.textLt }} angle={-38} textAnchor="end" interval={0} axisLine={{ stroke: BM.greyMid }} tickLine={false} />
            <YAxis tick={{ fontSize: 9, fill: BM.textLt }} axisLine={false} tickLine={false} />
            <Tooltip content={<BarTooltip />} cursor={{ fill: "rgba(123,24,24,0.06)" }} />
            <Legend verticalAlign="top" wrapperStyle={{ fontSize: 11, color: BM.textMid, paddingBottom: 4 }} />
            <Bar dataKey="Received" fill={BAR_COLORS["Received"]} radius={[4, 4, 0, 0]} />
            <Bar dataKey="50% Paid" fill={BAR_COLORS["50% Paid"]} radius={[4, 4, 0, 0]} />
            <Bar dataKey="Pending" fill={BAR_COLORS["Pending"]} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
