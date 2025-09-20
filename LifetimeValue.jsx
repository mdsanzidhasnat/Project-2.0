// File: LifetimeValue.jsx
import React, { useState, useMemo, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function LifetimeValue() {
  const [showCompare, setShowCompare] = useState(false);
  const [rangeAFrom, setRangeAFrom] = useState("2025-08-01");
  const [rangeATo, setRangeATo] = useState("2025-08-31");
  const [rangeBFrom, setRangeBFrom] = useState("2025-09-01");
  const [rangeBTo, setRangeBTo] = useState("2025-09-30");
  const [view, setView] = useState("month");
  const [filterBy, setFilterBy] = useState("yearJoined");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cardBorderColors = useMemo(() => ["#FF6B6B", "#FFD166", "#6BE08A", "#6BA6FF"], []);

  const sampleData = useMemo(
    () => ({
      month: {
        labels: ["Month 1", "Month 2"],
        cohorts: [
          { cohort: "August 2025", customers: 14, values: [122.5, 122.5] },
          { cohort: "September 2025", customers: 2, values: [13.1, null] },
        ],
      },
      week: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
        cohorts: [
          { cohort: "August 2025", customers: 14, values: [40.0, 30.5, 25.0, 28.2] },
          { cohort: "September 2025", customers: 2, values: [5.0, 3.1, null, null] },
        ],
      },
      year: {
        labels: ["Year 1", "Year 2", "Year 3"],
        cohorts: [
          { cohort: "August 2025", customers: 14, values: [300.0, 220.0, 150.0] },
          { cohort: "September 2025", customers: 2, values: [50.0, null, null] },
        ],
      },
    }),
    []
  );

  const currentData = sampleData[view];

  const chartData = useMemo(
    () => ({
      labels: currentData.labels,
      datasets: currentData.cohorts.map((c, idx) => ({
        label: `${c.cohort} (${c.customers})`,
        data: c.values.map((v) => (v === null ? null : Number(v))),
        fill: false,
        tension: 0.2,
        borderColor: cardBorderColors[idx % cardBorderColors.length],
        pointRadius: isMobile ? 2 : 4,
        pointHoverRadius: isMobile ? 4 : 6,
      })),
    }),
    [currentData, cardBorderColors, isMobile]
  );

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "top",
          labels: {
            boxWidth: isMobile ? 12 : 16,
            font: { size: isMobile ? 10 : 12 },
            padding: isMobile ? 8 : 12,
          },
        },
        title: { display: false },
        tooltip: {
          callbacks: {
            label: function (ctx) {
              const v = ctx.raw;
              if (v === null || typeof v === "undefined") return "-";
              return `£${Number(v).toFixed(2)}`;
            },
          },
        },
      },
      layout: {
        padding: { top: isMobile ? 6 : 12, bottom: isMobile ? 6 : 12 },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function (value) {
              return `£${value}`;
            },
            font: { size: isMobile ? 10 : 12 },
            maxTicksLimit: isMobile ? 5 : 10,
          },
          grid: { color: "rgba(255,255,255,0.04)" },
        },
        x: {
          ticks: { font: { size: isMobile ? 10 : 12 } },
          grid: { display: false },
        },
      },
      elements: { line: { borderWidth: isMobile ? 2 : 3 } },
    }),
    [isMobile]
  );

  const averages = useMemo(() => {
    const cols = currentData.labels.length;
    const sums = Array(cols).fill(0);
    const counts = Array(cols).fill(0);

    currentData.cohorts.forEach((c) => {
      c.values.forEach((v, i) => {
        if (v !== null && typeof v !== "undefined") {
          sums[i] += v;
          counts[i] += 1;
        }
      });
    });

    return sums.map((s, i) => (counts[i] > 0 ? s / counts[i] : null));
  }, [currentData]);

  const formatValue = (v) => (v === null || typeof v === "undefined" ? "-" : `£${Number(v).toFixed(1)}`);

  const statLabels = ["MONTH 3 AVERAGE", "MONTH 6 AVERAGE", "MONTH 12 AVERAGE", "MONTH 24 AVERAGE"];

  return (
    <div
      style={{
        fontFamily: "Inter, Arial, sans-serif",
        backgroundColor: "#0d0f1a",
        color: "#fff",
        padding: isMobile ? "10px" : "28px",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      {/* Responsive CSS */}
      <style>{`
        /* Make the main container truly full-width so there are no side gutters */
        .lv-container { width: 100%; max-width: none; margin: 0; padding: 0 24px; box-sizing: border-box; }

        /* Sticky header so the title (left) and compare area (right) stay visible */
        .lv-header {
          display:flex; gap:16px; justify-content:space-between; align-items:flex-start; flex-wrap:wrap;
          position: sticky;
          top: 0;
          z-index: 60;
          background: linear-gradient(180deg, rgba(13,15,26,0.98), rgba(13,15,26,0.96));
          padding-top: 14px;
          padding-bottom: 10px;
          margin: 0 -24px 12px; /* extend background to the edges of the viewport */
          border-bottom: 1px solid rgba(255,255,255,0.03);
          backdrop-filter: blur(6px);
        }

        .lv-left { display:flex; flex-direction:column; gap:12px; }
        .lv-title { font-size: 22px; font-weight:700; margin:0; color:#fff; }
        .lv-sub { color:#cbd5e1; margin:0; font-size:14px; max-width:760px; }
        .lv-cta { display:flex; gap:8px; flex-wrap:wrap; }
        .lv-btn { background-color:#2d3fe0; color:white; padding:6px 12px; border:none; border-radius:6px; cursor:pointer; font-size:14px; }
        .lv-ghost { background-color:#1a1f2f; color:#fff; padding:8px 12px; border-radius:6px; border:none; cursor:pointer; }
        .lv-grid { display:grid; grid-template-columns: 1fr 1fr; gap:20px; margin-top:20px; align-items:start; }
        .lv-card { background:#141726; border-radius:10px; padding:16px; box-shadow: 0 6px 18px rgba(2,6,23,0.6); }
        .lv-stats-grid { display:grid; grid-template-columns: repeat(2,1fr); gap:12px; margin-top:8px; }
        .lv-stat { background:#1a1f2f; padding:12px;border-radius:8px; text-align:center; border-top:4px solid transparent; }
        .lv-stat .label { color:#9aa3b8; font-size:12px; margin-bottom:6px; }
        .lv-stat .value { font-weight:700; font-size:16px; }
        .lv-controls { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
        .lv-chart-wrap { width:100%; height:400px; }
        .lv-actions { display:flex; gap:8px; justify-content:flex-end; }
        .lv-table-wrap { margin-top:20px; overflow-x:auto; border-radius:10px; background:#141726; padding:16px; box-shadow: 0 6px 18px rgba(2,6,23,0.6); }
        table.lv-table { width:100%; border-collapse:collapse; min-width: 760px; }
        table.lv-table th, table.lv-table td { padding:10px; text-align:left; border-bottom:1px solid #252a36; font-size:14px; white-space:nowrap; }

        /* MOBILE */
        @media (max-width: 768px) {
          .lv-title { font-size:18px; }
          .lv-sub { font-size:13px; }
          .lv-grid { grid-template-columns: 1fr; gap:12px; }
          .lv-stats-grid { grid-template-columns: repeat(2,1fr); }
          .lv-chart-wrap { height:280px; }
          table.lv-table { min-width:540px; }
          .lv-btn { font-size:12px; padding:6px 10px; }
          .lv-ghost { font-size:12px; padding:6px 10px; }
          .lv-card { padding:12px; }
          .lv-sub { max-width:100%; }
          .lv-card, .lv-table-wrap { margin-left: auto; margin-right: auto; max-width: 100%; }
        }

      `}</style>

      <div className="lv-container">
        {/* Header */}
        <div className="lv-header" style={{ marginBottom: isMobile ? 12 : 20 }}>
          <div className="lv-left" style={{ flex: 1 }}>
            <h2 className="lv-title">Customer Cohorts</h2>
            <p className="lv-sub">
              This report shows the cumulative average customer lifetime value (total spent less refunds) per cohort in each following period after they first ordered.
            </p>

            <div className="lv-cta" style={{ marginTop: 6 }}>
              <button className="lv-btn" style={{ fontSize: isMobile ? 12 : 14 }}>Segment Customers</button>
              <button className="lv-btn" style={{ fontSize: isMobile ? 12 : 14 }}>Apply Order Segment</button>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, width: isMobile ? "100%" : "auto", alignItems: isMobile ? "flex-start" : "flex-end" }}>
            <button
              onClick={() => setShowCompare((s) => !s)}
              className="lv-ghost"
              style={{ alignSelf: isMobile ? "flex-start" : "flex-end" }}
            >
              {showCompare ? "Hide compare" : "Compare calendars"}
            </button>

            {showCompare && (
              <div style={{ backgroundColor: "#0f141a", padding: 12, borderRadius: 8, width: "100%", boxSizing: 'border-box' }}>
                <div style={{ fontSize: 12, color: "#aaa", marginBottom: 8 }}>Compare ranges</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <div style={{ flex: 1, minWidth: 140 }}>
                    <div style={{ fontSize: 12, color: "#aaa", marginBottom: 6 }}>Range A</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input
                        type="date"
                        value={rangeAFrom}
                        onChange={(e) => setRangeAFrom(e.target.value)}
                        style={{ flex: 1, padding: 8, borderRadius: 6, border: "1px solid #232831", background: "#0d1117", color: "#fff" }}
                      />
                      <input
                        type="date"
                        value={rangeATo}
                        onChange={(e) => setRangeATo(e.target.value)}
                        style={{ flex: 1, padding: 8, borderRadius: 6, border: "1px solid #232831", background: "#0d1117", color: "#fff" }}
                      />
                    </div>
                  </div>

                  <div style={{ flex: 1, minWidth: 140 }}>
                    <div style={{ fontSize: 12, color: "#aaa", marginBottom: 6 }}>Range B</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input
                        type="date"
                        value={rangeBFrom}
                        onChange={(e) => setRangeBFrom(e.target.value)}
                        style={{ flex: 1, padding: 8, borderRadius: 6, border: "1px solid #232831", background: "#0d1117", color: "#fff" }}
                      />
                      <input
                        type="date"
                        value={rangeBTo}
                        onChange={(e) => setRangeBTo(e.target.value)}
                        style={{ flex: 1, padding: 8, borderRadius: 6, border: "1px solid #232831", background: "#0d1117", color: "#fff" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Grid */}
        <div className="lv-grid">
          {/* Left */}
          <div className="lv-card" style={{ minWidth: 0 }}>
            <div style={{ maxHeight: 110, overflowY: "auto", marginBottom: 8 }}>
              <h3 style={{ fontSize: isMobile ? 14 : 16, marginBottom: 8 }}>Customer lifetime value over time</h3>
              <p style={{ fontSize: isMobile ? 12 : 14, lineHeight: 1.4, margin: 0, color: "#cbd5e1" }}>
                Cumulative average customer lifetime value (total spent less refunds) per cohort in each following period after they first ordered.
              </p>
            </div>

            <div className="lv-stats-grid" style={{ marginTop: 8 }}>
              {statLabels.map((label, i) => (
                <div key={i} className="lv-stat" style={{ borderTopColor: cardBorderColors[i % cardBorderColors.length] }}>
                  <div className="label">{label}</div>
                  <div className="value">£0.0</div>
                  <div style={{ fontSize: 11, color: "#9aa3b8" }}>Lifetime Value</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="lv-card" style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <div style={{ width: "100%", marginBottom: 12, display: "flex", gap: 8, flexWrap: "wrap", justifyContent: isMobile ? "center" : "flex-start" }}>
              {[{ key: "month", label: "Month" }, { key: "week", label: "Week" }, { key: "year", label: "Year" }].map((b) => (
                <button
                  key={b.key}
                  onClick={() => setView(b.key)}
                  className="lv-btn"
                  style={{
                    backgroundColor: view === b.key ? "#2d3fe0" : "#1a1f2f",
                    fontSize: isMobile ? 12 : 13,
                    padding: isMobile ? "6px 10px" : "6px 10px",
                    borderRadius: 6,
                  }}
                >
                  {b.label}
                </button>
              ))}
            </div>

            <div className="lv-chart-wrap" style={{ width: "100%", height: isMobile ? 280 : 400 }}>
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Cohort Table */}
        <div className="lv-table-wrap" style={{ marginTop: 20 }}>
          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center", marginBottom: 12 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {[{ key: "month", label: "Month" }, { key: "week", label: "Week" }, { key: "year", label: "Year" }].map((b) => (
                  <button
                    key={b.key + "-small"}
                    onClick={() => setView(b.key)}
                    style={{
                      backgroundColor: view === b.key ? "#2d3fe0" : "#1a1f2f",
                      color: "white",
                      padding: "6px 10px",
                      border: "none",
                      borderRadius: 4,
                      cursor: "pointer",
                      fontSize: isMobile ? 12 : 13,
                    }}
                  >
                    {b.label}
                  </button>
                ))}
              </div>

              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #232831", backgroundColor: "#1a1f2f", color: "#fff", fontSize: isMobile ? 12 : 13, cursor: "pointer", marginTop: isMobile ? 6 : 0 }}
              >
                <option value="yearJoined">Year Joined</option>
                <option value="billingCountry">Billing Country</option>
                <option value="firstProduct">First Product</option>
                <option value="firstCoupon">First Coupon</option>
              </select>
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button className="lv-btn">AI Prompt</button>
              <button className="lv-btn">Export</button>
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="lv-table" style={{ minWidth: isMobile ? 540 : 760 }}>
              <thead>
                <tr>
                  <th style={{ backgroundColor: "#141726" }}>Cohort</th>
                  <th style={{ backgroundColor: "#141726" }}>Customers</th>
                  {currentData.labels.map((h, i) => (
                    <th key={i} style={{ backgroundColor: "#141726" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentData.cohorts.map((row, rIdx) => (
                  <tr key={rIdx}>
                    <td style={{ padding: 10 }}>{row.cohort}</td>
                    <td style={{ padding: 10 }}>{row.customers}</td>
                    {row.values.map((v, i) => (
                      <td key={i} style={{ padding: 10 }}>{formatValue(v)}</td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td style={{ padding: 10 }}>AVERAGE</td>
                  <td style={{ padding: 10 }}>-</td>
                  {averages.map((a, i) => (
                    <td key={i} style={{ padding: 10 }}>{formatValue(a)}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}