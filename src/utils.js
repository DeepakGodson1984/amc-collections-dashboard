// Amount owed that has been paid, based on the payment status.
export const getPaid = (r) =>
  r.status === "Done" ? +r.receivable : r.status === "50% Done" ? +r.receivable / 2 : 0;

// Amount still receivable.
export const getBalance = (r) =>
  r.status === "Done" ? 0 : r.status === "50% Done" ? +r.receivable / 2 : +r.receivable;

export const fmt = (n) =>
  `OMR ${Number(n).toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}`;

export const fmtShort = (n) =>
  `OMR ${Number(n).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
