import React, { useState, useRef, useEffect, useMemo } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function RefundsPage() {
  // === date range & compare UI state (new)
  const [startDate, setStartDate] = useState("2025-08-02");
  const [endDate, setEndDate] = useState("2025-09-02");
  const [toggleDate, setToggleDate] = useState("Book Order Date");
  const [viewMode, setViewMode] = useState("Day");
  const [compareMode, setCompareMode] = useState(false);
  const [compareStart, setCompareStart] = useState("");
  const [compareEnd, setCompareEnd] = useState("");
  const [showPercent, setShowPercent] = useState(false);
  const [rangePreset, setRangePreset] = useState("Custom");

  // NEW: compact date-panel dropdown toggle
  const [showDatePanelDropdown, setShowDatePanelDropdown] = useState(false);
  const dateToggleRef = useRef(null);

  // chart refs
  const refundsChartRef = useRef(null);
  const hoursChartRef = useRef(null);

  // --- sample data maps (replace with real API data) ---
  const dataMap = useMemo(
    () => ({
      "Book Order Date": {
        Day: [200, 150, 300, 250, 400, 350],
        Week: [1200, 950, 1100, 1300],
        Month: [4000, 4200],
      },
      "Book Refunds Date": {
        Day: [50, 40, 60, 55, 80, 70],
        Week: [300, 250, 280, 310],
        Month: [1000, 1100],
      },
    }),
    []
  );

  const percentDataMap = useMemo(
    () => ({
      "Book Order Date": {
        Day: [4.5, 3.8, 6, 5.5, 8, 7],
        Week: [5, 4, 5.5, 6],
        Month: [4.8, 5.2],
      },
      "Book Refunds Date": {
        Day: [2, 1.5, 3, 2.5, 3.5, 3],
        Week: [2.5, 2, 2.8, 3],
        Month: [2.4, 2.6],
      },
    }),
    []
  );

  const labelsMap = useMemo(
    () => ({
      Day: ["Aug 2", "Aug 8", "Aug 15", "Aug 22", "Aug 29", "Sep 2"],
      Week: ["Week 1", "Week 2", "Week 3", "Week 4"],
      Month: ["Aug", "Sep"],
    }),
    []
  );

  const hoursMap = useMemo(
    () => ({
      Day: [4.5, 12, 36, 8, 48, 20], // sample hours per label
      Week: [24, 18, 36, 16],
      Month: [30, 22],
    }),
    []
  );

  // Build refunds chart data depending on toggles
  const refundsChartData = useMemo(() => {
    const values = showPercent ? percentDataMap[toggleDate][viewMode] : dataMap[toggleDate][viewMode];
    return {
      labels: labelsMap[viewMode],
      datasets: [
        {
          label: showPercent ? "Refund %" : "Refunds",
          data: values,
          borderColor: "#60A5FA",
          borderWidth: 2.5,
          tension: 0.35,
          pointRadius: 4,
          pointHoverRadius: 7,
          pointBackgroundColor: "#fff",
          pointBorderColor: "#60A5FA",
          pointBorderWidth: 2,
          fill: true,
          cubicInterpolationMode: "monotone",
        },
      ],
    };
  }, [toggleDate, viewMode, showPercent, dataMap, percentDataMap, labelsMap]);

  // Build hours chart data
  const hoursChartData = useMemo(() => {
    const values = hoursMap[viewMode];
    return {
      labels: labelsMap[viewMode],
      datasets: [
        {
          label: "Hours to Refund (median)",
          data: values,
          borderColor: "#7C3AED",
          borderWidth: 2.5,
          tension: 0.38,
          pointRadius: 4,
          pointHoverRadius: 7,
          pointBackgroundColor: "#fff",
          pointBorderColor: "#7C3AED",
          pointBorderWidth: 2,
          fill: true,
          cubicInterpolationMode: "monotone",
        },
      ],
    };
  }, [hoursMap, viewMode, labelsMap]);

  // Chart options with animation settings - smooth transitions
  const refundsOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      animation: {
        duration: 700,
        easing: "easeOutCubic",
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: "rgba(10, 15, 25, 0.95)",
          titleColor: "#e6f0ff",
          bodyColor: "#d1e8ff",
          cornerRadius: 8,
          padding: 10,
          boxPadding: 6,
          callbacks: {
            label: (context) => (showPercent ? `${context.parsed.y}%` : `£${context.parsed.y}`),
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "rgba(226, 235, 255, 0.9)", font: { weight: 500 } },
        },
        y: {
          grid: { color: "rgba(255,255,255,0.04)", drawBorder: false },
          ticks: {
            color: "rgba(226, 235, 255, 0.9)",
            beginAtZero: true,
            precision: 0,
            callback: (value) => (showPercent ? `${value}%` : `£${value}`),
          },
        },
      },
      transitions: {
        active: { animation: { duration: 350 } },
        resize: { animation: { duration: 300 } },
      },
    }),
    [showPercent]
  );

  const hoursOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      animation: {
        duration: 700,
        easing: "easeOutCubic",
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: "rgba(10, 15, 25, 0.95)",
          titleColor: "#e6f0ff",
          bodyColor: "#d1e8ff",
          cornerRadius: 8,
          padding: 10,
          boxPadding: 6,
          callbacks: {
            label: (context) => `${context.parsed.y} hrs`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "rgba(226, 235, 255, 0.9)", font: { weight: 500 } },
        },
        y: {
          grid: { color: "rgba(255,255,255,0.04)", drawBorder: false },
          ticks: {
            color: "rgba(226, 235, 255, 0.9)",
            beginAtZero: true,
            callback: (value) => `${value}h`,
          },
        },
      },
      elements: {
        line: {
          borderWidth: 2.5,
          borderJoinStyle: "round",
        },
      },
      transitions: {
        active: { animation: { duration: 350 } },
        resize: { animation: { duration: 300 } },
      },
    }),
    []
  );

  // Apply gradient and update refunds chart when chartData / options change
  useEffect(() => {
    const chart = refundsChartRef.current;
    if (!chart) return;

    const applyGradient = (c, startColor = "rgba(96,165,250,0.45)", midColor = "rgba(96,165,250,0.18)", endColor = "rgba(96,165,250,0.02)") => {
      const ctx = c.ctx;
      const ca = c.chartArea;
      if (!ctx || !ca) return false;
      const gradient = ctx.createLinearGradient(0, ca.top, 0, ca.bottom);
      gradient.addColorStop(0, startColor);
      gradient.addColorStop(0.5, midColor);
      gradient.addColorStop(1, endColor);
      c.data.datasets[0].backgroundColor = gradient;
      return true;
    };

    if (!applyGradient(chart)) {
      const id = requestAnimationFrame(() => {
        const c2 = refundsChartRef.current;
        if (!c2) return;
        applyGradient(c2);
        c2.data = refundsChartData;
        c2.options = refundsOptions;
        c2.update();
      });
      return () => cancelAnimationFrame(id);
    }

    chart.data = refundsChartData;
    chart.options = refundsOptions;
    chart.update();
  }, [refundsChartData, refundsOptions]);

  // Apply gradient and update hours chart
  useEffect(() => {
    const chart = hoursChartRef.current;
    if (!chart) return;

    const applyGradient = (c, startColor = "rgba(124,58,237,0.45)", midColor = "rgba(124,58,237,0.18)", endColor = "rgba(124,58,237,0.02)") => {
      const ctx = c.ctx;
      const ca = c.chartArea;
      if (!ctx || !ca) return false;
      const gradient = ctx.createLinearGradient(0, ca.top, 0, ca.bottom);
      gradient.addColorStop(0, startColor);
      gradient.addColorStop(0.5, midColor);
      gradient.addColorStop(1, endColor);
      c.data.datasets[0].backgroundColor = gradient;
      return true;
    };

    if (!applyGradient(chart)) {
      const id = requestAnimationFrame(() => {
        const c2 = hoursChartRef.current;
        if (!c2) return;
        applyGradient(c2);
        c2.data = hoursChartData;
        c2.options = hoursOptions;
        c2.update();
      });
      return () => cancelAnimationFrame(id);
    }

    chart.data = hoursChartData;
    chart.options = hoursOptions;
    chart.update();
  }, [hoursChartData, hoursOptions]);

  // Export chart as PNG (refunds)
  const handleExportRefunds = () => {
    const chart = refundsChartRef.current;
    if (!chart) return;
    const url = chart.toBase64Image();
    const link = document.createElement("a");
    link.href = url;
    link.download = `refunds_${toggleDate.replace(/\s+/g, "_")}_${viewMode}.png`;
    link.click();
  };

  // Export hours chart
  const handleExportHours = () => {
    const chart = hoursChartRef.current;
    if (!chart) return;
    const url = chart.toBase64Image();
    const link = document.createElement("a");
    link.href = url;
    link.download = `hours_to_refund_${viewMode}.png`;
    link.click();
  };

  // Small stats for hours chart (avg, median, pct within 24h)
  const hoursStats = useMemo(() => {
    const arr = hoursMap[viewMode].slice();
    if (!arr || arr.length === 0) return { avg: 0, median: 0, within24: 0 };
    const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
    const sorted = arr.sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    const within24 = (arr.filter((v) => v <= 24).length / arr.length) * 100;
    return { avg: Number(avg.toFixed(1)), median: Number(median.toFixed(1)), within24: Number(within24.toFixed(0)) };
  }, [hoursMap, viewMode]);

  // Quick presets for date ranges (UI only — you can wire these to fetch)
  const applyPreset = (key) => {
    setRangePreset(key);
    if (key === "Last 7 Days") {
      setStartDate("2025-08-27");
      setEndDate("2025-09-02");
    } else if (key === "Last 30 Days") {
      setStartDate("2025-08-04");
      setEndDate("2025-09-02");
    } else if (key === "Aug 2025") {
      setStartDate("2025-08-01");
      setEndDate("2025-08-31");
    } else {
      // custom
    }
  };

  // Ensure compare placeholders are set if user toggles compareMode on
  useEffect(() => {
    if (compareMode && !compareStart && !compareEnd) {
      setCompareStart("2025-07-01");
      setCompareEnd("2025-07-31");
    }
  }, [compareMode]);

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const onDoc = (e) => {
      if (dateToggleRef.current && !dateToggleRef.current.contains(e.target)) {
        setShowDatePanelDropdown(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setShowDatePanelDropdown(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="refunds-root">
      <div className="refunds-container">
        {/* Sticky Header wrapper */}
        <div className="sticky-header" style={{ position: "sticky" }}>
          {/* Top Header */}
          <div className="top-row">
            <div className="title-group">
              <h1 className="title">Refunds</h1>

              <button
                className="btn btn-ghost toggle-btn"
                onClick={() => setToggleDate(toggleDate === "Book Order Date" ? "Book Refunds Date" : "Book Order Date")}
                aria-label="Toggle date type"
              >
                <span className="toggle-label">{toggleDate}</span>
              </button>
            </div>

            <div className="controls">
              {/* COMPACT: small toggle button that opens the full date panel as a dropdown */}
              <div className="compact-date-toggle" ref={dateToggleRef}>
                <button
                  className="btn btn-ghost compact-btn"
                  onClick={() => setShowDatePanelDropdown((s) => !s)}
                  aria-expanded={showDatePanelDropdown}
                  aria-haspopup="dialog"
                >
                  <div className="compact-line" title={`${rangePreset} ${startDate} - ${endDate}`}>
                    <strong style={{ marginRight: 8 }}>{rangePreset}</strong>
                    <span className="muted-small">{new Date(startDate).toLocaleDateString()} — {new Date(endDate).toLocaleDateString()}</span>
                  </div>
                  <div className="chev">{showDatePanelDropdown ? "▲" : "▼"}</div>
                </button>

                {/* Dropdown with the full date-panel (same markup/functionality as before) */}
                {showDatePanelDropdown && (
                  <div className="date-panel-dropdown" role="dialog" aria-label="Date range panel">
                    <div className={`date-panel ${compareMode ? "compare" : ""}`}>
                      <div className="presets">
                        {["Last 7 Days", "Last 30 Days", "Aug 2025", "Custom"].map((p) => (
                          <button
                            key={p}
                            className={`chip ${rangePreset === p ? "active" : ""}`}
                            onClick={() => applyPreset(p)}
                            aria-pressed={rangePreset === p}
                          >
                            {p}
                          </button>
                        ))}
                      </div>

                      <div className={`range-row ${compareMode ? "with-compare" : ""}`}>
                        <div className="range-single">
                          <label className="sr-only">Start date</label>
                          <input
                            className="date-input-modern"
                            type="date"
                            value={startDate}
                            onChange={(e) => { setStartDate(e.target.value); setRangePreset("Custom"); }}
                            aria-label="Start date"
                          />
                          <span className="range-sep">—</span>
                          <label className="sr-only">End date</label>
                          <input
                            className="date-input-modern"
                            type="date"
                            value={endDate}
                            onChange={(e) => { setEndDate(e.target.value); setRangePreset("Custom"); }}
                            aria-label="End date"
                          />
                        </div>

                        <div className={`compare-toggle ${compareMode ? "open" : ""}`}>
                          <div
                            className={`compare-button btn btn-ghost ${compareMode ? "active" : ""}`}
                            role="button"
                            tabIndex={0}
                            onClick={() => setCompareMode((s) => !s)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setCompareMode((s) => !s);
                              }
                            }}
                            aria-pressed={compareMode}
                          >
                            <span className="compare-label">{compareMode ? "Single" : "Compare"}</span>

                            <div className={`compare-panel ${compareMode ? "slide-in" : "slide-out"}`} aria-hidden={!compareMode}>
                              <div className="compare-row">
                                <input
                                  className="date-input-modern"
                                  type="date"
                                  value={compareStart}
                                  onChange={(e) => setCompareStart(e.target.value)}
                                  aria-label="Compare start date"
                                />
                                <span className="to-text">to</span>
                                <input
                                  className="date-input-modern"
                                  type="date"
                                  value={compareEnd}
                                  onChange={(e) => setCompareEnd(e.target.value)}
                                  aria-label="Compare end date"
                                />
                              </div>
                              <div className="compare-hint">Compare another period for trend context</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="spacer" />

              {/* NOTE: Header Day/Week/Month toggle removed as requested */}

            </div>
          </div>
        </div>

        {/* Move the descriptive sentence out of the sticky header and into the page */}
        <div className="page-subtitle card small-animate">
          <p>
            This report looks at refunds made for successful orders created between{" "}
            <strong>{new Date(startDate).toLocaleDateString()}</strong> and{" "}
            <strong>{new Date(endDate).toLocaleDateString()}</strong>.
            {compareMode && compareStart && compareEnd ? (
              <span className="muted"> Comparing to {new Date(compareStart).toLocaleDateString()} — {new Date(compareEnd).toLocaleDateString()}.</span>
            ) : null}
          </p>
        </div>

        {/* Chart + Stats */}
        <div className="charts-grid">
          {/* Main Chart Section */}
          <div className="main-chart card animate-card">
            <div className="card-header">
              <h2 className="card-title">Refunds</h2>

              <div className="card-actions">
                <button className="btn btn-sm" onClick={handleExportRefunds}>Export</button>

                <button
                  className={`btn btn-sm ${showPercent ? "active" : ""}`}
                  onClick={() => setShowPercent((s) => !s)}
                >
                  View Refunds %
                </button>

                <div className="mode-switch">
                  {["Day", "Week", "Month"].map((mode) => (
                    <button
                      key={mode}
                      className={`btn btn-mode ${viewMode === mode ? "active" : ""}`}
                      onClick={() => setViewMode(mode)}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="chart-wrapper refunds-chart">
              <Line ref={refundsChartRef} data={refundsChartData} options={refundsOptions} />
            </div>
          </div>

          {/* Stats Box */}
          <div className="stats-box card animate-card">
            <h3 className="stats-title">From the orders made in this period</h3>

            <div className="stats-grid">
              <div className="stat">
                <p className="stat-value">£120</p>
                <p className="stat-change positive">+5%</p>
                <span className="stat-label">Refunded</span>
              </div>

              <div className="stat">
                <p className="stat-value">3</p>
                <p className="stat-change negative">-2%</p>
                <span className="stat-label">Refunds</span>
              </div>

              <div className="stat">
                <p className="stat-value">£50</p>
                <span className="stat-label">Average Amount</span>
              </div>

              <div className="stat">
                <p className="stat-value">2</p>
                <span className="stat-label">Average Items</span>
              </div>

              <div className="stat">
                <p className="stat-value">4.5%</p>
                <p className="stat-change positive">+1%</p>
                <span className="stat-label">Refund Rate</span>
              </div>

              <div className="stat">
                <p className="stat-value">1.2%</p>
                <p className="stat-change negative">-0.5%</p>
                <span className="stat-label">% of Sales</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hours to Refund section */}
        <div className="hours-grid">
          <div className="hours-chart card animate-card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Hours to Refund</h2>
                <p className="card-sub">Time elapsed between order creation and refund (median)</p>
              </div>

              <div className="card-actions">
                <button className="btn btn-sm" onClick={handleExportHours}>Export</button>
                <div className="mode-switch">
                  {["Day", "Week", "Month"].map((mode) => (
                    <button
                      key={`hours-${mode}`}
                      className={`btn btn-mode ${viewMode === mode ? "active purple" : ""}`}
                      onClick={() => setViewMode(mode)}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="chart-wrapper hours-chart">
              <Line ref={hoursChartRef} data={hoursChartData} options={hoursOptions} />
            </div>
          </div>

          <div className="hours-stats card animate-card">
            <h3 className="stats-title">Hours Summary ({viewMode})</h3>

            <div className="hours-stats-grid">
              <div className="small-card">
                <p className="small-label">Avg Hours</p>
                <p className="small-value">{hoursStats.avg}h</p>
              </div>

              <div className="small-card">
                <p className="small-label">Median</p>
                <p className="small-value">{hoursStats.median}h</p>
              </div>

              <div className="progress-card">
                <p className="small-label">Refunds within 24 hours</p>
                <div className="progress-row">
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${hoursStats.within24}%` }}
                    />
                  </div>
                  <div className="progress-value">{hoursStats.within24}%</div>
                </div>
              </div>

              <div className="note">
                <p>
                  These numbers are based on sample data. Replace <code>hoursMap</code> with your real dataset (hours between order created and refund date) for accurate results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS */}
      <style>{`
        :root{
          --bg:#041428;
          --card-bg: rgba(255,255,255,0.02);
          --muted: rgba(230,240,255,0.8);
          --accent: #60A5FA;
          --purple: #7C3AED;
          --text: #E6F0FF;
        }

        /* Make the whole page full-bleed: remove outer side gaps */
        html, body, #root { height: 100%; }
        .refunds-root{
          min-height:100vh;
          background: var(--bg);
          color: var(--text);
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
          padding: 0;
        }

        /* Full-width container (no max-width or centered margin) */
        .refunds-container{
          width: 100%;
          max-width: none;
          margin: 0;
          box-sizing: border-box;
          padding: 18px;
        }

        /* Sticky header: stays at top while scrolling */
        .sticky-header{
          position: sticky;
          top: 0;
          z-index: 60;
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          background: linear-gradient(to bottom, rgba(4,20,40,0.98), rgba(4,20,40,0.92));
          padding: 12px 18px;
          border-bottom: 1px solid rgba(255,255,255,0.03);
          margin-bottom: 8px;
        }

        .top-row{
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:12px;
          flex-wrap:wrap;
        }
        .title-group{
          display:flex;
          gap:14px;
          align-items:center;
        }
        .title{
          font-size:24px;
          margin:0;
          font-weight:700;
        }
        .btn{
          padding:6px 12px;
          border-radius:8px;
          border:1px solid rgba(255,255,255,0.06);
          background: transparent;
          color:var(--text);
          cursor:pointer;
          font-weight:600;
          transition: transform .12s ease, background .12s ease, box-shadow .12s ease;
        }
        .btn:hover{ transform: translateY(-2px); box-shadow: 0 8px 20px rgba(2,6,23,0.6); }
        .btn:active{ transform: translateY(1px); }
        .btn-ghost{
          background: rgba(255,255,255,0.03);
        }
        .toggle-btn{
          padding:8px 14px;
          box-shadow: 0 6px 18px rgba(2,6,23,0.45);
        }

        .controls{
          display:flex;
          gap:8px;
          align-items:center;
          flex-wrap:wrap;
        }

        /* Modern date panel (kept for dropdown) */
        .date-panel{
          display:flex;
          flex-direction:column;
          gap:8px;
          min-width:320px;
        }
        .presets{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
        .chip{
          padding:6px 10px;
          border-radius:999px;
          border:1px solid rgba(255,255,255,0.04);
          background: transparent;
          color: var(--muted);
          font-weight:600;
          cursor:pointer;
          transition: all .14s ease;
        }
        .chip.active{
          background: linear-gradient(90deg, rgba(96,165,250,0.12), rgba(124,58,237,0.08));
          color: #DFF4FF;
          border-color: rgba(96,165,250,0.22);
          transform: translateY(-2px);
          box-shadow: 0 8px 18px rgba(2,6,23,0.5);
        }

        .range-row{ display:flex; gap:10px; align-items:center; }
        .range-single{ display:flex; gap:8px; align-items:center; background: rgba(255,255,255,0.01); padding:8px; border-radius:10px; border:1px solid rgba(255,255,255,0.02); }
        .date-input-modern{
          padding:8px 10px;
          border-radius:8px;
          border:1px solid rgba(255,255,255,0.04);
          background-color: rgba(255,255,255,0.02);
          color:var(--text);
          font-weight:600;
          outline: none;
          transition: box-shadow .12s ease, border-color .12s ease;
        }
        .date-input-modern:focus{ box-shadow: 0 6px 18px rgba(2,6,23,0.45); border-color: rgba(96,165,250,0.85); }

        .range-sep{ color: rgba(230,240,255,0.6); font-weight:700; }

        .compare-toggle{ display:flex; align-items:center; gap:8px; position:relative; }
        /* New: make compare-button positioned so the panel can be absolutely placed relative to it */
        .compare-button{
          position:relative;
          display:inline-flex;
          align-items:center;
          gap:8px;
          cursor:pointer;
        }
        .compare-panel{
          position:absolute;
          right:0;
          top:44px;
          width:280px;
          padding:10px;
          border-radius:10px;
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border: 1px solid rgba(255,255,255,0.03);
          box-shadow: 0 18px 40px rgba(2,6,23,0.6);
          transform-origin: top right;
          opacity:0;
          pointer-events:none;
          transform: translateY(-6px) scale(0.98);
          transition: all .18s cubic-bezier(.2,.9,.2,1);
          z-index: 80;
        }
        .compare-panel.slide-in{ opacity:1; pointer-events:auto; transform: translateY(0) scale(1); }
        .compare-hint{ color: var(--muted); margin-top:8px; font-size:12px; }

        .sr-only{ position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }

        .spacer{ width:8px; }

        .header-actions{ display:flex; align-items:center; gap:8px; }

        .mode-switch{ display:flex; gap:6px; align-items:center; }
        .btn-mode{ padding:6px 10px; border-radius:8px; border:1px solid rgba(255,255,255,0.04); background: transparent; color: rgba(230,240,255,0.9); font-weight:600; }
        .btn-mode.active{ border:1px solid rgba(96,165,250,0.9); background: rgba(96,165,250,0.12); color:#DFF4FF; }
        .btn-mode.active.purple{ border:1px solid rgba(124,58,237,0.95); background: rgba(124,58,237,0.12); color:#F3E8FF; }

        /* Page subtitle moved out of header */
        .page-subtitle{
          margin: 10px 0 18px 0;
          padding:12px 16px;
          border-radius:10px;
          background: linear-gradient(90deg, rgba(96,165,250,0.04), rgba(124,58,237,0.02));
          color: var(--muted);
          border:1px solid rgba(255,255,255,0.02);
          box-shadow: 0 10px 26px rgba(2,6,23,0.45);
        }
        .page-subtitle strong{ color: #DFF4FF; }

        .charts-grid{
          display:grid;
          grid-template-columns: 1fr 360px;
          gap:20px;
          align-items:start;
        }
        .card{
          background: var(--card-bg);
          border-radius:12px;
          padding:18px;
          box-shadow: 0 10px 30px rgba(2,6,23,0.6);
          overflow:visible;
        }
        .animate-card{ will-change: transform, opacity; animation: floatIn .36s cubic-bezier(.2,.9,.2,1) both; }
        @keyframes floatIn {
          from { opacity: 0; transform: translateY(6px) scale(.997); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .main-chart{ min-width: 280px; }
        .card-header{
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:10px;
          margin-bottom:12px;
          flex-wrap:wrap;
        }
        .card-title{ margin:0; font-size:18px; font-weight:600; color:var(--text); }
        .card-sub{ margin:6px 0 0 0; color:var(--muted); font-size:13px; }

        .card-actions{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
        .btn-sm{ padding:6px 10px; font-size:13px; }
        .chart-wrapper{ height:320px; }

        .stats-box{ max-width:420px; display:grid; grid-template-columns: 1fr 1fr; gap:12px; align-items:start; max-height:300px; min-height:220px; overflow:hidden; }

        .stats-title{ grid-column:span 2; margin:0; font-size:15px; font-weight:700; }

        .stats-grid{ display:grid; grid-template-columns: 1fr 1fr; gap:12px; width:100%; }

        .stat{ padding:6px 0; }
        .stat-value{ margin:2px 0 6px 0; font-size:14px; color:#BFF0D6; }
        .stat-change{ margin:0 0 6px 0; font-weight:700; }
        .stat-change.positive{ color:#8EE7A7; }
        .stat-change.negative{ color:#FF9B9B; }
        .stat-label{ font-size:13px; color: var(--muted); }

        /* Hours grid */
        .hours-grid{ margin-top:24px; display:grid; grid-template-columns: 1fr 360px; gap:20px; align-items:start; }

        .hours-chart .chart-wrapper{ height:260px; }
        .hours-stats{ padding:16px; display:flex; flex-direction:column; gap:12px; background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.015)); }

        .hours-stats-grid{ display:flex; flex-direction:column; gap:12px; }
        .small-card{ background: rgba(255,255,255,0.02); border-radius:10px; padding:12px; }
        .small-label{ margin:0 0 6px 0; color:#BFF0D6; font-size:13px; }
        .small-value{ margin:0; font-weight:700; font-size:18px; }

        .progress-card{ background: rgba(255,255,255,0.02); border-radius:10px; padding:12px; }
        .progress-row{ display:flex; align-items:center; gap:12px; }
        .progress-track{ flex:1; height:10px; background: rgba(255,255,255,0.04); border-radius:999px; overflow:hidden; }
        .progress-fill{ height:100%; background: linear-gradient(90deg,#7C3AED,#60A5FA); border-radius:999px; transition: width .48s cubic-bezier(.2,.9,.2,1); }

        .progress-value{ min-width:42px; text-align:right; font-weight:700; }

        .note{ color: rgba(230,240,255,0.75); font-size:13px; }

        /* Compact date-toggle button styles */
        .compact-date-toggle{ position:relative; display:flex; align-items:center; }
        .compact-btn{ display:inline-flex; align-items:center; gap:12px; padding:8px 12px; border-radius:10px; min-width:220px; justify-content:space-between; }
        .compact-line{ display:flex; flex-direction:column; align-items:flex-start; text-align:left; }
        .muted-small{ color: var(--muted); font-weight:600; font-size:12px; }
        .chev{ font-size:12px; color: var(--muted); }

        .date-panel-dropdown{
          position:absolute;
          top:46px;
          right:0;
          width:560px;
          max-width:calc(100vw - 32px);
          z-index:90;
          padding:12px;
          border-radius:12px;
          background: linear-gradient(180deg, rgba(4,20,40,0.98), rgba(4,20,40,0.96));
          border: 1px solid rgba(255,255,255,0.03);
          box-shadow: 0 20px 60px rgba(2,6,23,0.65);
          transform-origin: top right;
          animation: popDown .16s cubic-bezier(.2,.9,.2,1);
        }
        @keyframes popDown {
          from { opacity:0; transform: translateY(-6px) scale(.995); }
          to { opacity:1; transform: translateY(0) scale(1); }
        }

        /* Responsive rules */
        @media (max-width: 1024px){
          .charts-grid{ grid-template-columns: 1fr 340px; }
          .hours-grid{ grid-template-columns: 1fr 340px; }
          .chart-wrapper{ height:300px; }
          .hours-chart .chart-wrapper{ height:240px; }
          .date-panel{ min-width:260px; }
          .date-panel-dropdown{ width: 520px; right: 0; }
        }

        @media (max-width: 768px){
          .refunds-container{ padding: 12px; }
          .top-row{ align-items:flex-start; }
          .controls{ width:100%; justify-content:space-between; }
          .date-input-modern{ width: 140px; }
          .charts-grid{ grid-template-columns: 1fr; }
          .stats-box{ grid-template-columns: 1fr 1fr; max-width:100%; margin-top:12px; }
          .chart-wrapper{ height:220px; }
          .hours-chart .chart-wrapper{ height:200px; }
          .hours-grid{ grid-template-columns: 1fr; }
          .hours-stats{ order:2; margin-top:8px; }
          .main-chart, .stats-box, .hours-chart, .hours-stats{ padding:12px; }
          .card-header{ gap:8px; }
          .mode-switch{ gap:4px; }
          .btn{ padding:6px 8px; font-size:13px; }
          .btn-mode{ padding:6px 8px; font-size:13px; }
          .title{ font-size:20px; }
          .page-subtitle{ font-size:13px; padding:10px; }
          .date-panel-dropdown{ right: 6px; left: 6px; width: auto; top:54px; }
        }

        @media (max-width: 420px){
          .date-input-modern{ width:100%; }
          .controls{ flex-direction:column; align-items:flex-end; gap:6px; }
          .title{ font-size:18px; }
          .chart-wrapper{ height:180px; }
          .hours-chart .chart-wrapper{ height:160px; }
          .stats-box{ grid-template-columns: 1fr; }
          .compare-panel{ right: auto; left:0; top:60px; width:100%; }
          .presets{ gap:6px; }
          .date-panel-dropdown{ top:60px; left:6px; right:6px; width:auto; }
        }
      `}</style>
    </div>
  );
}