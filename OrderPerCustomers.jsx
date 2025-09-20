// File: OrderPerCustomers.jsx
import React from "react";

const sampleCohorts = [
  { month: "August 2025", customers: 14, month1: 1.1, month2: 1.1 },
  { month: "September 2025", customers: 2, month1: 1.0, month2: null },
];

// Small SVG sparkline for cards and table
function Sparkline({ values = [], width = 120, height = 36 }) {
  if (!values || values.length === 0) return null;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const step = width / (values.length - 1 || 1);
  const points = values
    .map((v, i) => {
      const x = i * step;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
      <polyline
        points={points}
        fill="none"
        stroke="#9be7ff"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function OrderPerCustomers() {
  const cohorts = sampleCohorts;
  const average = { month1: 1.0, month2: 1.1 };

  // Cards data (Month 3/6/12/24) — example numbers: replace with real data
  const cards = [
    { title: "Month 3", value: 0.9, topColors: ["#00c6ff", "#0072ff", "#4a00e0", "#7b00ff"] },
    { title: "Month 6", value: 1.2, topColors: ["#43e97b", "#38f9d7", "#00c2cb", "#2bff88"] },
    { title: "Month 12", value: 1.5, topColors: ["#ffd86b", "#ffb86b", "#ff7a7a", "#ff4d6d"] },
    { title: "Charts", value: null, topColors: ["#667eea", "#764ba2", "#4facfe", "#00f2fe"] },
  ];

  // Helper to render a top stripe with 4 colors
  const TopStripe = ({ colors = [] }) => (
    <div style={{ display: "flex", height: 6, borderTopLeftRadius: 12, borderTopRightRadius: 12, overflow: "hidden" }}>
      {colors.map((c, i) => (
        <div key={i} style={{ flex: 1, background: c }} />
      ))}
    </div>
  );

  // small bar visualization for table cells
  const SmallBar = ({ value, max = 2 }) => {
    const pct = Math.max(0, Math.min(100, (value / max) * 100));
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ fontWeight: 600, minWidth: 28 }}>{value == null ? "-" : value}</div>
        <div style={{ background: "#0b1220", borderRadius: 6, width: 120, height: 10, overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg,#4facfe,#00f2fe)" }} />
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        fontFamily: "Inter, Arial, sans-serif",
        backgroundColor: "#0b1220",
        color: "#e6eef8",
        minHeight: "100vh",
        padding: 24,
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, margin: 0 }}>Customer Cohorts</h1>
          <p style={{ margin: 0, color: "#9fb3c8", fontSize: 13 }}></p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ padding: "8px 14px", borderRadius: 10, border: "none", background: "linear-gradient(90deg,#667eea,#764ba2)", color: "white", cursor: "pointer" }}>Segment Customers</button>
          <button style={{ padding: "8px 14px", borderRadius: 10, border: "none", background: "linear-gradient(90deg,#43e97b,#38f9d7)", color: "#012018", cursor: "pointer", fontWeight: 700 }}>Apply Order Segment</button>
        </div>
      </div>

      {/* Cards row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 20 }}>
        {cards.map((card, idx) => (
          <div key={card.title} style={{ borderRadius: 12, background: "linear-gradient(180deg,#071127,#0b1a2b)", boxShadow: "0 6px 18px rgba(3,10,23,0.6)", overflow: "hidden", minHeight: 110, position: "relative" }}>
            <TopStripe colors={card.topColors} />
            <div style={{ padding: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                <div>
                  <div style={{ fontSize: 12, color: "#9fb3c8", marginBottom: 6 }}>{card.title}</div>
                  {card.value != null ? (
                    <div style={{ fontSize: 20, fontWeight: 700 }}>{card.value} Orders</div>
                  ) : (
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div>
                        <Sparkline values={[0.6, 0.9, 1.1, 1.4, 1.2, 1.5]} width={160} height={44} />
                        <div style={{ fontSize: 12, color: "#9fb3c8", marginTop: 6 }}>Cohort trend (orders)</div>
                      </div>
                    </div>
                  )}
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, color: "#7fb2c8" }}>Customers</div>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{cohorts.reduce((s, c) => s + c.customers, 0)}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main content: left table, right mini chart column */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
        {/* Left: Table */}
        <div style={{ background: "#0f1720", borderRadius: 12, padding: 18, boxShadow: "0 8px 24px rgba(2,6,12,0.6)" }}>
          <h2 style={{ marginTop: 0, marginBottom: 6, fontSize: 16 }}>Orders per customer</h2>
          <p style={{ marginTop: 0, marginBottom: 12, color: "#9fb3c8", fontSize: 13 }}>Average number of orders per customer in each month after their first order.</p>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0, minWidth: 720 }}>
              <thead>
                <tr style={{ textAlign: "left", color: "#9fb3c8", fontSize: 13 }}>
                  <th style={{ padding: "12px 10px" }}>Cohort</th>
                  <th style={{ padding: "12px 10px" }}>Customers</th>
                  <th style={{ padding: "12px 10px" }}>Month 1</th>
                  <th style={{ padding: "12px 10px" }}>Month 2</th>
                </tr>
              </thead>
              <tbody>
                {cohorts.map((c, i) => (
                  <tr key={c.month} style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)" }}>
                    <td style={{ padding: "12px 10px", verticalAlign: "middle", fontWeight: 600 }}>{c.month}</td>
                    <td style={{ padding: "12px 10px", verticalAlign: "middle" }}>{c.customers}</td>
                    <td style={{ padding: "12px 10px", verticalAlign: "middle" }}>
                      <SmallBar value={c.month1} max={2} />
                    </td>
                    <td style={{ padding: "12px 10px", verticalAlign: "middle" }}>
                      {c.month2 ? <SmallBar value={c.month2} max={2} /> : <div style={{ color: "#6b7f8f" }}>—</div>}
                    </td>
                  </tr>
                ))}

                {/* Average row */}
                <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: 8 }}>
                  <td style={{ padding: "12px 10px", fontWeight: 800 }}>Average</td>
                  <td style={{ padding: "12px 10px" }} />
                  <td style={{ padding: "12px 10px" }}>
                    <SmallBar value={average.month1} max={2} />
                  </td>
                  <td style={{ padding: "12px 10px" }}>
                    <SmallBar value={average.month2} max={2} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Column style charts */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "linear-gradient(180deg,#071127,#081526)", borderRadius: 12, padding: 14, boxShadow: "0 6px 18px rgba(2,6,12,0.5)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontSize: 13, color: "#9fb3c8" }}>Orders trend</div>
              <div style={{ fontSize: 12, color: "#7fb2c8" }}>Last 6 months</div>
            </div>
            <Sparkline values={[0.7, 0.9, 1.0, 1.2, 1.1, 1.4]} width={280} height={80} />
          </div>

          <div style={{ background: "linear-gradient(180deg,#071127,#081526)", borderRadius: 12, padding: 14, boxShadow: "0 6px 18px rgba(2,6,12,0.5)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontSize: 13, color: "#9fb3c8" }}>Customer distribution</div>
              <div style={{ fontSize: 12, color: "#7fb2c8" }}>By cohort</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 60 }}>
              {/* mini column chart */}
              {[8, 14, 6, 10].map((v, i) => (
                <div key={i} style={{ flex: 1, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
                  <div style={{ width: "70%", height: `${Math.max(6, v * 4)}%`, background: "linear-gradient(180deg,#4facfe,#00f2fe)", borderRadius: 6 }} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, color: "#7fb2c8", fontSize: 12 }}>
              <div>Aug</div>
              <div>Sep</div>
              <div>Oct</div>
              <div>Nov</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}