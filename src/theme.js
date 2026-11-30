// Brand palette and status metadata shared across components.

export const BM = {
  maroon: "#7B1818",
  maroon2: "#9B1C1C",
  maroonDk: "#5A0F0F",
  gold: "#C9943A",
  goldLt: "#E8B96A",
  goldPale: "#FDF4E3",
  white: "#FFFFFF",
  offWhite: "#FAF8F6",
  grey: "#F4F1EE",
  greyMid: "#E8E2DC",
  textDk: "#1A0A0A",
  textMid: "#5C3D3D",
  textLt: "#9B7B7B",
  green: "#1A7A3A",
  amber: "#B86A00",
  red: "#B91C1C",
};

export const STATUS_OPTS = ["Done", "50% Done", "Waiting"];

export const STATUS_META = {
  Done: { label: "Received", color: BM.green, bg: "#EAF7EE", border: "#A3D9B1", icon: "✓" },
  "50% Done": { label: "50% Paid", color: BM.amber, bg: "#FEF3E2", border: "#F5C97A", icon: "◑" },
  Waiting: { label: "Pending", color: BM.red, bg: "#FEE8E8", border: "#F5A5A5", icon: "○" },
};

export const PIE_COLORS = [BM.green, BM.amber, BM.red];
export const BAR_COLORS = { Received: "#22c55e", "50% Paid": "#f59e0b", Pending: "#ef4444" };
export const BAR_ORDER = ["Received", "50% Paid", "Pending"];
