import React, { useState, useEffect, useMemo, useRef } from "react";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import "antd/dist/reset.css";
import { Bell, TrendingUp, DollarSign, ShoppingBag, PieChart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Single-file polished Order Dashboard (fixed blank-page issue, date-compare & search)
// — updated: KPI percent/delta shown smaller and styled professionally
// — NEW: added compact filter row between header and stats (Location / Products / Status / Amount Range)

export default function OrderDashboard() {
  const [segment, setSegment] = useState("All Segments");
  const [compareOpen, setCompareOpen] = useState(false);
  const [dates, setDates] = useState([dayjs(), dayjs()]);
  const [baseChartData, setBaseChartData] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [search, setSearch] = useState("");

  // --- NEW: filter UI state
  const [openFilter, setOpenFilter] = useState(null); // "location" | "products" | "status" | "amount" | null
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectedAmountRange, setSelectedAmountRange] = useState(null);
  const [productsShowMore, setProductsShowMore] = useState(false);

  const filterRef = useRef(null);

  // generate base numeric series (deterministic-ish randomness)
  useEffect(() => {
    const data = Array.from({ length: 20 }, (_, i) =>
      Math.floor(Math.random() * 80 + 20 + (i % 5) * 6)
    );
    setBaseChartData(data);
  }, []);

  // transactions (keeps original behaviour & data structure)
  useEffect(() => {
    const sampleNames = [
      "John Doe", "Jane Smith", "Ali Khan", "Maria Garcia", "Chen Wei", "Ahmed Noor",
      "Fatima Zahra", "Liam Brown", "Noah Wilson", "Emma Davis", "Olivia Martinez",
      "Lucas Anderson", "Sophia Thomas", "Mason Taylor", "Ava Moore", "Amir Rahman",
      "Isabella Lopez", "Ethan Harris", "Maya Patel", "Hiro Tanaka", "Sana Ahmed",
      "Diego Rivera", "Zara Khan", "Mateo Gonzalez", "Priya Sharma"
    ];

    const sampleLocations = [
      "New York", "San Francisco", "Dhaka", "Madrid", "Shanghai", "Karachi", "Lahore",
      "London", "Toronto", "Berlin", "Sydney", "Dubai", "Istanbul", "Jakarta"
    ];

    const startDate = dayjs("2025-08-01");
    const items = [];
    for (let i = 0; i < 42; i++) {
      const name = sampleNames[i % sampleNames.length];
      const location = sampleLocations[i % sampleLocations.length];
      const products = Math.floor(Math.random() * 8) + 1;
      const amount = (Math.floor(Math.random() * 3900) + 50);
      const date = startDate.add(i % 60, "day").format("YYYY-MM-DD");
      const tx = {
        id: `tx_${1000 + i}`,
        date,
        customer: name,
        location,
        products,
        amount: `$${amount.toLocaleString()}`,
        items: Array.from({ length: products }, (_, idx) => ({
          sku: `SKU-${i + 1}-${idx + 1}`,
          title: `Product ${idx + 1}`,
          price: `$${(Math.floor(Math.random() * 300) + 10).toLocaleString()}`
        })),
        notes: `Auto-generated transaction ${i + 1} for demonstration.`,
        paymentMethod: ["Card", "PayPal", "Bank Transfer"][i % 3],
        status: ["Completed", "Pending", "Refunded"][i % 3]
      };
      items.push(tx);
    }
    setTransactions(items);
  }, []);

  // once transactions load, set sensible default date range (min / max)
  useEffect(() => {
    if (!transactions || transactions.length === 0) return;
    const sorted = [...transactions].sort((a, b) => (a.date > b.date ? 1 : -1));
    const min = dayjs(sorted[0].date);
    const max = dayjs(sorted[sorted.length - 1].date);
    setDates([min, max]);
  }, [transactions]);

  // Top KPI config (keeps displayed values, but now includes `change` for small delta)
  const kpiTop = [
    { title: "Net Sales", value: "$25,300", change: 12, Icon: DollarSign },
    { title: "Daily Average", value: "$3,200", change: 4, Icon: TrendingUp },
    { title: "Orders", value: "1,245", change: -2, Icon: ShoppingBag },
    { title: "Revenue Profit/Loss", value: "+12%", change: 12, Icon: PieChart },
  ];

  const kpiData1 = [
    { title: "MRR", value: "$12,500", change: 12 },
    { title: "Churn Rate", value: "3.2%", change: -2 },
    { title: "Active Subscription", value: "1,245", change: 8 },
  ];

  const kpiData2 = [
    { title: "Refunds", value: "$800", change: -5 },
    { title: "Disputes", value: "12", change: -1 },
    { title: "Recurring Order", value: "345", change: 6 },
  ];

  const getInitials = (name) =>
    name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  // --- Chart helpers (smooth lines & area) ---
  function catmullRom2bezier(points) {
    if (!points || points.length === 0) return "";
    const d = [];
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i - 1] || points[i];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2] || p2;
      const x1 = p1.x + (p2.x - p0.x) / 6;
      const y1 = p1.y + (p2.y - p0.y) / 6;
      const x2 = p2.x - (p3.x - p1.x) / 6;
      const y2 = p2.y - (p3.y - p1.y) / 6;
      d.push(`C ${x1} ${y1}, ${x2} ${y2}, ${p2.x} ${p2.y}`);
    }
    return d.join(" ");
  }

  function makeSmoothPath(data, width = 900, height = 200, padding = 18) {
    if (!Array.isArray(data) || data.length === 0) {
      return { d: "", points: [] };
    }
    const max = Math.max(...data) || 1;
    const min = Math.min(...data);
    const range = max - min || 1;
    const step = (width - padding * 2) / (data.length - 1);
    const points = data.map((v, i) => ({
      x: padding + i * step,
      y: padding + (1 - (v - min) / range) * (height - padding * 2)
    }));

    if (points.length === 1) {
      const p = points[0];
      return { d: `M ${p.x - 1} ${p.y} L ${p.x + 1} ${p.y}`, points };
    }

    const dParts = [`M ${points[0].x} ${points[0].y}`];
    const bez = catmullRom2bezier(points);
    if (bez) dParts.push(bez);
    return { d: dParts.join(" "), points };
  }

  // parse "$7,900" -> 7900
  const parseAmount = (str) => {
    if (!str) return 0;
    const n = Number(String(str).replace(/[^\d]/g, ""));
    return Number.isFinite(n) ? n : 0;
  };

  // --- NEW: filter option definitions (counts shown as requested) ---
  const locationOptions = [
    { label: "Europe", count: 70 },
    { label: "North America", count: 18 },
    { label: "Asia", count: 16 },
    { label: "Africa", count: 12 },
    { label: "Oceania", count: 11 },
    { label: "South America", count: 7 },
    { label: "Seven Seas", count: 3 },
  ];

  const productOptions = [
    { label: "Putler starter-monthly", count: 48 },
    { label: "Ergonomic metal shoes", count: 19 },
    { label: "Ergonomic rubber pants", count: 15 },
    { label: "Unknown", count: 14 },
    { label: "Generic granite salad", count: 13 },
    // more could follow for "Show more"
  ];

  const statusOptions = [
    { label: "Completed", count: 136 },
    { label: "Refunded", count: 3 },
  ];

  const amountOptions = [
    { label: "< $25.00", min: -Infinity, max: 25.0, count: 69 },
    { label: "$25.00 - $64.32", min: 25.0, max: 64.32, count: 21 },
    { label: "$64.32 - $128.64", min: 64.32, max: 128.64, count: 32 },
    { label: "$128.64 - $240.30", min: 128.64, max: 240.30, count: 11 },
    { label: ">= $240.30", min: 240.30, max: Infinity, count: 6 },
  ];

  // REGION MAP to correctly match region labels to transaction city names
  const regionCityMap = {
    "europe": ["london", "madrid", "berlin"],
    "north america": ["new york", "san francisco", "toronto"],
    "asia": ["dhaka", "shanghai", "karachi", "lahore", "jakarta", "beijing", "tokyo", "istanbul", "dubai"],
    "africa": [], // empty list; if you have African city samples add them here
    "oceania": ["sydney"],
    "south america": [], // add cities if available
    "seven seas": []
  };

  // filtered transactions (applies date compare if compareOpen, and search, and new filters)
  const filteredTransactions = useMemo(() => {
    if (!transactions || transactions.length === 0) return [];
    const [start, end] = dates;
    const startStr = start ? start.format("YYYY-MM-DD") : null;
    const endStr = end ? end.format("YYYY-MM-DD") : null;
    return transactions.filter((t) => {
      // date filter only when compareOpen true
      if (compareOpen && startStr && endStr) {
        if (t.date < startStr || t.date > endStr) return false;
      }
      // search filter (customer, id, location)
      if (search && search.trim() !== "") {
        const s = search.toLowerCase();
        const inCustomer = t.customer.toLowerCase().includes(s);
        const inId = t.id.toLowerCase().includes(s);
        const inLoc = (t.location || "").toLowerCase().includes(s);
        if (!(inCustomer || inId || inLoc)) return false;
      }

      // NEW: Location filter (supports region labels via regionCityMap and also direct includes)
      if (selectedLocation) {
        const loc = (t.location || "").toLowerCase();
        const key = selectedLocation.toLowerCase();
        const citiesForRegion = regionCityMap[key];
        if (Array.isArray(citiesForRegion) && citiesForRegion.length > 0) {
          // match if any city in region appears in transaction location
          if (!citiesForRegion.some((city) => loc.includes(city))) return false;
        } else {
          // fallback to loose includes (for direct city names or unmatched regions)
          if (!loc.includes(key)) return false;
        }
      }

      // NEW: Status filter
      if (selectedStatus) {
        if ((t.status || "").toLowerCase() !== selectedStatus.toLowerCase()) return false;
      }

      // NEW: Amount filter by numeric comparison
      if (selectedAmountRange) {
        const amt = parseAmount(t.amount);
        const range = amountOptions.find((r) => r.label === selectedAmountRange);
        if (range) {
          if (!(amt >= (range.min === -Infinity ? -Infinity : range.min) && amt <= (range.max === Infinity ? Infinity : range.max))) {
            return false;
          }
        }
      }

      // NEW: Product filter — checks whether any item title contains the selectedProduct string
      if (selectedProduct) {
        const found = (t.items || []).some((it) =>
          it.title.toLowerCase().includes(selectedProduct.toLowerCase())
        );
        if (!found) return false;
      }

      return true;
    });
  }, [transactions, dates, compareOpen, search, selectedLocation, selectedProduct, selectedStatus, selectedAmountRange]);

  // derive numeric series for charts from filteredTransactions (fallback to baseChartData)
  const derivedNumeric = useMemo(() => {
    if (filteredTransactions && filteredTransactions.length > 0) {
      return filteredTransactions.map((t) => parseAmount(t.amount));
    }
    // fallback: use baseChartData scaled a bit to match the visual expectations
    return baseChartData.length
      ? baseChartData.map((v) => Math.round(v * 40 + 200))
      : [100, 200, 150, 220, 300];
  }, [filteredTransactions, baseChartData]);

  const netSalesSeries = useMemo(() => derivedNumeric.map((v) => v * 1.0), [derivedNumeric]);
  const ordersSeries = useMemo(() => derivedNumeric.map((v, i) => Math.max(8, Math.round(v / (50 + (i % 5) * 10)))), [derivedNumeric]);

  // utility for small hourly series
  const hourlySeries = useMemo(() => derivedNumeric.slice(0, 12).map((v, i) => Math.round(v / (10 + (i % 5) * 2) + 40)), [derivedNumeric]);

  const svgWidth = 900;
  const svgHeight = 220;

  const netPath = useMemo(() => makeSmoothPath(netSalesSeries, svgWidth, svgHeight), [netSalesSeries]);
  const ordersPath = useMemo(() => makeSmoothPath(ordersSeries, svgWidth, svgHeight), [ordersSeries]);
  const hourlyMax = Math.max(...(hourlySeries.length ? hourlySeries : [50]), 50);

  // page animation variants
  const pageVariants = {
    hidden: { opacity: 0, y: 10 },
    enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    exit: { opacity: 0, y: -6, transition: { duration: 0.25 } }
  };

  // close dropdowns when clicking outside
  useEffect(() => {
    function onDocClick(e) {
      if (!filterRef.current) return;
      if (!filterRef.current.contains(e.target)) {
        setOpenFilter(null);
      }
    }
    window.addEventListener("click", onDocClick);
    return () => window.removeEventListener("click", onDocClick);
  }, []);

  // small helper to render selected label or default
  const labelFor = (selected, defaultLabel) => (selected ? selected : defaultLabel);

  return (
    <motion.div
      className="od-page"
      initial="hidden"
      animate="enter"
      exit="exit"
      variants={pageVariants}
      style={{ minHeight: '100vh' }}
    >
      <style>{`
        :root{
          --bg: #071427;
          --card: #0f2440;
          --card-2: #142f53;
          --muted: #9fb3d1;
          --accent-green: #4ade80;
          --accent-cyan: #22d3ee;
          --accent-yellow: #fbbf24;
          --accent-red: #f87171;
        }
        .od-page{background:linear-gradient(180deg,var(--bg), #071830 120%);color:#eaf6ff;padding:20px 22px;font-family:Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial}

        /* Sticky header with glass effect */
        .od-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:12px;position:sticky;top:12px;z-index:40;padding:12px;border-radius:12px;background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));backdrop-filter: blur(6px);box-shadow:0 6px 18px rgba(2,6,23,0.6);border:1px solid rgba(255,255,255,0.03)}
        .od-title{font-size:20px;font-weight:700}
        .od-controls{display:flex;gap:10px;align-items:center}
        .od-select{padding:8px 12px;border-radius:8px;background:transparent;border:1px solid rgba(255,255,255,0.06);color:#dff4ff}
        .od-btn{padding:8px 12px;border-radius:8px;background:transparent;border:1px solid rgba(255,255,255,0.06);color:#dff4ff;cursor:pointer}
        .od-search{padding:8px 12px;border-radius:8px;border:1px solid rgba(255,255,255,0.06);background:transparent;color:#e6f8ff;outline:none;min-width:220px}

        /* NEW: compact filter row */
        .od-filterRow { margin: 10px 0 18px 0; display:flex; gap:10px; align-items:center; }
        .filterBtn {
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border: 1px solid rgba(255,255,255,0.04);
          padding: 8px 12px;
          border-radius: 10px;
          min-width: 180px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:10px;
          color:#dff4ff;
          cursor:pointer;
          box-shadow:0 6px 18px rgba(2,6,23,0.45);
        }
        .filterLabel { font-size:13px; color:var(--muted); margin-right:8px; }
        .filterSelected { font-weight:600; font-size:13px; }
        .filterDropdown {
          position:absolute;
          margin-top:8px;
          background: linear-gradient(180deg,#0b2a4b,#0f3554);
          border-radius:10px;
          padding:8px;
          box-shadow:0 18px 40px rgba(2,6,23,0.65);
          border:1px solid rgba(255,255,255,0.04);
          z-index:120;
          min-width:220px;
        }
        .filterList { display:flex; flex-direction:column; gap:6px; max-height:260px; overflow:auto; padding-right:6px; }

        /* hide scrollbar but keep scroll functionality */
        .filterList { -ms-overflow-style: none; scrollbar-width: none; }
        .filterList::-webkit-scrollbar { display: none; width: 0; height: 0; }

        .filterItem {
          padding:8px 10px; border-radius:8px; cursor:pointer; display:flex; justify-content:space-between; align-items:center;
        }
        .filterItem:hover { background: rgba(255,255,255,0.02); }
        .filterCount { font-size:12px; color:var(--muted); }
        .filterFooter { display:flex; justify-content:space-between; margin-top:8px; align-items:center; gap:8px; }

        .od-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:18px}
        .od-statCard{background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));border-radius:12px;padding:14px;box-shadow:0 8px 22px rgba(2,6,23,0.55);display:flex;flex-direction:column;gap:8px;min-height:86px;transition:transform .22s, box-shadow .22s}
        .od-statCard:hover{transform:translateY(-4px);box-shadow:0 14px 40px rgba(2,6,23,0.6)}
        .od-statTitle{font-size:13px;color:var(--muted);display:flex;align-items:center;gap:8px}
        .od-statRow{display:flex;align-items:center;justify-content:space-between;gap:8px}
        .od-statValue{font-size:18px;font-weight:700;display:flex;align-items:center;gap:8px}
        /* NEW: small, professional delta (percentage) */
        .od-statDelta{
          font-size:12px;
          font-weight:700;
          padding:4px 8px;
          border-radius:999px;
          background:rgba(255,255,255,0.02);
          color:var(--muted);
          line-height:1;
          min-width:46px;
          text-align:center;
          box-shadow: 0 2px 8px rgba(2,6,23,0.45);
        }
        .delta-positive{ color: var(--accent-green); background: rgba(74,222,128,0.06); border: 1px solid rgba(74,222,128,0.12); }
        .delta-negative{ color: var(--accent-red); background: rgba(248,113,113,0.06); border: 1px solid rgba(248,113,113,0.12); }

        .od-charts{display:grid;grid-template-columns:2fr 1fr;gap:15px;margin-bottom:20px}
        .od-chartBox{background:linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.006));border-radius:12px;padding:14px;box-shadow:0 8px 22px rgba(2,6,23,0.5)}

        .od-tableWrap{background:transparent;overflow-x:auto;border-radius:8px;margin-bottom:20px}
        table.od-table{width:100%;border-collapse:collapse;min-width:700px}
        table.od-table th{background:linear-gradient(180deg,#0f365f,#0d2f55);padding:10px;text-align:left;white-space:nowrap}
        table.od-table td{padding:10px;border-bottom:1px solid rgba(255,255,255,0.03);white-space:nowrap}

        .od-smallTables{display:grid;grid-template-columns:1fr 1fr;gap:15px;margin-bottom:20px}

        .profit{color:var(--accent-green);font-weight:700}
        .loss{color:var(--accent-red);font-weight:700}

        .customerCell{display:flex;align-items:center;gap:10px}
        .avatar{width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:700;background:linear-gradient(135deg,#1f4f8a,#226aa0);color:#fff;font-size:13px;flex-shrink:0;box-shadow:0 2px 6px rgba(0,0,0,0.35)}
        .cust-name{color:#cfe9ff;text-decoration:underline;cursor:pointer;font-weight:600}
        .table-row-selected{background:rgba(255,255,255,0.02)}
        tr:hover td{background:rgba(255,255,255,0.01)}

        /* Sidebar */
        .od-backdrop{position:fixed;inset:0;background:rgba(2,6,23,0.55);z-index:60}
        .od-sidebar{position:fixed;right:20px;top:96px;width:360px;max-height:calc(100vh - 120px);overflow:auto;background:linear-gradient(180deg,#0b2a4b,#0f3554);padding:16px;border-radius:12px;box-shadow:0 20px 40px rgba(2,6,23,0.7);z-index:70;border:1px solid rgba(255,255,255,0.04)}

        /* Responsive rules */
        @media (max-width: 1024px){
          .od-stats{grid-template-columns:repeat(2,1fr)}
          .od-charts{grid-template-columns:1fr}
          .od-sidebar{right:12px;left:12px;width:auto}
          .od-filterRow{flex-wrap:wrap}
        }
        @media (max-width: 640px){
          .od-header{flex-direction:column;align-items:flex-start}
          .od-controls{flex-wrap:wrap}
          .od-stats{grid-template-columns:1fr}
          .od-smallTables{grid-template-columns:1fr}
          table.od-table{min-width:600px}
          .od-title{font-size:18px}
          .filterBtn{min-width:120px}
        }

        /* Chart utility classes */
        .od-svg{width:100%;height:220px;display:block}
        .od-svg rect{rx:6}
      `}</style>

      {/* Header */}
      <div className="od-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="od-title">Orders</div>
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>Dashboard</div>
        </div>

        <div className="od-controls">
          <select className="od-select" value={segment} onChange={(e) => setSegment(e.target.value)}>
            <option>All Segments</option>
            <option>Test</option>
          </select>

          <button
            className="od-btn"
            onClick={() => {
              setCompareOpen((v) => !v);
            }}
            aria-pressed={compareOpen}
            title="Toggle date compare"
          >
            Compare Dates
          </button>

          {compareOpen && (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <DatePicker
                value={dates[0]}
                onChange={(date) => {
                  if (!date) return;
                  setDates([date, dates[1]]);
                }}
                format="YYYY-MM-DD"
              />
              <DatePicker
                value={dates[1]}
                onChange={(date) => {
                  if (!date) return;
                  setDates([dates[0], date]);
                }}
                format="YYYY-MM-DD"
              />
            </div>
          )}

          <input
            className="od-search"
            placeholder="Search by customer, id or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Bell size={20} />
        </div>
      </div>

      {/* NEW: Compact filter row (between header and stats) */}
      <div ref={filterRef} className="od-filterRow">
        {/* Location */}
        <div style={{ position: "relative" }}>
          <button
            className="filterBtn"
            onClick={(e) => {
              e.stopPropagation();
              setOpenFilter(openFilter === "location" ? null : "location");
            }}
            aria-haspopup="listbox"
            aria-expanded={openFilter === "location"}
            title="Filter by location"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="filterLabel">Location</span>
              <span className="filterSelected">{labelFor(selectedLocation, "All")}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>▾</div>
          </button>

          {openFilter === "location" && (
            <div className="filterDropdown" onClick={(e) => e.stopPropagation()}>
              <div className="filterList">
                {locationOptions.map((opt) => (
                  <div
                    key={opt.label}
                    className="filterItem"
                    onClick={() => {
                      setSelectedLocation((s) => (s === opt.label ? null : opt.label));
                      setOpenFilter(null);
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <div>{opt.label}</div>
                    <div className="filterCount">{opt.count}</div>
                  </div>
                ))}
                <div style={{ height: 6 }} />
                <div className="filterFooter">
                  <button
                    className="od-btn"
                    onClick={() => {
                      setSelectedLocation(null);
                      setOpenFilter(null);
                    }}
                    title="Clear location filter"
                  >
                    Clear
                  </button>
                  <div style={{ color: 'var(--muted)', fontSize: 12 }}>{selectedLocation ? `Selected: ${selectedLocation}` : 'No selection'}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Products */}
        <div style={{ position: "relative" }}>
          <button
            className="filterBtn"
            onClick={(e) => {
              e.stopPropagation();
              setOpenFilter(openFilter === "products" ? null : "products");
            }}
            aria-haspopup="listbox"
            aria-expanded={openFilter === "products"}
            title="Filter by product"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="filterLabel">Products</span>
              <span className="filterSelected">{labelFor(selectedProduct, "All products")}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>▾</div>
          </button>

          {openFilter === "products" && (
            <div className="filterDropdown" onClick={(e) => e.stopPropagation()}>
              <div className="filterList">
                {(productsShowMore ? productOptions : productOptions.slice(0, 5)).map((opt) => (
                  <div
                    key={opt.label}
                    className="filterItem"
                    onClick={() => {
                      setSelectedProduct((s) => (s === opt.label ? null : opt.label));
                      setOpenFilter(null);
                    }}
                  >
                    <div>{opt.label}</div>
                    <div className="filterCount">{opt.count}</div>
                  </div>
                ))}
                <div style={{ height: 6 }} />
                <div className="filterFooter">
                  <button
                    className="od-btn"
                    onClick={() => {
                      setProductsShowMore((v) => !v);
                    }}
                  >
                    {productsShowMore ? "Show less" : "Show more"}
                  </button>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      className="od-btn"
                      onClick={() => {
                        setSelectedProduct(null);
                        setOpenFilter(null);
                      }}
                    >
                      Clear
                    </button>
                    <div style={{ color: 'var(--muted)', fontSize: 12 }}>{selectedProduct ? `Selected: ${selectedProduct}` : 'No selection'}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Status */}
        <div style={{ position: "relative" }}>
          <button
            className="filterBtn"
            onClick={(e) => {
              e.stopPropagation();
              setOpenFilter(openFilter === "status" ? null : "status");
            }}
            aria-haspopup="listbox"
            aria-expanded={openFilter === "status"}
            title="Filter by status"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="filterLabel">Status</span>
              <span className="filterSelected">{labelFor(selectedStatus, "All")}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>▾</div>
          </button>

          {openFilter === "status" && (
            <div className="filterDropdown" onClick={(e) => e.stopPropagation()}>
              <div className="filterList">
                {statusOptions.map((opt) => (
                  <div
                    key={opt.label}
                    className="filterItem"
                    onClick={() => {
                      setSelectedStatus((s) => (s === opt.label ? null : opt.label));
                      setOpenFilter(null);
                    }}
                  >
                    <div>{opt.label}</div>
                    <div className="filterCount">{opt.count}</div>
                  </div>
                ))}
                <div style={{ height: 6 }} />
                <div className="filterFooter">
                  <button
                    className="od-btn"
                    onClick={() => {
                      setSelectedStatus(null);
                      setOpenFilter(null);
                    }}
                  >
                    Clear
                  </button>
                  <div style={{ color: 'var(--muted)', fontSize: 12 }}>{selectedStatus ? `Selected: ${selectedStatus}` : 'No selection'}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Amount Range */}
        <div style={{ position: "relative" }}>
          <button
            className="filterBtn"
            onClick={(e) => {
              e.stopPropagation();
              setOpenFilter(openFilter === "amount" ? null : "amount");
            }}
            aria-haspopup="listbox"
            aria-expanded={openFilter === "amount"}
            title="Filter by amount range"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="filterLabel">Amount Range</span>
              <span className="filterSelected">{labelFor(selectedAmountRange, "All amounts")}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>▾</div>
          </button>

          {openFilter === "amount" && (
            <div className="filterDropdown" onClick={(e) => e.stopPropagation()}>
              <div className="filterList">
                {amountOptions.map((opt) => (
                  <div
                    key={opt.label}
                    className="filterItem"
                    onClick={() => {
                      setSelectedAmountRange((s) => (s === opt.label ? null : opt.label));
                      setOpenFilter(null);
                    }}
                  >
                    <div>{opt.label}</div>
                    <div className="filterCount">{opt.count}</div>
                  </div>
                ))}
                <div style={{ height: 6 }} />
                <div className="filterFooter">
                  <button
                    className="od-btn"
                    onClick={() => {
                      setSelectedAmountRange(null);
                      setOpenFilter(null);
                    }}
                  >
                    Clear
                  </button>
                  <div style={{ color: 'var(--muted)', fontSize: 12 }}>{selectedAmountRange ? `Selected` : 'No selection'}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="od-stats">
        {kpiTop.map((k) => {
          const Icon = k.Icon;
          const positive = typeof k.change === "number" ? k.change >= 0 : true;
          return (
            <motion.div className="od-statCard" key={k.title} whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 250 }}>
              <div className="od-statTitle" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Icon size={26} />
                  <span>{k.title}</span>
                </div>
              </div>

              <div className="od-statRow">
                <div className="od-statValue">
                  {k.value}
                </div>
                {/* small delta chip */}
                <div
                  className={`od-statDelta ${positive ? "delta-positive" : "delta-negative"}`}
                  aria-hidden
                  title={typeof k.change === "number" ? (positive ? `+${k.change}%` : `${k.change}%`) : ""}
                >
                  {typeof k.change === "number" ? (positive ? `+${k.change}%` : `${k.change}%`) : ""}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="od-charts">
        {/* Net Sales Prediction Chart: area + line (smooth) */}
        <div className="od-chartBox">
          <h3 style={{ margin: 0, marginBottom: 8 }}>Net Sales & Orders Prediction</h3>
          <svg className="od-svg" viewBox={`0 0 ${svgWidth} ${svgHeight}`} preserveAspectRatio="xMidYMin meet">
            <defs>
              <linearGradient id="nsArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ade80" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="ordersLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#f87171" />
              </linearGradient>
              <linearGradient id="nsLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>

            {/* NS area fill (close path to bottom) */}
            {netPath.d && (
              <motion.path
                d={`${netPath.d} L ${svgWidth - 18} ${svgHeight - 10} L 18 ${svgHeight - 10} Z`}
                fill="url(#nsArea)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                opacity={0.95}
              />
            )}

            {/* Net Sales line */}
            {netPath.d && (
              <motion.path
                d={netPath.d}
                fill="none"
                stroke="url(#nsLine)"
                strokeWidth={2.6}
                strokeLinejoin="round"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />
            )}

            {/* Orders line (secondary) */}
            {ordersPath.d && (
              <motion.path
                d={ordersPath.d}
                fill="none"
                stroke="url(#ordersLine)"
                strokeWidth={2}
                strokeDasharray="6 6"
                strokeLinejoin="round"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, ease: 'easeOut', delay: 0.08 }}
              />
            )}

            {/* subtle x-grid lines */}
            {Array.from({ length: 6 }).map((_, i) => (
              <line
                key={i}
                x1={18 + (i * (svgWidth - 36)) / 5}
                x2={18 + (i * (svgWidth - 36)) / 5}
                y1={12}
                y2={svgHeight - 10}
                stroke="rgba(255,255,255,0.02)"
                strokeWidth={1}
              />
            ))}

            {/* small dots for net sales */}
            {netPath.points && netPath.points.map((p, idx) => (
              <motion.circle
                key={`ns-dot-${idx}`}
                cx={p.x}
                cy={p.y}
                r={3}
                fill="#0b6b44"
                whileHover={{ scale: 1.6 }}
                transition={{ type: 'spring', stiffness: 300 }}
              />
            ))}

          </svg>
        </div>

        {/* Daily Prediction (Hourly) Chart: polished bars + smooth overlay line */}
        <div className="od-chartBox">
          <h3 style={{ margin: 0, marginBottom: 8 }}>Daily Prediction (Hourly)</h3>
          <svg className="od-svg" viewBox={`0 0 ${svgWidth} ${svgHeight}`} preserveAspectRatio="xMidYMin meet">
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#f87171" stopOpacity={0.35} />
              </linearGradient>
              <linearGradient id="hourLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>

            {/* horizontal baseline */}
            <line x1={12} x2={svgWidth - 12} y1={svgHeight - 12} y2={svgHeight - 12} stroke="rgba(255,255,255,0.03)" strokeWidth={1} />

            {/* bars */}
            {hourlySeries.map((val, i, arr) => {
              const slot = (svgWidth - 36) / arr.length;
              const barWidth = Math.max(8, slot * 0.62);
              const x = 18 + i * slot + (slot - barWidth) / 2;
              const height = ((val / hourlyMax) * (svgHeight - 36));
              const y = svgHeight - 12 - height;
              return (
                <motion.rect
                  key={`hour-bar-${i}`}
                  x={x}
                  y={y}
                  width={barWidth}
                  height={height}
                  rx={6}
                  fill="url(#barGrad)"
                  initial={{ height: 0, y: svgHeight - 12 }}
                  animate={{ height, y }}
                  transition={{ duration: 0.7, delay: i * 0.03 }}
                />
              );
            })}

            {/* overlay smooth line for hourly trend */}
            {(() => {
              const pad = 18;
              const w = svgWidth;
              const h = svgHeight;
              const data = hourlySeries.length ? hourlySeries : [0];
              const max = Math.max(...data);
              const min = Math.min(...data);
              const range = max - min || 1;
              const step = (w - pad * 2) / (data.length - 1);
              const points = data.map((v, idx) => ({
                x: pad + idx * step,
                y: pad + (1 - (v - min) / range) * (h - pad * 2)
              }));
              if (!points.length) return null;
              const start = points[0];
              const dHead = [`M ${start.x} ${start.y}`].concat([catmullRom2bezier(points)]).join(' ');
              return (
                <motion.path
                  d={dHead}
                  fill="none"
                  stroke="url(#hourLine)"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9 }}
                />
              );
            })()}

          </svg>
        </div>
      </div>

      {/* Summary Table */}
      <div className="od-tableWrap">
        <table className="od-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Orders</th>
              <th>Gross Sales</th>
              <th>Refunds</th>
              <th>Net Sales</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2025-08-25</td>
              <td>245</td>
              <td>$8,200</td>
              <td>$300</td>
              <td>$7,900</td>
            </tr>
            <tr>
              <td>2025-08-26</td>
              <td>198</td>
              <td>$6,450</td>
              <td>$150</td>
              <td>$6,300</td>
            </tr>
            <tr>
              <td>2025-08-27</td>
              <td>310</td>
              <td>$10,150</td>
              <td>$420</td>
              <td>$9,730</td>
            </tr>
            <tr>
              <td>2025-08-28</td>
              <td>172</td>
              <td>$5,800</td>
              <td>$80</td>
              <td>$5,720</td>
            </tr>
            <tr>
              <td>2025-08-29</td>
              <td>210</td>
              <td>$7,200</td>
              <td>$220</td>
              <td>$6,980</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* KPI Small Tables */}
      <div className="od-smallTables">
        <div className="od-tableWrap">
          <table className="od-table">
            <thead>
              <tr>
                {kpiData1.map((k) => (
                  <th key={k.title}>{k.title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {kpiData1.map((k) => (
                  <td key={k.title}>
                    {k.value} (
                    <span className={k.change >= 0 ? "profit" : "loss"}>
                      {k.change >= 0 ? `+${k.change}%` : `${k.change}%`}
                    </span>
                    )
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="od-tableWrap">
          <table className="od-table">
            <thead>
              <tr>
                {kpiData2.map((k) => (
                  <th key={k.title}>{k.title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {kpiData2.map((k) => (
                  <td key={k.title}>
                    {k.value} (
                    <span className={k.change >= 0 ? "profit" : "loss"}>
                      {k.change >= 0 ? `+${k.change}%` : `${k.change}%`}
                    </span>
                    )
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Large Transactions Table */}
      <div className="od-tableWrap" style={{ position: "relative" }}>
        <div style={{ marginBottom: 8, color: "var(--muted)", fontSize: 13 }}>
          Showing <strong>{filteredTransactions.length}</strong> transactions {compareOpen ? `between ${dates[0]?.format("YYYY-MM-DD")} and ${dates[1]?.format("YYYY-MM-DD")}` : "(all)"}{search ? ` — filtered by "${search}"` : ""}{(selectedLocation || selectedProduct || selectedStatus || selectedAmountRange) ? ` • Filters: ${[selectedLocation, selectedProduct, selectedStatus, selectedAmountRange].filter(Boolean).join(" • ")}` : ""}
        </div>

        <table className="od-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Customers</th>
              <th>Location</th>
              <th>Products</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => {
              const isSelected = selectedTransaction && selectedTransaction.id === t.id;
              return (
                <tr key={t.id} className={isSelected ? "table-row-selected" : ""}>
                  <td>{t.date}</td>
                  <td>
                    <div className="customerCell">
                      <div className="avatar">{getInitials(t.customer)}</div>
                      <a
                        href="#"
                        className="cust-name"
                        onClick={(e) => {
                          e.preventDefault();
                          setSelectedTransaction(t);
                        }}
                      >
                        {t.customer}
                      </a>
                    </div>
                  </td>
                  <td>{t.location}</td>
                  <td>{t.products}</td>
                  <td>{t.amount}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Sidebar: transaction details (animated) */}
      <AnimatePresence>
        {selectedTransaction && (
          <>
            <motion.div
              className="od-backdrop"
              onClick={() => setSelectedTransaction(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.aside
              className="od-sidebar"
              role="dialog"
              aria-modal="true"
              aria-label="Transaction details"
              initial={{ x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 60, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <div>
                  <h4 style={{ marginBottom: 4 }}>{selectedTransaction.customer}</h4>
                  <div className="meta" style={{ fontSize: 13, color: 'var(--muted)' }}>{selectedTransaction.date} • {selectedTransaction.location}</div>
                </div>
                <button
                  className="closeBtn"
                  onClick={() => setSelectedTransaction(null)}
                  aria-label="Close details"
                  style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', padding: 6, borderRadius: 8, color: '#fff', cursor: 'pointer' }}
                >
                  Close
                </button>
              </div>

              <div style={{ marginTop: 12 }}>
                <div style={{ marginBottom: 8, fontSize: 13, color: "var(--muted)" }}>
                  Transaction ID: <strong>{selectedTransaction.id}</strong>
                </div>

                <div style={{ marginBottom: 10 }}>
                  <strong>Amount:</strong> <div style={{ display: "inline-block", marginLeft: 8 }}>{selectedTransaction.amount}</div>
                </div>

                <div style={{ marginBottom: 10 }}>
                  <strong>Payment:</strong> <span className="meta" style={{ marginLeft: 6 }}>{selectedTransaction.paymentMethod}</span>
                </div>

                <div style={{ marginBottom: 10 }}>
                  <strong>Status:</strong> <span className="meta" style={{ marginLeft: 6 }}>{selectedTransaction.status}</span>
                </div>

                <div style={{ marginTop: 8 }}>
                  <strong>Items</strong>
                  <ul style={{ paddingLeft: 18, marginTop: 6 }}>
                    {selectedTransaction.items.map((it) => (
                      <li key={it.sku} style={{ marginBottom: 6 }}>
                        <div style={{ fontWeight: 600 }}>{it.title}</div>
                        <div style={{ fontSize: 13, color: "var(--muted)" }}>{it.sku} • {it.price}</div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginTop: 12 }}>
                  <strong>Notes</strong>
                  <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>{selectedTransaction.notes}</div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}