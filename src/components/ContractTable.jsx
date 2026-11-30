import { useState, useMemo } from "react";
import { BM, STATUS_OPTS, STATUS_META } from "../theme.js";
import { getPaid, getBalance, fmt } from "../utils.js";

const EMPTY_ROW = { customer: "", product: "", from: "", to: "", receivable: "", status: "Waiting" };

const inputStyle = {
  border: `1px solid ${BM.greyMid}`,
  borderRadius: 7,
  padding: "8px 10px",
  fontSize: 12,
  color: BM.textDk,
  width: "100%",
  outline: "none",
  background: BM.white,
  fontFamily: "inherit",
};

const inputStyleSm = { ...inputStyle, borderRadius: 6, padding: "6px 8px", fontSize: 11.5 };

const tdStyle = { padding: "10px 12px", verticalAlign: "middle", borderBottom: `1px solid ${BM.greyMid}` };

const labelStyle = { fontSize: 10, color: BM.textLt, marginBottom: 3, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 };

export default function ContractTable({ data, setData }) {
  const [editId, setEditId] = useState(null);
  const [editRow, setEditRow] = useState({});
  const [showAdd, setShowAdd] = useState(false);
  const [newRow, setNewRow] = useState(EMPTY_ROW);
  const [search, setSearch] = useState("");
  const [filterSt, setFilterSt] = useState("All");
  const [hovRow, setHovRow] = useState(null);

  const filtered = useMemo(
    () =>
      data.filter((r) => {
        const q = search.toLowerCase();
        const matchSearch = r.customer.toLowerCase().includes(q) || r.product.toLowerCase().includes(q);
        const matchStatus = filterSt === "All" || r.status === filterSt;
        return matchSearch && matchStatus;
      }),
    [data, search, filterSt]
  );

  const startEdit = (row) => {
    setEditId(row.id);
    setEditRow({ ...row });
  };

  const saveEdit = () => {
    setData((d) => d.map((r) => (r.id === editId ? { ...editRow, receivable: +editRow.receivable } : r)));
    setEditId(null);
  };

  const deleteRow = (id) => {
    if (window.confirm("Delete this record?")) setData((d) => d.filter((r) => r.id !== id));
  };

  const addRow = () => {
    if (!newRow.customer || !newRow.receivable) return;
    setData((d) => [...d, { ...newRow, id: Date.now(), receivable: +newRow.receivable }]);
    setNewRow(EMPTY_ROW);
    setShowAdd(false);
  };

  return (
    <div style={{ background: BM.white, borderRadius: 14, boxShadow: "0 2px 16px rgba(90,15,15,0.09)", overflow: "hidden" }}>
      {/* Header / toolbar */}
      <div
        style={{
          background: `linear-gradient(135deg,${BM.maroonDk},${BM.maroon})`,
          padding: "18px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: BM.white, letterSpacing: 0.2 }}>AMC Customer Register</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginTop: 2 }}>Click Edit to update payment status when received</div>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input
            placeholder="🔍  Search customer / product…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 22,
              padding: "7px 16px",
              fontSize: 12.5,
              color: BM.white,
              background: "rgba(255,255,255,0.12)",
              outline: "none",
              width: 220,
              fontFamily: "inherit",
            }}
          />
          <select
            value={filterSt}
            onChange={(e) => setFilterSt(e.target.value)}
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: BM.white,
              borderRadius: 22,
              padding: "7px 14px",
              cursor: "pointer",
              fontSize: 12.5,
              outline: "none",
              fontFamily: "inherit",
            }}
          >
            <option value="All">All Status</option>
            {STATUS_OPTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button
            onClick={() => setShowAdd(true)}
            style={{
              background: `linear-gradient(135deg,${BM.gold},${BM.goldLt})`,
              color: BM.maroonDk,
              border: "none",
              borderRadius: 22,
              padding: "7px 20px",
              fontSize: 12.5,
              cursor: "pointer",
              fontWeight: 800,
              boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
            }}
          >
            ＋ Add Customer
          </button>
        </div>
      </div>

      {/* Add form */}
      {showAdd && (
        <div style={{ background: BM.goldPale, borderBottom: `2px solid ${BM.greyMid}`, padding: "14px 20px" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: BM.maroon, marginBottom: 10, letterSpacing: 0.5 }}>➕ New Customer Entry</div>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1fr 0.8fr 0.8fr auto", gap: 10, alignItems: "end" }}>
            <div>
              <div style={labelStyle}>Customer *</div>
              <input placeholder="Customer Name" value={newRow.customer} onChange={(e) => setNewRow({ ...newRow, customer: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <div style={labelStyle}>Product *</div>
              <input placeholder="Product" value={newRow.product} onChange={(e) => setNewRow({ ...newRow, product: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <div style={labelStyle}>From</div>
              <input placeholder="e.g. 1st Jan 2026" value={newRow.from} onChange={(e) => setNewRow({ ...newRow, from: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <div style={labelStyle}>To</div>
              <input placeholder="e.g. 31st Dec 2026" value={newRow.to} onChange={(e) => setNewRow({ ...newRow, to: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <div style={labelStyle}>Amount (OMR) *</div>
              <input type="number" placeholder="0.000" value={newRow.receivable} onChange={(e) => setNewRow({ ...newRow, receivable: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <div style={labelStyle}>Status</div>
              <select value={newRow.status} onChange={(e) => setNewRow({ ...newRow, status: e.target.value })} style={{ ...inputStyle, cursor: "pointer" }}>
                {STATUS_OPTS.map((s) => (
                  <option key={s} style={{ color: BM.textDk, background: BM.white }}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={addRow}
                style={{ background: `linear-gradient(135deg,${BM.maroon},${BM.maroon2})`, color: BM.white, border: "none", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 12, fontWeight: 700 }}
              >
                ✔ Save
              </button>
              <button
                onClick={() => setShowAdd(false)}
                style={{ background: "#FEE8E8", color: BM.red, border: "1px solid #F5A5A5", borderRadius: 8, padding: "8px 12px", cursor: "pointer", fontSize: 12 }}
              >
                ✘
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
          <thead>
            <tr style={{ background: BM.grey, borderBottom: `2px solid ${BM.greyMid}` }}>
              {["#", "Customer Name", "Product", "From", "To", "Total Receivable", "Paid", "Balance", "Status", "Actions"].map((h) => (
                <th key={h} style={{ padding: "11px 12px", textAlign: "left", fontWeight: 700, fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", color: BM.textMid, whiteSpace: "nowrap" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => {
              const paid = getPaid(row);
              const bal = getBalance(row);
              const meta = STATUS_META[row.status];
              const isEditing = editId === row.id;
              return (
                <tr
                  key={row.id}
                  onMouseEnter={() => setHovRow(row.id)}
                  onMouseLeave={() => setHovRow(null)}
                  style={{ background: hovRow === row.id ? BM.goldPale : i % 2 === 0 ? BM.white : BM.offWhite, transition: "background 0.15s" }}
                >
                  <td style={{ ...tdStyle, color: BM.textLt, fontSize: 11, fontWeight: 600 }}>{i + 1}</td>
                  {isEditing ? (
                    <>
                      <td style={{ padding: "6px 8px" }}>
                        <input value={editRow.customer} onChange={(e) => setEditRow({ ...editRow, customer: e.target.value })} style={inputStyleSm} />
                      </td>
                      <td style={{ padding: "6px 8px" }}>
                        <input value={editRow.product} onChange={(e) => setEditRow({ ...editRow, product: e.target.value })} style={inputStyleSm} />
                      </td>
                      <td style={{ padding: "6px 8px" }}>
                        <input value={editRow.from} onChange={(e) => setEditRow({ ...editRow, from: e.target.value })} style={inputStyleSm} placeholder="From" />
                      </td>
                      <td style={{ padding: "6px 8px" }}>
                        <input value={editRow.to} onChange={(e) => setEditRow({ ...editRow, to: e.target.value })} style={inputStyleSm} placeholder="To" />
                      </td>
                      <td style={{ padding: "6px 8px" }}>
                        <input type="number" value={editRow.receivable} onChange={(e) => setEditRow({ ...editRow, receivable: e.target.value })} style={inputStyleSm} />
                      </td>
                      <td style={{ ...tdStyle, color: BM.green, fontWeight: 700 }}>{fmt(getPaid(editRow))}</td>
                      <td style={{ ...tdStyle, color: BM.red, fontWeight: 700 }}>{fmt(getBalance(editRow))}</td>
                      <td style={{ padding: "6px 8px" }}>
                        <select
                          value={editRow.status}
                          onChange={(e) => setEditRow({ ...editRow, status: e.target.value })}
                          style={{ ...inputStyleSm, color: STATUS_META[editRow.status].color, fontWeight: 700 }}
                        >
                          {STATUS_OPTS.map((s) => (
                            <option key={s} style={{ color: BM.textDk, background: BM.white }}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td style={{ padding: "6px 8px", whiteSpace: "nowrap" }}>
                        <button
                          onClick={saveEdit}
                          style={{ background: `linear-gradient(135deg,${BM.maroon},${BM.maroon2})`, color: BM.white, border: "none", borderRadius: 8, padding: "7px 16px", cursor: "pointer", fontSize: 11, fontWeight: 700 }}
                        >
                          ✔ Save
                        </button>
                        <button
                          onClick={() => setEditId(null)}
                          style={{ marginLeft: 6, background: "#FEE8E8", color: BM.red, border: "1px solid #F5A5A5", borderRadius: 8, padding: "7px 10px", cursor: "pointer", fontSize: 11 }}
                        >
                          ✘
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td style={{ ...tdStyle, fontWeight: 700, color: BM.maroon, maxWidth: 170, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }} title={row.customer}>
                        {row.customer}
                      </td>
                      <td style={{ ...tdStyle, color: BM.textMid, maxWidth: 140, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }} title={row.product}>
                        {row.product}
                      </td>
                      <td style={{ ...tdStyle, whiteSpace: "nowrap" }}>
                        <span style={{ background: "#EAF7EE", color: BM.green, borderRadius: 6, padding: "3px 9px", fontSize: 11, fontWeight: 600, border: "1px solid #A3D9B1" }}>{row.from}</span>
                      </td>
                      <td style={{ ...tdStyle, whiteSpace: "nowrap" }}>
                        <span style={{ background: "#FEE8E8", color: BM.red, borderRadius: 6, padding: "3px 9px", fontSize: 11, fontWeight: 600, border: "1px solid #F5A5A5" }}>{row.to}</span>
                      </td>
                      <td style={{ ...tdStyle, fontWeight: 700, color: BM.textDk }}>{fmt(row.receivable)}</td>
                      <td style={{ ...tdStyle, fontWeight: 700, color: BM.green }}>{fmt(paid)}</td>
                      <td style={{ ...tdStyle, fontWeight: 700, color: row.status === "50% Done" ? BM.amber : bal > 0 ? BM.red : BM.green }}>
                        {fmt(bal)}
                        {row.status === "50% Done" && (
                          <span style={{ fontSize: 9.5, fontWeight: 700, marginLeft: 5, background: "#FEF3E2", color: BM.amber, borderRadius: 6, padding: "2px 7px", border: "1px solid #F5C97A", whiteSpace: "nowrap" }}>
                            50% due
                          </span>
                        )}
                      </td>
                      <td style={tdStyle}>
                        <span style={{ background: meta.bg, color: meta.color, border: `1px solid ${meta.border}`, borderRadius: 18, padding: "4px 12px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
                          {meta.icon} {meta.label}
                        </span>
                      </td>
                      <td style={tdStyle}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button
                            onClick={() => startEdit(row)}
                            style={{ background: "rgba(123,24,24,0.08)", color: BM.maroon, border: "1px solid rgba(123,24,24,0.2)", borderRadius: 7, padding: "5px 12px", cursor: "pointer", fontSize: 11, fontWeight: 700 }}
                          >
                            ✏ Edit
                          </button>
                          <button
                            onClick={() => deleteRow(row.id)}
                            style={{ background: "#FEE8E8", color: BM.red, border: "1px solid #F5A5A5", borderRadius: 7, padding: "5px 9px", cursor: "pointer", fontSize: 11 }}
                          >
                            🗑
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={10} style={{ textAlign: "center", padding: 40, color: BM.textLt, fontSize: 13 }}>
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr style={{ background: `linear-gradient(135deg,${BM.maroonDk},${BM.maroon})`, borderTop: `3px solid ${BM.gold}` }}>
              <td colSpan={5} style={{ padding: 12, color: BM.goldLt, fontWeight: 800, fontSize: 12 }}>
                TOTAL — {filtered.length} entries
              </td>
              <td style={{ padding: 12, color: BM.white, fontWeight: 800 }}>{fmt(filtered.reduce((s, r) => s + +r.receivable, 0))}</td>
              <td style={{ padding: 12, color: "#86EFAC", fontWeight: 800 }}>{fmt(filtered.reduce((s, r) => s + getPaid(r), 0))}</td>
              <td style={{ padding: 12, color: "#FCA5A5", fontWeight: 800 }}>{fmt(filtered.reduce((s, r) => s + getBalance(r), 0))}</td>
              <td colSpan={2} style={{ padding: 12, color: "rgba(255,255,255,0.45)", fontSize: 11 }}>
                ✓ {filtered.filter((r) => r.status === "Done").length} Received &nbsp;·&nbsp; ◑ {filtered.filter((r) => r.status === "50% Done").length} Partial &nbsp;·&nbsp; ○{" "}
                {filtered.filter((r) => r.status === "Waiting").length} Pending
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div style={{ padding: "14px 24px", background: BM.grey, borderTop: `1px solid ${BM.greyMid}`, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <div style={{ color: BM.textLt, fontSize: 11 }}>
          <b style={{ color: BM.textMid }}>Done</b> = Fully Received &nbsp;·&nbsp; <b style={{ color: BM.textMid }}>50% Done</b> = Half Paid &nbsp;·&nbsp; <b style={{ color: BM.textMid }}>Waiting</b> = Not Yet Received
        </div>
        <div style={{ color: BM.maroon, fontSize: 11, fontWeight: 700 }}>Acme IT Solutions · AMC 2026 · Sample Data</div>
      </div>
    </div>
  );
}
