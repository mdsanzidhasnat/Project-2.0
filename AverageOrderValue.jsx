import React, { useState, useEffect, useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function AverageOrderValue() {
  const [timeToggle, setTimeToggle] = useState("month");
  const [showType, setShowType] = useState("total");
  const [dropdownValue, setDropdownValue] = useState("yearJoined");
  const [compareCalendar, setCompareCalendar] = useState(false);
  const [tableData, setTableData] = useState([]);

  const handleToggleTime = (type) => setTimeToggle(type);
  const handleShowType = (type) => setShowType(type);
  const toggleCompareCalendar = () => setCompareCalendar((s) => !s);
  const handleDropdownChange = (e) => setDropdownValue(e.target.value);

  const generateTableData = (time, show, dropdown) => {
    const templates = {
      month: [
        { cohort: "August 2025", customers: 14, m1: 114.3, m2: 0.0 },
        { cohort: "September 2025", customers: 2, m1: 13.1, m2: 0.0 },
      ],
      week: [
        { cohort: "Week 34, 2025", customers: 8, m1: 72.5, m2: 12.0 },
        { cohort: "Week 35, 2025", customers: 5, m1: 45.0, m2: 8.5 },
      ],
      year: [
        { cohort: "2023", customers: 120, m1: 58.2, m2: 42.1 },
        { cohort: "2024", customers: 98, m1: 72.4, m2: 36.5 },
      ],
    };

    let rows = JSON.parse(JSON.stringify(templates[time] || templates.month));

    if (show === "first") {
      rows = rows.map((r) => ({
        ...r,
        m1: +(r.m1 * 0.45).toFixed(1),
        m2: +(r.m2 * 0.45).toFixed(1),
      }));
    }

    if (dropdown === "billingCountry") {
      const countries = ["United Kingdom", "United States", "Germany", "France"];
      rows = rows.map((r, i) => ({ ...r, cohort: countries[i % countries.length] }));
    } else if (dropdown === "firstProduct") {
      const prods = ["T-Shirt", "Mug", "Sticker", "Notebook"];
      rows = rows.map((r, i) => ({ ...r, cohort: prods[i % prods.length] }));
    } else if (dropdown === "firstCoupon") {
      const coupons = ["WELCOME10", "SUMMER5", "FREESHIP", "SPRING20"];
      rows = rows.map((r, i) => ({ ...r, cohort: coupons[i % coupons.length] }));
    }

    const avg = { cohort: "AVERAGE", customers: "", m1: 0, m2: 0 };
    if (rows.length) {
      const totalM1 = rows.reduce((s, r) => s + (parseFloat(r.m1) || 0), 0);
      const totalM2 = rows.reduce((s, r) => s + (parseFloat(r.m2) || 0), 0);
      avg.m1 = +(totalM1 / rows.length).toFixed(1);
      avg.m2 = +(totalM2 / rows.length).toFixed(1);
    }

    return [...rows, avg];
  };

  useEffect(() => {
    const newData = generateTableData(timeToggle, showType, dropdownValue);
    setTableData(newData);
  }, [timeToggle, showType, dropdownValue]);

  const chartData = useMemo(() => {
    const rows = tableData.filter((r) => r.cohort !== "AVERAGE");
    const labels = rows.map((r) => r.cohort);
    const m1 = rows.map((r) => Number(r.m1) || 0);
    const m2 = rows.map((r) => Number(r.m2) || 0);

    return {
      labels,
      datasets: [
        {
          label: "Month 1",
          data: m1,
          backgroundColor: "rgba(59,130,246,0.85)",
          borderColor: "#3b82f6",
          borderWidth: 1,
        },
        {
          label: "Month 2",
          data: m2,
          backgroundColor: "rgba(34,197,94,0.85)",
          borderColor: "#16a34a",
          borderWidth: 1,
        },
      ],
    };
  }, [tableData]);

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "top" },
        title: { display: true, text: "Average Order Value by Cohort" },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const v = ctx.raw;
              return `${ctx.dataset.label}: £${v}`;
            },
          },
        },
      },
      scales: {
        x: {
          ticks: { autoSkip: true, maxRotation: 0, minRotation: 0 },
        },
        y: {
          beginAtZero: true,
          ticks: { callback: (value) => `£${value}` },
        },
      },
    }),
    [tableData]
  );

  const averages = useMemo(() => {
    const avgRow = tableData.find((r) => r.cohort === "AVERAGE") || { m1: 0, m2: 0 };
    const m1 = Number(avgRow.m1) || 0;
    const m2 = Number(avgRow.m2) || 0;
    return {
      m3: +(m1 + m2).toFixed(1),
      m6: +(m1 * 1.6).toFixed(1),
      m12: +(m1 * 2.4).toFixed(1),
      m24: +(m1 * 3.2).toFixed(1),
    };
  }, [tableData]);

  return (
    <div
      className="aov-container"
      style={{
        background: "#0b0d14",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <div
        className="header-row"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <h2 style={{ fontSize: "22px", fontWeight: "bold", margin: 0 }}>Average Order Value</h2>

        <div className="compare-area" style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <button
            className="action-btn"
            onClick={toggleCompareCalendar}
            style={{
              background: "linear-gradient(90deg, #4ade80, #22d3ee)",
              border: "none",
              padding: "8px 14px",
              borderRadius: "6px",
              color: "black",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
            }}
          >
            Compare Calendar
          </button>
          {compareCalendar && (
            <div className="compare-calendar" style={{ display: "flex", gap: "10px", marginTop: "5px", flexWrap: "wrap" }}>
              <input className="date-input" type="date" style={{ padding: "6px", borderRadius: "6px" }} />
              <input className="date-input" type="date" style={{ padding: "6px", borderRadius: "6px" }} />
            </div>
          )}
        </div>
      </div>

      {/* Stats + Chart Section */}
      <div className="stats-chart" style={{ display: "flex", flexWrap: "wrap", marginTop: "20px", gap: "20px" }}>
        {/* Left Side - ONLY 4 Boxes */}
        <div className="left-side" style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: "16px", minWidth: 260 }}>
          <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "12px" }}>
            {[
              { title: "MONTH 3 AVERAGE", value: `£${averages.m3}`, color: "#3b82f6" },
              { title: "MONTH 6 AVERAGE", value: `£${averages.m6}`, color: "#facc15" },
              { title: "MONTH 12 AVERAGE", value: `£${averages.m12}`, color: "#f87171" },
              { title: "MONTH 24 AVERAGE", value: `£${averages.m24}`, color: "#a78bfa" },
            ].map((box, idx) => (
              <div
                key={idx}
                className="stat-box"
                style={{
                  background: "#11141d",
                  padding: "14px",
                  borderRadius: "10px",
                  borderTop: `4px solid ${box.color}`,
                  boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  minWidth: 0,
                  boxSizing: "border-box",
                }}
              >
                <h4 style={{ fontSize: "13px", marginBottom: "6px", fontWeight: "bold", lineHeight: 1.1 }}>{box.title}</h4>
                <p style={{ fontSize: "16px", fontWeight: "bold", margin: 0, whiteSpace: "normal", wordBreak: "break-word" }}>{box.value} Average Order Value</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side Chart */}
        <div
          className="right-chart"
          style={{
            flex: "1 1 420px",
            background: "#11141d",
            borderRadius: "10px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: "320px",
            boxSizing: "border-box",
            maxWidth: "100%",
          }}
        >
          <div className="chart-wrapper" style={{ width: "100%", flex: "1 1 auto", position: "relative", minHeight: "280px", maxWidth: "100%" }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Controls ABOVE the table */}
      <div
        className="controls-top"
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <div className="left-controls" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {["month", "week", "year"].map((type) => (
            <button
              key={"top-" + type}
              onClick={() => handleToggleTime(type)}
              className={`toggle-btn ${timeToggle === type ? "active" : ""}`}
              style={{
                background: timeToggle === type ? "#3b82f6" : "#1c1f2b",
                border: "none",
                padding: "8px 12px",
                borderRadius: "6px",
                color: "white",
                cursor: "pointer",
                whiteSpace: "nowrap",
                boxSizing: "border-box",
              }}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}

          <select
            className="select-input"
            value={dropdownValue}
            onChange={handleDropdownChange}
            style={{
              padding: "8px 12px",
              borderRadius: "6px",
              background: "#1c1f2b",
              color: "white",
              border: "none",
              cursor: "pointer",
              minWidth: 140,
              boxSizing: "border-box",
            }}
          >
            <option value="yearJoined">Year Joined</option>
            <option value="billingCountry">Billing Country</option>
            <option value="firstProduct">First Product</option>
            <option value="firstCoupon">First Coupon</option>
          </select>

          {["total", "first"].map((type) => (
            <button
              key={"top-show-" + type}
              onClick={() => handleShowType(type)}
              className={`toggle-btn ${showType === type ? "active" : ""}`}
              style={{
                background: showType === type ? "#16a34a" : "#1c1f2b",
                border: "none",
                padding: "8px 12px",
                borderRadius: "6px",
                color: "white",
                cursor: "pointer",
                whiteSpace: "nowrap",
                boxSizing: "border-box",
              }}
            >
              {type === "total" ? "Show Total" : "Show First Order"}
            </button>
          ))}
        </div>

        <div className="right-controls" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {["AI Prompt", "Export"].map((btn) => (
            <button
              key={"top-" + btn}
              className="action-btn"
              style={{
                background: "linear-gradient(90deg, #6366f1, #06b6d4)",
                border: "none",
                padding: "8px 14px",
                borderRadius: "6px",
                color: "white",
                cursor: "pointer",
                fontWeight: "bold",
                boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
                whiteSpace: "nowrap",
                boxSizing: "border-box",
              }}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Table */}
      <div className="table-wrap" style={{ marginTop: "12px", background: "#11141d", borderRadius: "10px", padding: "16px", boxSizing: "border-box" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ marginTop: "8px", width: "100%", borderCollapse: "collapse", fontSize: "14px", minWidth: 520 }}>
            <thead>
              <tr style={{ background: "#1c1f2b" }}>
                <th style={{ textAlign: "left", padding: "10px" }}>Cohort</th>
                <th style={{ padding: "10px" }}>Customers</th>
                <th style={{ padding: "10px" }}>Month 1</th>
                <th style={{ padding: "10px" }}>Month 2</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, idx) => (
                <tr key={idx} style={row.cohort === "AVERAGE" ? { background: "#1c1f2b", fontWeight: "bold" } : {}}>
                  <td style={{ padding: "10px", whiteSpace: "nowrap", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis" }}>{row.cohort}</td>
                  <td style={{ padding: "10px" }}>{row.customers}</td>
                  <td style={{ padding: "10px", background: "#3b82f6", whiteSpace: "nowrap" }}>{typeof row.m1 === "number" ? `£${row.m1}` : row.m1}</td>
                  <td style={{ padding: "10px", background: "#3b82f6", whiteSpace: "nowrap" }}>{typeof row.m2 === "number" ? `£${row.m2}` : row.m2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile & responsive CSS */}
      <style>
        {`
          /* Global box-sizing and small niceties */
          .aov-container, .aov-container * { box-sizing: border-box; }

          @media (max-width: 1024px) {
            .left-side { flex: 1 1 360px !important; }
            .right-chart { flex: 1 1 420px !important; }
            .chart-wrapper { min-height: 260px !important; }
          }

          @media (max-width: 768px) {
            .stats-chart { flex-direction: column !important; gap: 14px !important; }

            .left-side { flex: 1 1 100% !important; min-width: 0 !important; }

            .right-chart { flex: 1 1 100% !important; min-height: 240px !important; padding: 14px !important; }

            .chart-wrapper { min-height: 220px !important; height: 220px !important; }

            .stats-grid { grid-template-columns: 1fr !important; grid-auto-rows: auto !important; }

            .controls-top { flex-direction: column !important; align-items: stretch !important; gap: 12px !important; }

            .controls-top .left-controls, .controls-top .right-controls { width: 100% !important; display: flex !important; gap: 8px !important; flex-wrap: wrap !important; }

            .select-input, .toggle-btn, .action-btn, .date-input { width: 100% !important; box-sizing: border-box !important; }

            .compare-calendar { flex-direction: column !important; gap: 8px !important; }

            .table-wrap { padding: 12px !important; }

            .table-wrap table { min-width: 100% !important; font-size: 13px !important; }

            .table-wrap > div { overflow-x: auto !important; -webkit-overflow-scrolling: touch !important; }

            .header-row h2 { font-size: 18px !important; }

            .stat-box { padding: 10px !important; }

            .stat-box h4 { font-size: 13px !important; }

            .stat-box p { font-size: 15px !important; }

            /* Prevent chart from overflowing horizontally on very small screens */
            .right-chart, .chart-wrapper { width: 100% !important; max-width: 100% !important; }
          }

          /* Small visual improvement for very narrow tables */
          @media (max-width: 420px) {
            .chart-wrapper { min-height: 200px !important; height: 200px !important; }
            .controls-top .left-controls button, .controls-top .right-controls button { padding: 8px 10px !important; }
          }
        `}
      </style>
    </div>
  );
}