// File: CustomerCohorts.jsx
import React, { useState, useMemo, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const CustomerCohorts = () => {
  // UI state
  const [selectedToggle, setSelectedToggle] = useState("month"); // month | week | year
  const [groupBy, setGroupBy] = useState("year_joined"); // year_joined | billing_country | first_product | first_coupon
  const [compareCalendarOpen, setCompareCalendarOpen] = useState(false);

  // compare ranges state (two ranges A and B)
  const [rangeA, setRangeA] = useState({ from: "", to: "" });
  const [rangeB, setRangeB] = useState({ from: "", to: "" });

  // responsive state
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 720 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 720);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // sample mapping for labels/data depending on the toggle (demo logic)
  const cohortChart = useMemo(() => {
    if (selectedToggle === "week") {
      return {
        labels: ["W1", "W2", "W3", "W4", "W5"],
        data: [5, 3, 4, 1, 0],
      };
    }
    if (selectedToggle === "year") {
      return {
        labels: ["2019", "2020", "2021", "2022", "2023"],
        data: [20, 18, 22, 14, 10],
      };
    }
    // default month
    return {
      labels: ["1 Order", "2 Orders", "3 Orders", "4 Orders", "5 Orders"],
      data: [8, 1, 0, 0, 0],
    };
  }, [selectedToggle]);

  const barData = {
    labels: cohortChart.labels,
    datasets: [
      {
        label: "Customers",
        data: cohortChart.data,
        backgroundColor: "rgba(78, 205, 255, 0.9)",
        borderRadius: 6,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#0b1220",
        titleColor: "#fff",
        bodyColor: "#fff",
        borderColor: "#38bdf8",
        borderWidth: 1,
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#cbd5e1" },
      },
      y: {
        grid: { color: "#1e293b" },
        ticks: { color: "#cbd5e1" },
      },
    },
  };

  // stat cards (you can replace values with real data)
  const stats = [
    { title: "1 ORDER AVERAGE", value: "8 Customers", desc: "Most common" },
    { title: "2 ORDERS AVERAGE", value: "1 Customer", desc: "Repeat buyers" },
    { title: "3 ORDERS AVERAGE", value: "0 Customers", desc: "Growth" },
    { title: "4 ORDERS AVERAGE", value: "0 Customers", desc: "Loyalty" },
  ];

  // colors for the top border of each stat card
  const statColors = ["#06b6d4", "#3b82f6", "#f97316", "#10b981"];

  // inline styles with responsive adjustments
  const styles = {
    container: {
      background: "linear-gradient(135deg, #0f172a, #0b1220)",
      color: "#fff",
      minHeight: "100vh",
      padding: "20px",
      fontFamily: "Inter, Arial, sans-serif",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "18px",
      gap: "12px",
      flexWrap: "wrap",
    },
    // sticky header override (only applied where used)
    headerSticky: {
      position: "sticky",
      top: 0,
      zIndex: 1000,
      background: "linear-gradient(135deg, #0f172a, #0b1220)",
      backdropFilter: "saturate(120%) blur(6px)",
      WebkitBackdropFilter: "saturate(120%) blur(6px)",
      boxShadow: "0 6px 18px rgba(2,6,23,0.6)",
      padding: "12px 20px",
      borderRadius: "8px",
      marginBottom: "14px",
    },
    headerLeft: { display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" },
    title: {
      fontSize: isMobile ? "18px" : "22px",
      fontWeight: 700,
      letterSpacing: "0.4px",
    },
    headerButtons: {
      display: "flex",
      gap: "8px",
      alignItems: "center",
      flexWrap: "wrap",
    },
    button: {
      background: "linear-gradient(90deg, #3b82f6, #06b6d4)",
      padding: "8px 14px",
      border: "none",
      borderRadius: "8px",
      color: "#fff",
      fontWeight: 600,
      cursor: "pointer",
      transition: "0.2s",
    },
    secondaryButton: {
      background: "transparent",
      padding: "8px 12px",
      border: "1px solid rgba(148,163,184,0.12)",
      borderRadius: "8px",
      color: "#cbd5e1",
      cursor: "pointer",
    },
    topSection: {
      display: "flex",
      gap: "16px",
      marginBottom: "18px",
      alignItems: "stretch",
      flexWrap: "wrap",
    },
    leftInfo: {
      flex: isMobile ? "1 1 100%" : "0 0 40%",
      background: "linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
      padding: "16px",
      borderRadius: "12px",
      boxShadow: "0 6px 18px rgba(2,6,23,0.6)",
    },
    infoTitle: { fontSize: "16px", fontWeight: 700, marginBottom: "6px" },
    infoDesc: { fontSize: "13px", color: "#94a3b8", lineHeight: 1.4 },
    // modern stat cards grid (replacing quick insight)
    cardContainer: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "repeat(4, minmax(0,1fr))",
      gap: "12px",
      marginBottom: "20px",
      alignItems: "stretch",
      width: "100%",
    },
    card: (color) => ({
      background: "linear-gradient(135deg, #071121, #06101a)",
      padding: "14px",
      borderRadius: "12px",
      textAlign: "left",
      boxShadow: "0 10px 30px rgba(2,6,23,0.6)",
      borderTop: `4px solid ${color}`,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    }),
    cardTitle: {
      fontSize: "12px",
      color: "#94a3b8",
      marginBottom: "8px",
      letterSpacing: "0.6px",
      textTransform: "uppercase",
      fontWeight: 700,
    },
    cardValueRow: { display: "flex", alignItems: "center", justifyContent: "space-between" },
    cardValue: {
      fontSize: "20px",
      fontWeight: 800,
      color: "#fff",
    },
    cardDesc: { fontSize: "12px", color: "#9aa6b2", marginTop: "6px" },
    chartContainer: {
      background: "linear-gradient(135deg, #071121, #06101a)",
      padding: "18px",
      borderRadius: "12px",
      marginBottom: "16px",
      boxShadow: "0 6px 18px rgba(2,6,23,0.6)",
    },
    tableControls: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "12px",
      gap: "12px",
      flexWrap: "wrap",
    },
    controlsLeft: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" },
    toggleGroup: {
      display: "flex",
      borderRadius: "999px",
      background: "rgba(255,255,255,0.02)",
      padding: "4px",
      gap: "4px",
    },
    toggleBtn: (active) => ({
      padding: "6px 10px",
      borderRadius: "999px",
      fontWeight: 600,
      fontSize: "13px",
      cursor: "pointer",
      border: "none",
      background: active ? "linear-gradient(90deg,#06b6d4,#3b82f6)" : "transparent",
      color: active ? "#042b3a" : "#cbd5e1",
    }),
    // SELECT with dark blue bg
    select: {
      padding: "8px 10px",
      borderRadius: "8px",
      border: "1px solid rgba(148,163,184,0.08)",
      backgroundColor: "#062a57", // dark blue
      color: "#fff",
      fontSize: "13px",
      cursor: "pointer",
      appearance: "none",
      WebkitAppearance: "none",
      MozAppearance: "none",
    },
    // make table container look like the chart container
    tableContainer: {
      background: "linear-gradient(135deg, #071121, #06101a)",
      padding: "12px",
      borderRadius: "12px",
      boxShadow: "0 6px 18px rgba(2,6,23,0.6)",
      overflowX: "auto",
    },
    table: {
      width: "100%",
      borderCollapse: "separate",
      borderSpacing: "0 8px",
      fontSize: isMobile ? "13px" : "14px",
    },
    th: {
      color: "#94a3b8",
      padding: "10px 12px",
      textAlign: "center",
      fontSize: "13px",
      fontWeight: 700,
    },
    td: {
      padding: "12px",
      textAlign: "center",
      fontSize: isMobile ? "13px" : "14px",
      color: "#fff",
      background: "rgba(255,255,255,0.01)",
      borderTop: "1px solid rgba(148,163,184,0.02)",
    },
    firstCol: { textAlign: "left", paddingLeft: "14px", fontWeight: 700 },
    averageCell: {
      backgroundColor: "rgba(255,255,255,0.02)",
      fontWeight: 700,
      color: "#fff",
    },
    smallActionBtns: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" },

    // compare calendar specific
    compareWrapper: {
      marginTop: "12px",
      marginBottom: "12px",
      display: "flex",
      gap: "12px",
      alignItems: "flex-start",
      flexDirection: isMobile ? "column" : "row",
    },
    rangeCard: {
      background: "linear-gradient(135deg, rgba(255,255,255,0.01), rgba(255,255,255,0.00))",
      padding: "10px",
      borderRadius: "10px",
      border: "1px solid rgba(148,163,184,0.04)",
      minWidth: isMobile ? "100%" : "260px",
    },
    rangeLabel: { fontSize: "13px", color: "#94a3b8", marginBottom: "8px", fontWeight: 700 },
    dateRow: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" },
    dateInput: {
      padding: "8px 10px",
      borderRadius: "8px",
      border: "1px solid rgba(148,163,184,0.08)",
      background: "#021022",
      color: "#fff",
      fontSize: "13px",
    },
    smallNote: { fontSize: "12px", color: "#94a3b8", marginTop: "8px" },
  };

  // handlers for compare ranges
  const onChangeRangeA = (key, value) =>
    setRangeA((s) => {
      const next = { ...s, [key]: value };
      return next;
    });
  const onChangeRangeB = (key, value) =>
    setRangeB((s) => {
      const next = { ...s, [key]: value };
      return next;
    });

  return (
    <div style={styles.container}>
      {/* small CSS fallback for select arrow on some browsers + table row styles */}
      <style>{`
        /* show a subtle caret for select */
        select::-ms-expand { display: none; }

        .cohort-table tbody tr:hover td {
          transform: translateY(-2px);
          transition: transform 0.18s ease;
        }

        /* rounded row appearance by adding background to td and spacing via border-spacing */
        @media (max-width: 720px) {
          .cohort-table th, .cohort-table td { font-size: 13px; }
        }
      `}</style>

      {/* Header (now sticky) */}
      <div style={{ ...styles.headerSticky, ...styles.header }}>
        <div style={styles.headerLeft}>
          <h1 style={styles.title}>Customer Cohorts</h1>
          <div style={styles.headerButtons}>
            <button
              style={styles.button}
              onClick={() => {
                alert("Segment Customers - implement real action.");
              }}
            >
              Segment Customers
            </button>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <button
            style={styles.secondaryButton}
            onClick={() => setCompareCalendarOpen((s) => !s)}
            aria-expanded={compareCalendarOpen}
            aria-controls="compare-calendars"
          >
            {compareCalendarOpen ? "Close Compare" : "Compare Calendar"}
          </button>
        </div>
      </div>

      {/* Compare calendars area (shows when open) */}
      {compareCalendarOpen && (
        <div id="compare-calendars" style={styles.compareWrapper} role="region" aria-live="polite">
          <div style={styles.rangeCard}>
            <div style={styles.rangeLabel}>Range A</div>
            <div style={styles.dateRow}>
              <label style={{ fontSize: "12px", color: "#94a3b8" }}>
                From
                <input
                  type="date"
                  value={rangeA.from}
                  onChange={(e) => onChangeRangeA("from", e.target.value)}
                  style={styles.dateInput}
                  aria-label="Range A from"
                />
              </label>
              <label style={{ fontSize: "12px", color: "#94a3b8" }}>
                To
                <input
                  type="date"
                  value={rangeA.to}
                  onChange={(e) => onChangeRangeA("to", e.target.value)}
                  style={styles.dateInput}
                  aria-label="Range A to"
                />
              </label>
            </div>
            <div style={styles.smallNote}>Use Range A to compare with Range B.</div>
          </div>

          <div style={styles.rangeCard}>
            <div style={styles.rangeLabel}>Range B</div>
            <div style={styles.dateRow}>
              <label style={{ fontSize: "12px", color: "#94a3b8" }}>
                From
                <input
                  type="date"
                  value={rangeB.from}
                  onChange={(e) => onChangeRangeB("from", e.target.value)}
                  style={styles.dateInput}
                  aria-label="Range B from"
                />
              </label>
              <label style={{ fontSize: "12px", color: "#94a3b8" }}>
                To
                <input
                  type="date"
                  value={rangeB.to}
                  onChange={(e) => onChangeRangeB("to", e.target.value)}
                  style={styles.dateInput}
                  aria-label="Range B to"
                />
              </label>
            </div>
            <div style={styles.smallNote}>Select a second date range to compare metrics.</div>
          </div>

          {/* optional apply / clear buttons */}
          <div style={{ display: "flex", gap: "8px", alignItems: "center", marginLeft: isMobile ? 0 : "auto" }}>
            <button
              style={styles.secondaryButton}
              onClick={() => {
                setRangeA({ from: "", to: "" });
                setRangeB({ from: "", to: "" });
              }}
            >
              Clear
            </button>
            <button
              style={styles.button}
              onClick={() => {
                // placeholder: implement comparison logic
                alert(
                  `Comparing:\nRange A: ${rangeA.from || "-"} → ${rangeA.to || "-"}\nRange B: ${rangeB.from || "-"} → ${rangeB.to || "-"}`
                );
              }}
            >
              Apply Compare
            </button>
          </div>
        </div>
      )}

      {/* Top info */}
      <div style={styles.topSection}>
        <div style={styles.leftInfo}>
          <div style={styles.infoTitle}>Customers by order count</div>
          <div style={styles.infoDesc}>
            This report shows the number/percent of customers grouped by their total order count for each cohort.
          </div>
        </div>
      </div>

      {/* Full-width modern stat cards row (4 cards in one row on desktop) */}
      <div style={{ width: "100%", marginBottom: "20px" }}>
        <div style={styles.cardContainer}>
          {stats.map((s, idx) => (
            <div style={styles.card(statColors[idx % statColors.length])} key={s.title}>
              <div>
                <div style={styles.cardTitle}>{s.title}</div>
                <div style={styles.cardValueRow}>
                  <div style={styles.cardValue}>{s.value}</div>
                  <div style={{ fontSize: "12px", color: "#9aa6b2", fontWeight: 700 }}>{s.desc}</div>
                </div>
                <div style={styles.cardDesc}>Performance vs previous period</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div style={styles.chartContainer}>
        <Bar data={barData} options={barOptions} height={100} />
      </div>

      {/* Table controls above the table */}
      <div style={styles.tableControls}>
        <div style={styles.controlsLeft}>
          <div style={styles.toggleGroup} role="tablist" aria-label="Toggle time">
            <button
              style={styles.toggleBtn(selectedToggle === "month")}
              onClick={() => setSelectedToggle("month")}
            >
              Month
            </button>
            <button
              style={styles.toggleBtn(selectedToggle === "week")}
              onClick={() => setSelectedToggle("week")}
            >
              Week
            </button>
            <button
              style={styles.toggleBtn(selectedToggle === "year")}
              onClick={() => setSelectedToggle("year")}
            >
              Year
            </button>
          </div>

          <select
            style={styles.select}
            value={groupBy}
            onChange={(e) => setGroupBy(e.target.value)}
            title="Group by"
            aria-label="Group by"
          >
            <option value="year_joined">Year joined</option>
            <option value="billing_country">Billing country</option>
            <option value="first_product">First product</option>
            <option value="first_coupon">First coupon</option>
          </select>
        </div>

        <div style={styles.smallActionBtns}>
          <button
            style={styles.secondaryButton}
            onClick={() => {
              alert(`Prompt action for ${groupBy} / ${selectedToggle}`);
            }}
          >
            Prompt
          </button>
          <button
            style={styles.button}
            onClick={() => {
              alert("Export started (implement export).");
            }}
          >
            Exports
          </button>
        </div>
      </div>

      {/* Table (styled like the chart container) */}
      <div style={styles.tableContainer}>
        <table className="cohort-table" style={styles.table} aria-describedby="cohort-table-desc">
          <caption id="cohort-table-desc" style={{ textAlign: "left", color: "#94a3b8", paddingBottom: "8px" }}>
            Cohort breakdown by order counts
          </caption>
          <thead>
            <tr>
              <th style={{ ...styles.th, textAlign: "left", paddingLeft: "16px" }}>Cohort</th>
              <th style={styles.th}>Customers</th>
              <th style={styles.th}>1 Order</th>
              <th style={styles.th}>2 Orders</th>
              <th style={styles.th}>3 Orders</th>
              <th style={styles.th}>4 Orders</th>
              <th style={styles.th}>5 Orders</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ ...styles.td, ...styles.firstCol }}>August 2025</td>
              <td style={styles.td}>14</td>
              <td style={styles.td}>13</td>
              <td style={styles.td}>1</td>
              <td style={styles.td}>0</td>
              <td style={styles.td}>0</td>
              <td style={styles.td}>0</td>
            </tr>
            <tr>
              <td style={{ ...styles.td, ...styles.firstCol }}>September 2025</td>
              <td style={styles.td}>2</td>
              <td style={styles.td}>2</td>
              <td style={styles.td}>-</td>
              <td style={styles.td}>0</td>
              <td style={styles.td}>0</td>
              <td style={styles.td}>0</td>
            </tr>
            <tr>
              <td style={{ ...styles.td, ...styles.firstCol, ...styles.averageCell }}>AVERAGE</td>
              <td style={{ ...styles.td, ...styles.averageCell }}>8</td>
              <td style={{ ...styles.td, ...styles.averageCell }}>1</td>
              <td style={{ ...styles.td, ...styles.averageCell }}>0</td>
              <td style={{ ...styles.td, ...styles.averageCell }}>0</td>
              <td style={{ ...styles.td, ...styles.averageCell }}>0</td>
              <td style={{ ...styles.td, ...styles.averageCell }}>0</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerCohorts;