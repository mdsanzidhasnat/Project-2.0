// OrdersOverTime.jsx
// Single-file React component using inline styles only (no external CSS).
// Responsive update: uses a resize listener to adapt inline styles for mobile/tablet.
// File title shown on the page: Customer Cohorts
// Updated: mobile responsive layout adjustments while preserving existing look & features.
// CHANGE: headerRow made sticky (visual + slight backdrop blur). No logic changes.

import React, { useState, useMemo, useEffect } from "react";

export default function OrdersOverTime() {
  const [showCompare, setShowCompare] = useState(false);
  const [compareRange, setCompareRange] = useState({ from: "2024-01-01", to: "2024-12-31" });

  // New states for table controls
  const [period, setPeriod] = useState("month"); // month | week | year
  const [groupBy, setGroupBy] = useState("year_joined"); // year_joined | billing_country | first_product | first_coupon
  const [viewMode, setViewMode] = useState("total"); // total | cumulative
  const [aiPrompt, setAiPrompt] = useState("");

  // Responsive flag
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" ? window.innerWidth <= 640 : false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Sample base cohort numbers (years 0..4) - used to synthesize different period views
  const baseValues = [120, 60, 10, 4, 2];

  // Build cohort data that changes with `period` so chart updates
  const cohortData = useMemo(() => {
    let multiplier = 1;
    let labelPrefix = "Y";
    if (period === "week") {
      multiplier = 0.23;
      labelPrefix = "W";
    } else if (period === "month") {
      multiplier = 1;
      labelPrefix = "M";
    } else if (period === "year") {
      multiplier = 12;
      labelPrefix = "Y";
    }
    const values = baseValues.map((v) => Math.max(0, Math.round(v * multiplier)));
    const labels = values.map((_, i) => `${labelPrefix}${i}`);
    return { labels, values };
  }, [period]);

  // Build sample table rows from cohortData (mock grouping)
  const tableRows = useMemo(() => {
    const base = cohortData.values;
    const rows = cohortData.labels.map((label, idx) => {
      const orders = Math.round(base[idx]);
      return {
        id: idx,
        group: (() => {
          switch (groupBy) {
            case "year_joined":
              return label.replace(/^./, (m) => (m === "W" ? "Joined W" : m === "M" ? "Joined M" : "Joined Y"));
            case "billing_country":
              return ["US", "GB", "BD", "IN", "CA"][idx % 5];
            case "first_product":
              return ["Basic", "Pro", "Pro", "Enterprise", "Basic"][idx % 5];
            case "first_coupon":
              return ["NONE", "WELCOME10", "SUMMER", "NONE", "VIP50"][idx % 5];
            default:
              return label;
          }
        })(),
        orders,
      };
    });

    if (viewMode === "cumulative") {
      let running = 0;
      return rows.map((r) => {
        running += r.orders;
        return { ...r, cumulative: running };
      });
    }

    return rows.map((r) => ({ ...r, cumulative: null }));
  }, [cohortData, groupBy, viewMode]);

  // CSV export
  function exportCSV() {
    const headers = ["Group", viewMode === "cumulative" ? "Cumulative Orders" : "Orders"];
    const rows = tableRows.map((r) => [r.group, viewMode === "cumulative" ? r.cumulative : r.orders]);
    const csv = [headers.join(","), ...rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safeName = `cohort_table_${period}_${groupBy}_${viewMode}.csv`;
    a.download = safeName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // helper to build an SVG path
  function buildPath(values, width = 512, height = 220, padding = 24) {
    const max = Math.max(...values) || 1;
    const min = Math.min(...values);
    const len = values.length;
    const stepX = (width - padding * 2) / (len - 1 || 1);
    const scaleY = (height - padding * 2) / (max - min || 1);
    return values
      .map((v, i) => {
        const x = padding + i * stepX;
        const y = height - padding - (v - min) * scaleY;
        return `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
      })
      .join(" ");
  }

  // Base inline styles (can be adjusted per breakpoint using isMobile)
  const page = {
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    color: "#e6f3ff",
    padding: isMobile ? 12 : 20,
    background: "linear-gradient(180deg,#071428 0%, #031726 60%)",
    minHeight: "100vh",
    boxSizing: "border-box",
  };

  // --- CHANGED: headerRow made sticky with backdrop blur and subtle translucent background
  const headerRow = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: isMobile ? 12 : 18,
    flexWrap: "wrap",

    // sticky styles
    position: "sticky",
    top: isMobile ? 12 : 20, // keeps header inside the page padding area when it sticks
    zIndex: 40,
    padding: isMobile ? 8 : 10,
    borderRadius: 10,
    background: "linear-gradient(180deg, rgba(7,20,40,0.66), rgba(3,23,38,0.36))",
    backdropFilter: "saturate(120%) blur(6px)",
    WebkitBackdropFilter: "saturate(120%) blur(6px)",
  };

  const leftHeader = {
    display: "flex",
    alignItems: "center",
    gap: 12,
  };

  const pageTitle = {
    fontSize: isMobile ? 16 : 20,
    fontWeight: 700,
    letterSpacing: -0.2,
  };

  const controlGroup = {
    display: "flex",
    gap: 8,
    alignItems: "center",
  };

  const btn = {
    background: "#0ea5a4",
    color: "white",
    padding: isMobile ? "7px 10px" : "8px 12px",
    borderRadius: 8,
    border: "none",
    boxShadow: "0 6px 18px rgba(14,165,164,0.12)",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: isMobile ? 13 : 14,
  };

  const secondaryBtn = {
    background: "rgba(255,255,255,0.06)",
    color: "#e6f3ff",
    padding: isMobile ? "7px 10px" : "8px 12px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.06)",
    cursor: "pointer",
    display: "flex",
    gap: 8,
    alignItems: "center",
    fontSize: isMobile ? 13 : 14,
  };

  const contentWrap = {
    display: "flex",
    gap: isMobile ? 12 : 20,
    alignItems: "flex-start",
    flexWrap: "wrap",
    flexDirection: isMobile ? "column" : "row",
  };

  // LEFT & RIGHT panels changed to dark-blue gradients
  const leftPanel = {
    flex: isMobile ? "1 1 100%" : "1 1 480px",
    minWidth: 0,
    maxWidth: isMobile ? "100%" : "50%",
    background: "linear-gradient(180deg,#09253b 0%, #041827 100%)",
    borderRadius: 12,
    padding: isMobile ? 12 : 18,
    boxShadow: "0 8px 24px rgba(2,6,23,0.45)",
    color: "#e6f3ff",
  };

  const rightPanel = {
    flex: isMobile ? "1 1 100%" : "1 1 480px",
    minWidth: 0,
    maxWidth: isMobile ? "100%" : "50%",
    background: "linear-gradient(180deg,#0b3a57 0%, #041826 100%)",
    borderRadius: 12,
    padding: isMobile ? 12 : 18,
    boxShadow: "0 8px 24px rgba(2,6,23,0.45)",
    color: "#e6f3ff",
  };

  const sectionTitle = {
    fontSize: isMobile ? 16 : 18,
    fontWeight: 700,
    marginBottom: 8,
    color: "#e6f3ff",
  };

  const sectionSub = {
    color: "#bcd7ee",
    lineHeight: 1.4,
    marginBottom: 12,
    fontSize: isMobile ? 13 : 14,
  };

  const cardGrid = {
    display: "grid",
    gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
    gap: 12,
    marginTop: 12,
  };

  const statCard = {
    background: "linear-gradient(180deg,#052632,#02121a)",
    borderRadius: 10,
    padding: isMobile ? 12 : 14,
    boxShadow: "0 6px 20px rgba(2,10,20,0.5)",
    display: "flex",
    flexDirection: "column",
    gap: 6,
    minHeight: 86,
    justifyContent: "center",
    color: "#e6f3ff",
  };

  const statNumber = {
    fontSize: isMobile ? 18 : 20,
    fontWeight: 800,
    color: "#c8f7ff",
  };

  const statLabel = {
    fontSize: isMobile ? 12 : 12,
    color: "#9fc5e6",
    fontWeight: 600,
  };

  // Chart container inline styles
  const chartBox = {
    width: "100%",
    height: isMobile ? 200 : 320,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  // small footer legend
  const legend = {
    display: "flex",
    gap: 12,
    marginTop: 12,
    alignItems: "center",
    fontSize: isMobile ? 12 : 13,
  };

  // Table section styles
  const tableSection = {
    marginTop: 18,
    width: "100%",
    display: "block",
  };

  const tableControlsRow = {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "center",
    marginBottom: 12,
    flexWrap: "wrap",
  };

  const leftControls = {
    display: "flex",
    gap: isMobile ? 6 : 8,
    alignItems: "center",
    flexWrap: "wrap",
  };

  const periodToggle = {
    display: "flex",
    gap: 6,
    background: "rgba(255,255,255,0.02)",
    borderRadius: 10,
    padding: 4,
    border: "1px solid rgba(255,255,255,0.04)",
  };

  const smallToggleBtn = (active) => ({
    padding: isMobile ? "6px 8px" : "8px 10px",
    borderRadius: 8,
    fontSize: isMobile ? 12 : 13,
    cursor: "pointer",
    border: "none",
    background: active ? "linear-gradient(180deg,#06b6d4,#0ea5a4)" : "transparent",
    color: active ? "#002924" : "#e6f3ff",
    fontWeight: 700,
  });

  // Dropdown with darker background per request
  const selectStyle = {
    padding: isMobile ? "7px 10px" : "8px 12px",
    borderRadius: 8,
    background: "linear-gradient(180deg,#06313a,#02121a)",
    color: "#e6f3ff",
    border: "1px solid rgba(255,255,255,0.06)",
    fontWeight: 600,
    appearance: "none",
    WebkitAppearance: "none",
    MozAppearance: "none",
    minWidth: isMobile ? 140 : 180,
  };

  const viewToggle = {
    display: "flex",
    gap: 6,
    marginLeft: 8,
  };

  const rightControls = {
    display: "flex",
    gap: isMobile ? 8 : 12,
    alignItems: "center",
    flexWrap: "wrap",
  };

  const aiInput = {
    padding: isMobile ? "8px 10px" : "8px 12px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(255,255,255,0.02)",
    color: "#e6f3ff",
    minWidth: isMobile ? 160 : 240,
    fontSize: isMobile ? 13 : 14,
  };

  const exportBtn = {
    ...btn,
    padding: isMobile ? "7px 10px" : "8px 12px",
    display: "flex",
    gap: 8,
    alignItems: "center",
    fontSize: isMobile ? 13 : 14,
  };

  const tableBox = {
    marginTop: 10,
    background: "linear-gradient(180deg,#071d2a,#03121a)",
    borderRadius: 10,
    padding: isMobile ? 8 : 12,
    boxShadow: "0 6px 18px rgba(2,6,23,0.5)",
    color: "#e6f3ff",
    overflowX: "auto",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: isMobile ? 13 : 13,
  };

  const thStyle = {
    textAlign: "left",
    padding: isMobile ? "8px 10px" : "10px 12px",
    fontSize: isMobile ? 12 : 13,
    color: "#9fc5e6",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
    fontWeight: 700,
  };

  const tdStyle = {
    padding: isMobile ? "8px 10px" : "10px 12px",
    fontSize: isMobile ? 13 : 13,
    color: "#cfeeff",
    borderBottom: "1px solid rgba(255,255,255,0.03)",
  };

  // Chart sizing variables (responsive)
  const innerWidth = isMobile ? 340 : 512;
  const innerHeight = isMobile ? 140 : 220;
  const viewBoxWidth = innerWidth + 48; // preserves side offsets used in drawing
  const viewBoxHeight = innerHeight + 40;

  return (
    <div style={page}>
      <div style={headerRow}>
        <div style={leftHeader}>
          <div style={pageTitle}>Customer Cohorts</div>
          <div style={controlGroup}>
            <button
              style={secondaryBtn}
              onClick={() => alert("Segment customers - wire up your logic here")}
            >
              <svg width={isMobile ? 14 : 16} height={isMobile ? 14 : 16} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 5h18M6 12h12M10 19h4" stroke="#e6f3ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span style={{ fontWeight: 700, fontSize: isMobile ? 13 : 14 }}>Segment customers</span>
            </button>

            <button style={btn} onClick={() => alert("Apply order segments - implement API call")}>Apply order segments</button>
          </div>
        </div>

        <div style={{ display: "flex", gap: isMobile ? 8 : 10, alignItems: "center" }}>
          <div style={{ textAlign: "right", color: "#cfeeff", fontSize: isMobile ? 12 : 13 }}>Compare</div>
          <div>
            <button
              style={secondaryBtn}
              onClick={() => setShowCompare((s) => !s)}
              aria-expanded={showCompare}
            >
              <svg width={isMobile ? 14 : 16} height={isMobile ? 14 : 16} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="4" width="6" height="6" rx="1" stroke="#e6f3ff" strokeWidth="1.3" />
                <rect x="15" y="4" width="6" height="6" rx="1" stroke="#e6f3ff" strokeWidth="1.3" />
                <rect x="3" y="14" width="6" height="6" rx="1" stroke="#e6f3ff" strokeWidth="1.3" />
                <rect x="15" y="14" width="6" height="6" rx="1" stroke="#e6f3ff" strokeWidth="1.3" />
              </svg>
              <span style={{ fontWeight: 700, fontSize: isMobile ? 13 : 14 }}>{showCompare ? "Hide calendar" : "Compare calendar"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* compare calendar box (simple custom UI using date inputs) */}
      {showCompare && (
        <div style={{ marginBottom: 16, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <label style={{ fontSize: isMobile ? 13 : 13, color: "#e6f3ff" }}>From</label>
            <input
              type="date"
              value={compareRange.from}
              onChange={(e) => setCompareRange((r) => ({ ...r, from: e.target.value }))}
              style={{ padding: isMobile ? 8 : 8, borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", color: "#e6f3ff" }}
            />
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <label style={{ fontSize: isMobile ? 13 : 13, color: "#e6f3ff" }}>To</label>
            <input
              type="date"
              value={compareRange.to}
              onChange={(e) => setCompareRange((r) => ({ ...r, to: e.target.value }))}
              style={{ padding: isMobile ? 8 : 8, borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", color: "#e6f3ff" }}
            />
          </div>
          <button
            style={{ ...btn, padding: isMobile ? "7px 10px" : "8px 14px" }}
            onClick={() => alert(`Comparing ${compareRange.from} → ${compareRange.to} (wire up query)`)}
          >
            Apply compare
          </button>
        </div>
      )}

      <div style={contentWrap}>
        {/* left 50% / full width content */}
        <div style={leftPanel}>
          <div style={sectionTitle}>Orders over time</div>
          <div style={sectionSub}>
            This report shows the number of orders per cohort in each following year after they first ordered.
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "center", flexDirection: "column" }}>
            <div style={{ width: "100%" }}>
              <div style={{ color: "#9fc5e6", fontSize: isMobile ? 13 : 13, marginBottom: 8 }}>Cohort summary</div>
              <div style={cardGrid}>
                <div style={statCard}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={statLabel}>Year 1 Average</div>
                    <div style={{ fontSize: 12, color: "#06b6d4", fontWeight: 700 }}>+15%</div>
                  </div>
                  <div style={statNumber}>17</div>
                  <div style={{ fontSize: 12, color: "#9fc5e6" }}>Orders</div>
                </div>

                <div style={statCard}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={statLabel}>Year 2 Average</div>
                    <div style={{ fontSize: 12, color: "#9fc5e6", fontWeight: 700 }}>—</div>
                  </div>
                  <div style={statNumber}>0</div>
                  <div style={{ fontSize: 12, color: "#9fc5e6" }}>Orders</div>
                </div>

                <div style={statCard}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={statLabel}>Year 3 Average</div>
                    <div style={{ fontSize: 12, color: "#9fc5e6", fontWeight: 700 }}>—</div>
                  </div>
                  <div style={statNumber}>0</div>
                  <div style={{ fontSize: 12, color: "#9fc5e6" }}>Orders</div>
                </div>

                <div style={statCard}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={statLabel}>Year 4 Average</div>
                    <div style={{ fontSize: 12, color: "#9fc5e6", fontWeight: 700 }}>—</div>
                  </div>
                  <div style={statNumber}>0</div>
                  <div style={{ fontSize: 12, color: "#9fc5e6" }}>Orders</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* right 50% / full width content */}
        <div style={rightPanel}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <div style={{ fontSize: isMobile ? 15 : 16, fontWeight: 700 }}>Orders by cohort — following years</div>
            <div style={{ fontSize: isMobile ? 12 : 12, color: "#9fc5e6" }}>Showing cohort behavior</div>
          </div>

          <div style={chartBox}>
            {/* Simple responsive SVG line chart built with inline values (no libs) */}
            <svg viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`} width="100%" height="100%" preserveAspectRatio="none" aria-hidden>
              {/* background gradient for area */}
              <defs>
                <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#0b3b60" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#021726" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width={viewBoxWidth} height={viewBoxHeight} rx="10" fill="transparent" />

              {/* horizontal grid lines */}
              {[0, 1, 2, 3, 4].map((i) => {
                const y = 20 + (i * innerHeight) / 4;
                return <line key={i} x1={24} y1={y} x2={24 + innerWidth} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth={1} />;
              })}

              {/* area under line */}
              <path d={`${buildPath(cohortData.values, innerWidth, innerHeight, 24)} L ${24 + innerWidth} ${20 + innerHeight} L 24 ${20 + innerHeight} Z`} fill="url(#g1)" opacity={0.95} />

              {/* actual line */}
              <path d={buildPath(cohortData.values, innerWidth, innerHeight, 24)} stroke="#5eead4" strokeWidth={isMobile ? 2.5 : 3} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(24,20)`} />

              {/* points & labels */}
              {cohortData.values.map((v, i) => {
                const max = Math.max(...cohortData.values) || 1;
                const min = Math.min(...cohortData.values);
                const stepX = (innerWidth - 24 * 2) / (cohortData.values.length - 1 || 1);
                const scaleY = (innerHeight - 24 * 2) / (max - min || 1);
                const x = 24 + (24 + i * stepX); // plus left offset + translate
                const y = 20 + (innerHeight - 24 - (v - min) * scaleY); // top offset + translate
                return (
                  <g key={i}>
                    <circle cx={x} cy={y} r={isMobile ? 4.5 : 5} fill="#0b3b60" stroke="#5eead4" strokeWidth={2} />
                    <text x={x} y={y - (isMobile ? 9 : 10)} fontSize={isMobile ? 10 : 11} fill="#e6f3ff" textAnchor="middle" fontWeight={700}>{v}</text>
                  </g>
                );
              })}

              {/* labels */}
              {cohortData.labels.map((lab, i) => {
                const stepX = (innerWidth - 24 * 2) / (cohortData.labels.length - 1 || 1);
                const x = 24 + (24 + i * stepX);
                return (
                  <text key={i} x={x} y={20 + innerHeight + (isMobile ? 18 : 25)} textAnchor="middle" fontSize={isMobile ? 10 : 11} fill="#bcd7ee">
                    {lab}
                  </text>
                );
              })}
            </svg>
          </div>

          <div style={legend}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: "#5eead4", display: "inline-block" }} />
              <div style={{ fontSize: isMobile ? 12 : 13, color: "#e6f3ff" }}>Cohort orders</div>
            </div>

            <div style={{ marginLeft: "auto", color: "#bcd7ee", fontSize: isMobile ? 12 : 13 }}>Range: {compareRange.from} → {compareRange.to}</div>
          </div>
        </div>
      </div>

      {/* TABLE SECTION */}
      <div style={tableSection}>
        <div style={tableControlsRow}>
          <div style={leftControls}>
            {/* Period toggle */}
            <div style={periodToggle} role="tablist" aria-label="Period toggle">
              <button style={smallToggleBtn(period === "month")} onClick={() => setPeriod("month")} aria-pressed={period === "month"}>Month</button>
              <button style={smallToggleBtn(period === "week")} onClick={() => setPeriod("week")} aria-pressed={period === "week"}>Week</button>
              <button style={smallToggleBtn(period === "year")} onClick={() => setPeriod("year")} aria-pressed={period === "year"}>Year</button>
            </div>

            {/* Dropdown */}
            <select value={groupBy} onChange={(e) => setGroupBy(e.target.value)} style={selectStyle} aria-label="Group by">
              <option value="year_joined">Year joined</option>
              <option value="billing_country">Billing country</option>
              <option value="first_product">First product</option>
              <option value="first_coupon">First coupon</option>
            </select>

            {/* Total / Cumulative */}
            <div style={viewToggle} role="tablist" aria-label="View mode">
              <button style={smallToggleBtn(viewMode === "total")} onClick={() => setViewMode("total")}>Total</button>
              <button style={smallToggleBtn(viewMode === "cumulative")} onClick={() => setViewMode("cumulative")}>Cumulative</button>
            </div>
          </div>

          <div style={rightControls}>
            <input
              placeholder="AI prompt (e.g. summarize top cohorts)"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              style={aiInput}
              aria-label="AI prompt"
            />
            <button
              style={exportBtn}
              onClick={() => {
                if (aiPrompt && aiPrompt.length > 0) {
                  alert("AI prompt noted (no backend connected). Exporting table now.");
                }
                exportCSV();
              }}
            >
              <svg width={isMobile ? 12 : 14} height={isMobile ? 12 : 14} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="#002924" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 10l5-5 5 5" stroke="#002924" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 5v12" stroke="#002924" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Export
            </button>
          </div>
        </div>

        <div style={tableBox}>
          <table style={tableStyle} aria-label="Cohort table">
            <thead>
              <tr>
                <th style={thStyle}>{(() => {
                  switch (groupBy) {
                    case "year_joined": return "Year joined";
                    case "billing_country": return "Billing country";
                    case "first_product": return "First product";
                    case "first_coupon": return "First coupon";
                    default: return "Group";
                  }
                })()}</th>
                <th style={thStyle}>{viewMode === "cumulative" ? "Cumulative Orders" : "Orders"}</th>
              </tr>
            </thead>

            <tbody>
              {tableRows.map((r) => (
                <tr key={r.id}>
                  <td style={tdStyle}>{r.group}</td>
                  <td style={tdStyle}>
                    {viewMode === "cumulative" ? r.cumulative ?? r.orders : r.orders}
                  </td>
                </tr>
              ))}

              {/* totals row */}
              <tr>
                <td style={{ ...tdStyle, fontWeight: 800, color: "#bfefff" }}>Total</td>
                <td style={{ ...tdStyle, fontWeight: 800, color: "#bfefff" }}>
                  {(() => {
                    if (viewMode === "cumulative") {
                      const last = tableRows.length ? tableRows[tableRows.length - 1] : null;
                      return last ? (last.cumulative ?? tableRows.reduce((s, x) => s + x.orders, 0)) : 0;
                    }
                    return tableRows.reduce((s, x) => s + x.orders, 0);
                  })()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* small footer */}
      <div style={{ marginTop: 18, color: "#9fb7d9", fontSize: isMobile ? 12 : 13 }}></div>
    </div>
  );
}