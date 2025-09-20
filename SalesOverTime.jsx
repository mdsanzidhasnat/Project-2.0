import React, { useState, useMemo, useEffect } from "react";

// SalesOverTime.jsx
// Single-file React component using inline styles only (no external CSS).
// Responsive: uses a resize listener to adapt inline styles for mobile/tablet.
// File title shown on the page: Sales Over Time
// Updated from OrdersOverTime: sales-oriented data, currency formatting, refreshed colors
// NOTE: dropdown options updated to: month joined, billing country, first products, first coupon
// UPDATE: header + compare calendar made sticky

export default function SalesOverTime() {
  const [showCompare, setShowCompare] = useState(false);
  const [compareRange, setCompareRange] = useState({ from: "2024-01-01", to: "2024-12-31" });

  // New states for table controls
  const [period, setPeriod] = useState("month"); // month | week | year
  // UPDATED: default groupBy set to month_joined and options changed below
  const [groupBy, setGroupBy] = useState("month_joined"); // month_joined | billing_country | first_products | first_coupon
  const [viewMode, setViewMode] = useState("total"); // total | cumulative
  const [aiPrompt, setAiPrompt] = useState("");

  // Responsive flag
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" ? window.innerWidth <= 640 : false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Sales base numbers (representative revenue per cohort year in USD)
  const baseSales = [5200, 2800, 960, 360, 120];

  // Build cohort data that changes with `period` so chart updates
  const cohortData = useMemo(() => {
    let multiplier = 1;
    let labelPrefix = "Y";
    if (period === "week") {
      multiplier = 0.18;
      labelPrefix = "W";
    } else if (period === "month") {
      multiplier = 1;
      labelPrefix = "M";
    } else if (period === "year") {
      multiplier = 12;
      labelPrefix = "Y";
    }

    const values = baseSales.map((v) => Math.max(0, Math.round(v * multiplier)));
    const labels = values.map((_, i) => `${labelPrefix}${i}`);
    const total = values.reduce((s, x) => s + x, 0);
    const avg = values.length ? Math.round(total / values.length) : 0;

    return { labels, values, total, avg };
  }, [period]);

  // Build sample table rows from cohortData (mock grouping)
  const tableRows = useMemo(() => {
    const base = cohortData.values;
    const rows = cohortData.labels.map((label, idx) => {
      const revenue = Math.round(base[idx]);
      return {
        id: idx,
        group: (() => {
          switch (groupBy) {
            // UPDATED mapping for new dropdown values
            case "month_joined":
              return label.replace(/^./, (m) => (m === "W" ? "Joined W" : m === "M" ? "Joined M" : "Joined Y"));
            case "billing_country":
              return ["United States", "United Kingdom", "India", "Canada", "Other"][idx % 5];
            case "first_products":
              return ["Product A", "Product B", "Product C", "Product D", "Product E"][idx % 5];
            case "first_coupon":
              return ["NONE", "LAUNCH20", "SUMMER25", "FLASH", "VIP"][idx % 5];
            default:
              return label;
          }
        })(),
        revenue,
      };
    });

    if (viewMode === "cumulative") {
      let running = 0;
      return rows.map((r) => {
        running += r.revenue;
        return { ...r, cumulative: running };
      });
    }

    return rows.map((r) => ({ ...r, cumulative: null }));
  }, [cohortData, groupBy, viewMode]);

  // CSV export
  function exportCSV() {
    const headers = [
      groupBy === "month_joined" ? "Month joined" : groupBy === "billing_country" ? "Billing country" : groupBy === "first_products" ? "First product" : "First coupon",
      viewMode === "cumulative" ? "Cumulative Revenue (USD)" : "Revenue (USD)",
    ];

    const rows = tableRows.map((r) => [r.group, viewMode === "cumulative" ? r.cumulative ?? r.revenue : r.revenue]);
    const csv = [headers.join(","), ...rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safeName = `sales_table_${period}_${groupBy}_${viewMode}.csv`;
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

  // Currency formatter
  const money = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  // Base inline styles (can be adjusted per breakpoint using isMobile)
  const page = {
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    color: "#0f172a",
    padding: isMobile ? 12 : 20,
    background: "linear-gradient(180deg,#0b1220 0%, #051018 60%)",
    minHeight: "100vh",
    boxSizing: "border-box",
  };

  const stickyHeader = {
    position: "sticky",
    top: isMobile ? 8 : 12,
    zIndex: 60,
    background: "linear-gradient(180deg,#0b1220 0%, #051018 60%)", // match page background for seamless look
    paddingTop: isMobile ? 6 : 10,
    paddingBottom: isMobile ? 6 : 10,
    borderBottom: "1px solid rgba(255,255,255,0.04)",
    backdropFilter: "blur(6px)",
    // ensure sticky header doesn't squash content by keeping full width
    width: "100%",
  };

  const headerRow = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 0, // moved spacing into stickyHeader
    flexWrap: "wrap",
  };

  const leftHeader = {
    display: "flex",
    alignItems: "center",
    gap: 12,
  };

  const pageTitle = {
    fontSize: isMobile ? 16 : 20,
    fontWeight: 800,
    color: "#f8fafc",
    letterSpacing: -0.2,
  };

  const controlGroup = {
    display: "flex",
    gap: 8,
    alignItems: "center",
  };

  const btn = {
    background: "#f97316",
    color: "white",
    padding: isMobile ? "7px 10px" : "8px 12px",
    borderRadius: 8,
    border: "none",
    boxShadow: "0 8px 28px rgba(249,115,22,0.12)",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: isMobile ? 13 : 14,
  };

  const secondaryBtn = {
    background: "rgba(255,255,255,0.06)",
    color: "#f8fafc",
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
    marginTop: 12, // ensure content doesn't hide behind sticky header
  };

  // LEFT & RIGHT panels updated to teal/amber gradient feel
  const leftPanel = {
    flex: isMobile ? "1 1 100%" : "1 1 480px",
    minWidth: 0,
    maxWidth: isMobile ? "100%" : "50%",
    background: "linear-gradient(180deg,#042f2f 0%, #021617 100%)",
    borderRadius: 12,
    padding: isMobile ? 12 : 18,
    boxShadow: "0 8px 24px rgba(2,6,23,0.45)",
    color: "#e6f3ff",
  };

  const rightPanel = {
    flex: isMobile ? "1 1 100%" : "1 1 480px",
    minWidth: 0,
    maxWidth: isMobile ? "100%" : "50%",
    background: "linear-gradient(180deg,#3a1f05 0%, #081018 100%)",
    borderRadius: 12,
    padding: isMobile ? 12 : 18,
    boxShadow: "0 8px 24px rgba(2,6,23,0.45)",
    color: "#fff8f1",
  };

  const sectionTitle = {
    fontSize: isMobile ? 16 : 18,
    fontWeight: 800,
    marginBottom: 8,
    color: "#f8fafc",
  };

  const sectionSub = {
    color: "#cbd5e1",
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
    background: "linear-gradient(180deg,#062e2e,#021314)",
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
    color: "#ffedd5",
  };

  const statLabel = {
    fontSize: isMobile ? 12 : 12,
    color: "#ffd8a8",
    fontWeight: 700,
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
    color: "#fff8f1",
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
    background: active ? "linear-gradient(180deg,#fb923c,#f97316)" : "transparent",
    color: active ? "#1a0b00" : "#fff8f1",
    fontWeight: 700,
  });

  // Dropdown with darker background per request (adjusted to an even darker gradient)
  const selectStyle = {
    padding: isMobile ? "7px 10px" : "8px 12px",
    borderRadius: 8,
    background: "linear-gradient(180deg,#021014,#000b0b)",
    color: "#fff8f1",
    border: "1px solid rgba(255,255,255,0.06)",
    fontWeight: 700,
    appearance: "none",
    WebkitAppearance: "none",
    MozAppearance: "none",
    minWidth: isMobile ? 140 : 200,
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
    color: "#fff8f1",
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
    background: "linear-gradient(180deg,#071821,#021012)",
    borderRadius: 10,
    padding: isMobile ? 8 : 12,
    boxShadow: "0 6px 18px rgba(2,6,23,0.5)",
    color: "#f8fafc",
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
    color: "#ffdba8",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
    fontWeight: 800,
  };

  const tdStyle = {
    padding: isMobile ? "8px 10px" : "10px 12px",
    fontSize: isMobile ? 13 : 13,
    color: "#fff8f1",
    borderBottom: "1px solid rgba(255,255,255,0.03)",
  };

  // Chart sizing variables (responsive)
  const innerWidth = isMobile ? 340 : 512;
  const innerHeight = isMobile ? 140 : 220;
  const viewBoxWidth = innerWidth + 48; // preserves side offsets used in drawing
  const viewBoxHeight = innerHeight + 40;

  return (
    <div style={page}>
      {/* Sticky header block (contains headerRow + optional compare calendar) */}
      <div style={stickyHeader}>
        <div style={headerRow}>
          <div style={leftHeader}>
            <div style={pageTitle}>Sales Over Time</div>
            <div style={controlGroup}>
              <button
                style={secondaryBtn}
                onClick={() => alert("Segment customers - wire up your logic here")}
              >
                <svg width={isMobile ? 14 : 16} height={isMobile ? 14 : 16} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 5h18M6 12h12M10 19h4" stroke="#fff8f1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span style={{ fontWeight: 700, fontSize: isMobile ? 13 : 14 }}>Segment customers</span>
              </button>

              <button style={btn} onClick={() => alert("Apply sales filters - implement API call")}>Apply filters</button>
            </div>
          </div>

          <div style={{ display: "flex", gap: isMobile ? 8 : 10, alignItems: "center" }}>
            <div style={{ textAlign: "right", color: "#cfe8ef", fontSize: isMobile ? 12 : 13 }}>Compare</div>
            <div>
              <button
                style={secondaryBtn}
                onClick={() => setShowCompare((s) => !s)}
                aria-expanded={showCompare}
              >
                <svg width={isMobile ? 14 : 16} height={isMobile ? 14 : 16} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="4" width="6" height="6" rx="1" stroke="#fff8f1" strokeWidth="1.3" />
                  <rect x="15" y="4" width="6" height="6" rx="1" stroke="#fff8f1" strokeWidth="1.3" />
                  <rect x="3" y="14" width="6" height="6" rx="1" stroke="#fff8f1" strokeWidth="1.3" />
                  <rect x="15" y="14" width="6" height="6" rx="1" stroke="#fff8f1" strokeWidth="1.3" />
                </svg>
                <span style={{ fontWeight: 700, fontSize: isMobile ? 13 : 14 }}>{showCompare ? "Hide calendar" : "Compare calendar"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* compare calendar box (simple custom UI using date inputs) */}
        {showCompare && (
          <div style={{ marginTop: 10, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <label style={{ fontSize: isMobile ? 13 : 13, color: "#f8fafc" }}>From</label>
              <input
                type="date"
                value={compareRange.from}
                onChange={(e) => setCompareRange((r) => ({ ...r, from: e.target.value }))}
                style={{ padding: isMobile ? 8 : 8, borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", color: "#f8fafc" }}
              />
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <label style={{ fontSize: isMobile ? 13 : 13, color: "#f8fafc" }}>To</label>
              <input
                type="date"
                value={compareRange.to}
                onChange={(e) => setCompareRange((r) => ({ ...r, to: e.target.value }))}
                style={{ padding: isMobile ? 8 : 8, borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", color: "#f8fafc" }}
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
      </div>

      <div style={contentWrap}>
        {/* left 50% / full width content */}
        <div style={leftPanel}>
          <div style={sectionTitle}>Sales summary</div>
          <div style={sectionSub}>
            This report shows cohort revenue over time — helpful to understand retention, reorders and revenue decay.
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "center", flexDirection: "column" }}>
            <div style={{ width: "100%" }}>
              <div style={{ color: "#ffdba8", fontSize: isMobile ? 13 : 13, marginBottom: 8 }}>Cohort KPIs</div>
              <div style={cardGrid}>
                <div style={statCard}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={statLabel}>Total revenue</div>
                    <div style={{ fontSize: 12, color: "#ffdba8", fontWeight: 800 }}>{money(cohortData.total)}</div>
                  </div>
                  <div style={statNumber}>{money(cohortData.total)}</div>
                  <div style={{ fontSize: 12, color: "#cbd5e1" }}>USD</div>
                </div>

                <div style={statCard}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={statLabel}>Average cohort</div>
                    <div style={{ fontSize: 12, color: "#cbd5e1", fontWeight: 700 }}>{money(cohortData.avg)}</div>
                  </div>
                  <div style={statNumber}>{money(cohortData.avg)}</div>
                  <div style={{ fontSize: 12, color: "#cbd5e1" }}>Per bucket</div>
                </div>

                <div style={statCard}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={statLabel}>Avg order value</div>
                    <div style={{ fontSize: 12, color: "#cbd5e1", fontWeight: 700 }}>{money(Math.round(cohortData.total / (cohortData.labels.length || 1)))}</div>
                  </div>
                  <div style={statNumber}>{money(Math.round(cohortData.total / (cohortData.labels.length || 1)))}</div>
                  <div style={{ fontSize: 12, color: "#cbd5e1" }}>Estimate</div>
                </div>

                <div style={statCard}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={statLabel}>Returning rate</div>
                    <div style={{ fontSize: 12, color: "#ffdba8", fontWeight: 800 }}>+22%</div>
                  </div>
                  <div style={statNumber}>22%</div>
                  <div style={{ fontSize: 12, color: "#cbd5e1" }}>Estimated</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* right 50% / full width content */}
        <div style={rightPanel}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <div style={{ fontSize: isMobile ? 15 : 16, fontWeight: 800 }}>Revenue by cohort — follow-up periods</div>
            <div style={{ fontSize: isMobile ? 12 : 12, color: "#ffdba8" }}>Cohort behaviour overview</div>
          </div>

          <div style={chartBox}>
            {/* Simple responsive SVG line chart built with inline values (no libs) */}
            <svg viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`} width="100%" height="100%" preserveAspectRatio="none" aria-hidden>
              {/* background gradient for area */}
              <defs>
                <linearGradient id="g1b" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ffedd5" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#3b1000" stopOpacity="0.08" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width={viewBoxWidth} height={viewBoxHeight} rx="10" fill="transparent" />

              {/* horizontal grid lines */}
              {[0, 1, 2, 3, 4].map((i) => {
                const y = 20 + (i * innerHeight) / 4;
                return <line key={i} x1={24} y1={y} x2={24 + innerWidth} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth={1} />;
              })}

              {/* area under line */}
              <path d={`${buildPath(cohortData.values, innerWidth, innerHeight, 24)} L ${24 + innerWidth} ${20 + innerHeight} L 24 ${20 + innerHeight} Z`} fill="url(#g1b)" opacity={0.95} />

              {/* actual line */}
              <path d={buildPath(cohortData.values, innerWidth, innerHeight, 24)} stroke="#fb923c" strokeWidth={isMobile ? 2.5 : 3} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(24,20)`} />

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
                    <circle cx={x} cy={y} r={isMobile ? 4.5 : 5} fill="#fff8f1" stroke="#fb923c" strokeWidth={2} />
                    <text x={x} y={y - (isMobile ? 9 : 10)} fontSize={isMobile ? 10 : 11} fill="#fff8f1" textAnchor="middle" fontWeight={700}>{money(v)}</text>
                  </g>
                );
              })}

              {/* labels */}
              {cohortData.labels.map((lab, i) => {
                const stepX = (innerWidth - 24 * 2) / (cohortData.labels.length - 1 || 1);
                const x = 24 + (24 + i * stepX);
                return (
                  <text key={i} x={x} y={20 + innerHeight + (isMobile ? 18 : 25)} textAnchor="middle" fontSize={isMobile ? 10 : 11} fill="#ffdba8">
                    {lab}
                  </text>
                );
              })}
            </svg>
          </div>

          <div style={legend}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: "#fb923c", display: "inline-block" }} />
              <div style={{ fontSize: isMobile ? 12 : 13, color: "#fff8f1" }}>Cohort revenue</div>
            </div>

            <div style={{ marginLeft: "auto", color: "#ffdba8", fontSize: isMobile ? 12 : 13 }}>Range: {compareRange.from} → {compareRange.to}</div>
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

            {/* Dropdown (UPDATED: new options) */}
            <select value={groupBy} onChange={(e) => setGroupBy(e.target.value)} style={selectStyle} aria-label="Group by">
              <option value="month_joined">Month joined</option>
              <option value="billing_country">Billing country</option>
              <option value="first_products">First products</option>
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
              placeholder="AI prompt (e.g. highlight top revenue buckets)"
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
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="#1a0b00" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 10l5-5 5 5" stroke="#1a0b00" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 5v12" stroke="#1a0b00" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Export
            </button>
          </div>
        </div>

        <div style={tableBox}>
          <table style={tableStyle} aria-label="Cohort revenue table">
            <thead>
              <tr>
                <th style={thStyle}>{(() => {
                  switch (groupBy) {
                    case "month_joined": return "Month joined";
                    case "billing_country": return "Billing country";
                    case "first_products": return "First product";
                    case "first_coupon": return "First coupon";
                    default: return "Group";
                  }
                })()}</th>
                <th style={thStyle}>{viewMode === "cumulative" ? "Cumulative revenue (USD)" : "Revenue (USD)"}</th>
              </tr>
            </thead>

            <tbody>
              {tableRows.map((r) => (
                <tr key={r.id}>
                  <td style={tdStyle}>{r.group}</td>
                  <td style={tdStyle}>{viewMode === "cumulative" ? (r.cumulative ?? r.revenue).toLocaleString() : r.revenue.toLocaleString()}</td>
                </tr>
              ))}

              {/* totals row */}
              <tr>
                <td style={{ ...tdStyle, fontWeight: 800, color: "#ffdba8" }}>Total</td>
                <td style={{ ...tdStyle, fontWeight: 800, color: "#ffdba8" }}>
                  {(() => {
                    if (viewMode === "cumulative") {
                      const last = tableRows.length ? tableRows[tableRows.length - 1] : null;
                      return last ? (last.cumulative ?? tableRows.reduce((s, x) => s + x.revenue, 0)).toLocaleString() : 0;
                    }
                    return tableRows.reduce((s, x) => s + x.revenue, 0).toLocaleString();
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