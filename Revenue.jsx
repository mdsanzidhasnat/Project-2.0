// File: Revenue.jsx
import React, { useMemo, useState, useEffect } from "react";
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
} from "chart.js";
import { motion, AnimatePresence } from "framer-motion";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function Revenue() {
  // core UI states
  const [compareMode, setCompareMode] = useState(false);
  const [timeframe, setTimeframe] = useState("day"); // chart timeframe
  const [showOrders, setShowOrders] = useState(false);
  const [tableTimeframe, setTableTimeframe] = useState("day"); // table timeframe

  // compare date range
  const [compareRange, setCompareRange] = useState({
    start: "",
    end: "",
  });
  const [rangePreset, setRangePreset] = useState("Custom"); // Today, Last 7, Last 30, Custom

  // responsive
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 820);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // ----------------------------
  // Base daily table data (15+ rows)
  // ----------------------------
  const baseTableData = [
    { date: "Aug 1", orders: 30, gross: 3000, taxes: 200, shipping: 50, fees: 30, refunds: 100, net: 2620 },
    { date: "Aug 2", orders: 28, gross: 2800, taxes: 180, shipping: 45, fees: 25, refunds: 80, net: 2470 },
    { date: "Aug 3", orders: 35, gross: 3500, taxes: 220, shipping: 55, fees: 35, refunds: 120, net: 3070 },
    { date: "Aug 4", orders: 25, gross: 2500, taxes: 150, shipping: 40, fees: 20, refunds: 90, net: 2200 },
    { date: "Aug 5", orders: 32, gross: 3200, taxes: 210, shipping: 50, fees: 28, refunds: 100, net: 2812 },
    { date: "Aug 6", orders: 27, gross: 2700, taxes: 190, shipping: 45, fees: 25, refunds: 80, net: 2360 },
    { date: "Aug 7", orders: 40, gross: 4000, taxes: 250, shipping: 60, fees: 40, refunds: 150, net: 3500 },
    { date: "Aug 8", orders: 38, gross: 3800, taxes: 230, shipping: 55, fees: 35, refunds: 140, net: 3340 },
    { date: "Aug 9", orders: 22, gross: 2200, taxes: 140, shipping: 35, fees: 18, refunds: 70, net: 1937 },
    { date: "Aug 10", orders: 33, gross: 3300, taxes: 210, shipping: 50, fees: 30, refunds: 110, net: 2900 },
    { date: "Aug 11", orders: 29, gross: 2900, taxes: 190, shipping: 45, fees: 28, refunds: 90, net: 2547 },
    { date: "Aug 12", orders: 36, gross: 3600, taxes: 220, shipping: 55, fees: 35, refunds: 130, net: 3160 },
    { date: "Aug 13", orders: 31, gross: 3100, taxes: 200, shipping: 50, fees: 30, refunds: 100, net: 2720 },
    { date: "Aug 14", orders: 34, gross: 3400, taxes: 220, shipping: 55, fees: 32, refunds: 120, net: 2973 },
    { date: "Aug 15", orders: 26, gross: 2600, taxes: 160, shipping: 40, fees: 22, refunds: 80, net: 2298 },
  ];

  // ----------------------------
  // Aggregation helper for table (day / week / month)
  // ----------------------------
  const aggregateTable = (data, tf) => {
    if (tf === "day") return data.map((d) => ({ ...d }));
    if (tf === "week") {
      // group in chunks of 7 (Week 1, Week 2, ...)
      const groups = {};
      data.forEach((row, idx) => {
        const weekNo = Math.floor(idx / 7) + 1;
        const key = `Week ${weekNo}`;
        if (!groups[key]) groups[key] = { date: key, orders: 0, gross: 0, taxes: 0, shipping: 0, fees: 0, refunds: 0, net: 0 };
        groups[key].orders += row.orders;
        groups[key].gross += row.gross;
        groups[key].taxes += row.taxes;
        groups[key].shipping += row.shipping;
        groups[key].fees += row.fees;
        groups[key].refunds += row.refunds;
        groups[key].net += row.net;
      });
      return Object.values(groups);
    }
    // month aggregate as a single row labeled "Aug 2025"
    if (tf === "month") {
      const acc = data.reduce(
        (s, r) => {
          s.orders += r.orders;
          s.gross += r.gross;
          s.taxes += r.taxes;
          s.shipping += r.shipping;
          s.fees += r.fees;
          s.refunds += r.refunds;
          s.net += r.net;
          return s;
        },
        { orders: 0, gross: 0, taxes: 0, shipping: 0, fees: 0, refunds: 0, net: 0 }
      );
      return [{ date: "Aug 2025", ...acc }];
    }
    return data;
  };

  // displayed table based on tableTimeframe
  const displayedTable = useMemo(() => aggregateTable(baseTableData, tableTimeframe), [baseTableData, tableTimeframe]);

  // totals computed from displayedTable
  const totals = useMemo(() => {
    return displayedTable.reduce(
      (acc, row) => {
        acc.orders += row.orders;
        acc.gross += row.gross;
        acc.taxes += row.taxes;
        acc.shipping += row.shipping;
        acc.fees += row.fees;
        acc.refunds += row.refunds;
        acc.net += row.net;
        return acc;
      },
      { orders: 0, gross: 0, taxes: 0, shipping: 0, fees: 0, refunds: 0, net: 0 }
    );
  }, [displayedTable]);

  // ----------------------------
  // Chart data depends on chart timeframe
  // ----------------------------
  const chartData = useMemo(() => {
    if (timeframe === "day") {
      return {
        labels: baseTableData.map((r) => r.date),
        datasets: [
          {
            label: "Net Revenue",
            data: baseTableData.map((r) => r.net),
            borderColor: "#4CAF50",
            backgroundColor: "rgba(76, 175, 80, 0.12)",
            tension: 0.35,
            pointRadius: 3,
          },
          {
            label: "Gross Sales",
            data: baseTableData.map((r) => r.gross),
            borderColor: "#2196F3",
            backgroundColor: "rgba(33, 150, 243, 0.08)",
            tension: 0.35,
            pointRadius: 3,
          },
        ],
      };
    }
    if (timeframe === "week") {
      const weeks = aggregateTable(baseTableData, "week");
      return {
        labels: weeks.map((w) => w.date),
        datasets: [
          { label: "Net Revenue", data: weeks.map((w) => w.net), borderColor: "#4CAF50", backgroundColor: "rgba(76,175,80,0.12)", tension: 0.35, pointRadius: 4 },
          { label: "Gross Sales", data: weeks.map((w) => w.gross), borderColor: "#2196F3", backgroundColor: "rgba(33,150,243,0.08)", tension: 0.35, pointRadius: 4 },
        ],
      };
    }
    // month
    if (timeframe === "month") {
      const month = aggregateTable(baseTableData, "month")[0];
      return {
        labels: [month.date],
        datasets: [
          { label: "Net Revenue", data: [month.net], borderColor: "#4CAF50", backgroundColor: "rgba(76,175,80,0.12)", tension: 0.35, pointRadius: 6 },
          { label: "Gross Sales", data: [month.gross], borderColor: "#2196F3", backgroundColor: "rgba(33,150,243,0.08)", tension: 0.35, pointRadius: 6 },
        ],
      };
    }
    return { labels: [], datasets: [] };
  }, [baseTableData, timeframe]);

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "bottom", labels: { color: "#cfefff", boxWidth: 12, padding: 12 } },
      tooltip: { mode: "index", intersect: false },
    },
    scales: {
      x: { ticks: { color: "#cfefff" }, grid: { color: "rgba(255,255,255,0.04)" } },
      y: { ticks: { color: "#cfefff" }, grid: { color: "rgba(255,255,255,0.04)" } },
    },
    maintainAspectRatio: false,
  };

  // ----------------------------
  // Export CSV (exports displayedTable which follows tableTimeframe)
  // ----------------------------
  const exportCSV = () => {
    const headers = ["Date", "Orders", "Gross Sales", "Taxes", "Shipping", "Fees", "Refunds", "Net"];
    const rows = displayedTable.map((r) => [r.date, r.orders, r.gross, r.taxes, r.shipping, r.fees, r.refunds, r.net]);
    rows.push(["Total", totals.orders, totals.gross, totals.taxes, totals.shipping, totals.fees, totals.refunds, totals.net]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `revenue_breakdown_${tableTimeframe}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // small stats and prev stats for right side box
  const stats = {
    netRevenue: 32500,
    grossSales: 40000,
    refunds: 2000,
    taxes: 1500,
    shipping: 700,
    orders: 450,
    avgOrder: 72,
  };

  const prevStats = {
    netRevenue: 30000,
    grossSales: 38000,
    refunds: 2500,
    taxes: 1200,
    shipping: 900,
    orders: 420,
    avgOrder: 68,
  };

  const calcPercent = (current, previous) => {
    if (!previous) return "0.0";
    return (((current - previous) / previous) * 100).toFixed(1);
  };

  // modernized compare card actions
  const applyPreset = (preset) => {
    setRangePreset(preset);
    const today = new Date();
    const toISO = (d) => d.toISOString().slice(0, 10);
    if (preset === "Today") {
      const iso = toISO(today);
      setCompareRange({ start: iso, end: iso });
    } else if (preset === "Last 7 Days") {
      const start = new Date(today);
      start.setDate(today.getDate() - 6);
      setCompareRange({ start: toISO(start), end: toISO(today) });
    } else if (preset === "Last 30 Days") {
      const start = new Date(today);
      start.setDate(today.getDate() - 29);
      setCompareRange({ start: toISO(start), end: toISO(today) });
    } else {
      // custom
      setCompareRange({ start: "", end: "" });
    }
  };

  const clearCompareRange = () => {
    setCompareRange({ start: "", end: "" });
    setRangePreset("Custom");
  };

  // hide webkit scrollbar style
  const scrollbarHideStyle = `::-webkit-scrollbar{display:none}`;

  // responsive styles computed from base styles
  const responsiveStyles = useMemo(() => {
    // deep copy styles to safely mutate for mobile
    const s = JSON.parse(JSON.stringify(styles));

    if (isMobile) {
      // page padding reduced
      s.page.padding = "12px";
      s.reportInfo.flexDirection = "column";
      s.reportInfo.alignItems = "stretch";
      s.reportText.width = "100%";
      s.reportText.fontSize = "14px";

      s.reportButton.alignItems = "flex-start";
      s.viewBtn.padding = "8px 12px";

      s.chartSection.flexDirection = "column";
      s.chartSection.gap = "12px";

      s.chartContainer.width = "100%";
      s.chartContainer.padding = "14px";

      s.chartHeader.justifyContent = "space-between";

      s.statsBox.width = "100%";
      s.statsBox.maxHeight = "none";
      s.statsBox.padding = "14px";

      s.toggle.justifyContent = "flex-start";

      s.tableContainer.padding = "12px";
      s.tableWrapper.maxHeight = "260px";

      s.thead.position = "sticky"; // still sticky
      s.th.padding = "10px";
      s.td.padding = "8px";

      s.tableContainer.borderRadius = "10px";

      s.chartTitle.fontSize = "18px";
      s.title.fontSize = "22px";
      s.statsTitle.fontSize = "16px";

      s.headerRight.alignItems = "flex-end";
      s.headerRight.marginTop = "8px";
      s.calendarWrapper.display = "flex";
      s.calendarWrapper.flexDirection = "column";
      s.calendarWrapper.gap = "8px";
      s.calendar.width = "100%";
    }

    return s;
  }, [isMobile]);

  // -----------------------------------------
  // GroupedByBilling component (integrated)
  // - kept as-is from original with small visual tweaks
  // -----------------------------------------
  const GroupedByBilling = () => {
    const groupedByOptions = [
      "Billing Country",
      "Billing State",
      "Billing Zip",
      "Billing City",
      "Billing Company",
      "Shipping Country",
      "Shipping State",
      "Shipping City",
      "Shipping Zip",
    ];

    const groupedData = [
      { country: "USA", orders: 120, items: 300, customers: 100, netSales: 5000, avgNet: 41.67, grossSales: 5500, avgGross: 45.83 },
      { country: "UK", orders: 80, items: 200, customers: 70, netSales: 3500, avgNet: 43.75, grossSales: 4000, avgGross: 50.0 },
      { country: "BD", orders: 150, items: 400, customers: 130, netSales: 6000, avgNet: 46.15, grossSales: 6500, avgGross: 50.0 },
      { country: "Canada", orders: 60, items: 150, customers: 50, netSales: 2500, avgNet: 41.67, grossSales: 2800, avgGross: 46.67 },
      { country: "Australia", orders: 90, items: 220, customers: 80, netSales: 4000, avgNet: 50.0, grossSales: 4500, avgGross: 56.25 },
    ];

    const [selectedOption, setSelectedOption] = useState(groupedByOptions[0]);
    const [sortConfig, setSortConfig] = useState({ key: "country", direction: "asc" });

    const sortedData = useMemo(() => {
      const arr = [...groupedData];
      arr.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        // numeric vs string handling
        if (typeof aVal === "number" && typeof bVal === "number") {
          return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
        }
        const aStr = String(aVal).toLowerCase();
        const bStr = String(bVal).toLowerCase();
        if (aStr < bStr) return sortConfig.direction === "asc" ? -1 : 1;
        if (aStr > bStr) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
      return arr;
    }, [groupedData, sortConfig]);

    const requestSort = (key) => {
      let direction = "asc";
      if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc";
      setSortConfig({ key, direction });
    };

    const exportGroupedCSV = () => {
      const headers = ["Billing Country", "Orders", "Items", "Customers", "Net Sales", "Avg Net", "Gross Sales", "Avg Gross"];
      const rows = sortedData.map((r) => [r.country, r.orders, r.items, r.customers, r.netSales, r.avgNet, r.grossSales, r.avgGross]);
      const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `grouped_by_billing.csv`;
      a.click();
      URL.revokeObjectURL(url);
    };

    return (
      <div style={{ ...responsiveStyles.tableContainer, marginTop: 20 }}>
        {/* Header */}
        <div style={responsiveStyles.tableHeader}>
          <div>
            <span style={{ fontWeight: 700, marginRight: 10, color: "#fff" }}>Grouped by:</span>
            <select
              value={selectedOption}
              onChange={(e) => setSelectedOption(e.target.value)}
              style={{
                padding: "6px",
                backgroundColor: "#0f2a47",
                color: "#fff",
                border: "1px solid #1f4068",
                borderRadius: 6,
                fontWeight: 600,
              }}
            >
              {groupedByOptions.map((opt, idx) => (
                <option key={idx} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button style={responsiveStyles.exportBtn} onClick={() => alert("AI Prompt action (placeholder)")}>
              AI Prompt
            </button>
            <button style={responsiveStyles.exportBtn} onClick={exportGroupedCSV}>
              Export
            </button>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["country", "orders", "items", "customers", "netSales", "avgNet", "grossSales", "avgGross"].map((key) => (
                  <th
                    key={key}
                    onClick={() => requestSort(key)}
                    style={{
                      borderBottom: "1px solid #1f4068",
                      padding: "10px",
                      cursor: "pointer",
                      backgroundColor: "#0f2644",
                      color: "#8adfff",
                      textTransform: "capitalize",
                      fontWeight: 700,
                      textAlign: "left",
                    }}
                  >
                    {key === "country"
                      ? "Billing Country"
                      : key === "avgNet"
                      ? "Average Net"
                      : key === "avgGross"
                      ? "Average Gross"
                      : key.replace(/([A-Z])/g, " $1")}
                    {sortConfig.key === key ? (sortConfig.direction === "asc" ? " ▲" : " ▼") : ""}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedData.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #1b355a" }}>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>{row.country}</td>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>{row.orders}</td>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>{row.items}</td>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>{row.customers}</td>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>${row.netSales.toLocaleString()}</td>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>{row.avgNet}</td>
                  <td style={{ padding: "10px", color: "##cdd7e1" }}>${row.grossSales.toLocaleString()}</td>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>{row.avgGross}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // -----------------------------------------
  // GroupedByTaxRate inner component (kept)
  // -----------------------------------------
  function GroupedByTaxRateInner({ responsiveStyles }) {
    const groupedTaxOptions = ["Tax Rate Code", "Tax Rate ID", "Tax Rate Label"];

    const groupedTaxData = [
      { code: "TR-STD", id: "tx_101", label: "Standard 10%", orders: 200, netTax: 1800, refundedTax: 120, totalTax: 1680, shippingTax: 50 },
      { code: "TR-ZERO", id: "tx_102", label: "Zero 0%", orders: 50, netTax: 0, refundedTax: 0, totalTax: 0, shippingTax: 0 },
      { code: "TR-RED", id: "tx_103", label: "Reduced 5%", orders: 120, netTax: 600, refundedTax: 30, totalTax: 570, shippingTax: 20 },
      { code: "TR-IMP", id: "tx_104", label: "Imported 15%", orders: 80, netTax: 1200, refundedTax: 60, totalTax: 1140, shippingTax: 40 },
      { code: "TR-SPEC", id: "tx_105", label: "Special 8%", orders: 40, netTax: 320, refundedTax: 10, totalTax: 310, shippingTax: 10 },
    ];

    const [selectedTaxOption, setSelectedTaxOption] = useState(groupedTaxOptions[0]);
    const [taxSortConfig, setTaxSortConfig] = useState({ key: "code", direction: "asc" });

    const taxSortedData = useMemo(() => {
      const arr = [...groupedTaxData];
      arr.sort((a, b) => {
        const aVal = a[taxSortConfig.key];
        const bVal = b[taxSortConfig.key];
        if (typeof aVal === "number" && typeof bVal === "number") {
          return taxSortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
        }
        const aStr = String(aVal).toLowerCase();
        const bStr = String(bVal).toLowerCase();
        if (aStr < bStr) return taxSortConfig.direction === "asc" ? -1 : 1;
        if (aStr > bStr) return taxSortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
      return arr;
    }, [groupedTaxData, taxSortConfig]);

    const requestTaxSort = (key) => {
      let direction = "asc";
      if (taxSortConfig.key === key && taxSortConfig.direction === "asc") direction = "desc";
      setTaxSortConfig({ key, direction });
    };

    const exportGroupedTaxCSV = () => {
      const headers = ["Tax Rate Code", "Orders", "Net Tax", "Refunded Tax", "Total Tax", "Shipping Tax"];
      const rows = taxSortedData.map((r) => [r.code, r.orders, r.netTax, r.refundedTax, r.totalTax, r.shippingTax]);

      // compute totals
      const totals = taxSortedData.reduce(
        (acc, r) => {
          acc.orders += r.orders;
          acc.netTax += r.netTax;
          acc.refundedTax += r.refundedTax;
          acc.totalTax += r.totalTax;
          acc.shippingTax += r.shippingTax;
          return acc;
        },
        { orders: 0, netTax: 0, refundedTax: 0, totalTax: 0, shippingTax: 0 }
      );

      rows.push(["Total", totals.orders, totals.netTax, totals.refundedTax, totals.totalTax, totals.shippingTax]);

      const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `grouped_by_tax_rate.csv`;
      a.click();
      URL.revokeObjectURL(url);
    };

    return (
      <div style={{ ...responsiveStyles.tableContainer, marginTop: 20 }}>
        {/* Header */}
        <div style={responsiveStyles.tableHeader}>
          <div>
            <span style={{ fontWeight: 700, marginRight: 10, color: "#fff" }}>Grouped by</span>
            <select
              value={selectedTaxOption}
              onChange={(e) => setSelectedTaxOption(e.target.value)}
              style={{
                padding: "6px",
                backgroundColor: "#0f2a47",
                color: "#fff",
                border: "1px solid #1f4068",
                borderRadius: 6,
                fontWeight: 600,
                minWidth: 160,
              }}
            >
              {groupedTaxOptions.map((opt, idx) => (
                <option key={idx} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button style={responsiveStyles.exportBtn} onClick={() => alert("AI Prompt action (placeholder)")}>
              AI Prompt
            </button>
            <button style={responsiveStyles.exportBtn} onClick={exportGroupedTaxCSV}>
              Export
            </button>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {[
                  { key: "code", label: "Tax Rate Code" },
                  { key: "orders", label: "Orders" },
                  { key: "netTax", label: "Net Tax" },
                  { key: "refundedTax", label: "Refunded Tax" },
                  { key: "totalTax", label: "Total Tax" },
                  { key: "shippingTax", label: "Shipping Tax" },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() => requestTaxSort(col.key)}
                    style={{
                      borderBottom: "1px solid #1f4068",
                      padding: "10px",
                      cursor: "pointer",
                      backgroundColor: "#0f2644",
                      color: "#8adfff",
                      textTransform: "capitalize",
                      fontWeight: 700,
                      textAlign: "left",
                    }}
                  >
                    {col.label}
                    {taxSortConfig.key === col.key ? (taxSortConfig.direction === "asc" ? " ▲" : " ▼") : ""}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {taxSortedData.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #1b355a" }}>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>{row.code}</td>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>{row.orders}</td>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>${row.netTax.toLocaleString()}</td>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>${row.refundedTax.toLocaleString()}</td>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>${row.totalTax.toLocaleString()}</td>
                  <td style={{ padding: "10px", color: "#cdd7e1" }}>${row.shippingTax.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // -----------------------------------------
  // Render main Revenue UI (animated)
  // -----------------------------------------
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.45 }}
      style={responsiveStyles.page}
    >
      <style>{scrollbarHideStyle}</style>

      {/* small CSS animations via style tag */}
      <style>{`
        @keyframes pulseBorder {
          0% { box-shadow: 0 0 0 0 rgba(66,165,245,0.12); }
          70% { box-shadow: 0 0 0 10px rgba(66,165,245,0); }
          100% { box-shadow: 0 0 0 0 rgba(66,165,245,0); }
        }
        .btn-hover-raise {
          transition: transform .12s ease, box-shadow .12s ease;
        }
        .btn-hover-raise:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 18px rgba(2,6,23,0.5);
        }
        .table-row-fade-in { animation: fadeInUp .36s ease both; }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Sticky Header */}
      <div style={responsiveStyles.stickyHeader}>
        <div style={responsiveStyles.header}>
          <div style={responsiveStyles.headerLeft}>
            <h1 style={responsiveStyles.title}>Revenue</h1>
            <button style={responsiveStyles.segmentBtn} className="btn-hover-raise">
              Segments
            </button>
          </div>

          <div style={responsiveStyles.headerRight}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button
                style={{ ...responsiveStyles.compareBtn, display: "flex", alignItems: "center", gap: 8 }}
                onClick={() => {
                  setCompareMode((v) => !v);
                  // ensure presets reset when closed
                  if (compareMode) {
                    clearCompareRange();
                  } else {
                    // set a sensible default preset when opening
                    applyPreset("Last 7 Days");
                  }
                }}
                className="btn-hover-raise"
              >
                {compareMode ? "Close Compare" : "Compare"}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M3 12h6M21 6v12" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            {/* Modern compare card (animated in/out) */}
            <AnimatePresence>
              {compareMode && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.28 }}
                  style={{
                    ...responsiveStyles.calendarWrapper,
                    background: "linear-gradient(180deg,#071428,#091b33)",
                    padding: 12,
                    borderRadius: 10,
                    marginTop: 12,
                    border: "1px solid rgba(143,197,255,0.06)",
                    boxShadow: "0 6px 20px rgba(2,12,27,0.6)",
                    minWidth: isMobile ? "100%" : 340,
                  }}
                >
                  <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                    {/* presets */}
                    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                      {["Today", "Last 7 Days", "Last 30 Days", "Custom"].map((p) => (
                        <button
                          key={p}
                          onClick={() => applyPreset(p)}
                          className="btn-hover-raise"
                          style={{
                            padding: "6px 9px",
                            borderRadius: 8,
                            border: rangePreset === p ? "1px solid #4fc3f7" : "1px solid rgba(255,255,255,0.04)",
                            background: rangePreset === p ? "rgba(79,195,247,0.08)" : "transparent",
                            color: "#dff7ff",
                            cursor: "pointer",
                            fontWeight: 600,
                          }}
                        >
                          {p}
                        </button>
                      ))}
                    </div>

                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <button
                        onClick={() => {
                          clearCompareRange();
                          setCompareMode(false);
                        }}
                        style={{
                          padding: "6px 10px",
                          borderRadius: 8,
                          border: "none",
                          background: "transparent",
                          color: "#9fbfd6",
                          cursor: "pointer",
                          fontWeight: 600,
                        }}
                      >
                        Close
                      </button>
                    </div>
                  </div>

                  {/* date pickers */}
                  <div style={{ display: "flex", gap: 8, marginTop: 10, alignItems: "center", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 150 }}>
                      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                        <label style={{ color: "#8fbfda", fontSize: 12, marginBottom: 6 }}>Start</label>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                            <path d="M7 11h10M7 15h4M3 5h18M8 3v2M16 3v2" stroke="#9fd9ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <input
                            type="date"
                            value={compareRange.start}
                            onChange={(e) => {
                              setRangePreset("Custom");
                              setCompareRange((s) => ({ ...s, start: e.target.value }));
                            }}
                            style={{
                              padding: "8px 10px",
                              borderRadius: 8,
                              background: "#081a2b",
                              color: "#dff7ff",
                              border: "1px solid rgba(255,255,255,0.04)",
                              fontWeight: 600,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 150 }}>
                      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                        <label style={{ color: "##8fbfda", fontSize: 12, marginBottom: 6 }}>End</label>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                            <path d="M3 5h18M8 3v2M16 3v2M7 11h10M7 15h4" stroke="#9fd9ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <input
                            type="date"
                            value={compareRange.end}
                            onChange={(e) => {
                              setRangePreset("Custom");
                              setCompareRange((s) => ({ ...s, end: e.target.value }));
                            }}
                            style={{
                              padding: "8px 10px",
                              borderRadius: 8,
                              background: "#081a2b",
                              color: "#dff7ff",
                              border: "1px solid rgba(255,255,255,0.04)",
                              fontWeight: 600,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <button
                        onClick={() => {
                          // apply (in real app you'd trigger compare data fetch)
                          alert(`Compare applied: ${compareRange.start || "N/A"} → ${compareRange.end || "N/A"}`);
                        }}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 8,
                          border: "none",
                          backgroundColor: "#2196F3",
                          color: "#fff",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                        className="btn-hover-raise"
                      >
                        Apply
                      </button>
                      <button
                        onClick={clearCompareRange}
                        style={{
                          padding: "8px 10px",
                          borderRadius: 8,
                          border: "1px solid rgba(255,255,255,0.06)",
                          background: "transparent",
                          color: "#9fbfd6",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Report Info */}
      <div style={responsiveStyles.reportInfo}>
        <div style={responsiveStyles.reportText}>
          <p>
            This report looks at the net revenue you received between <b>August 1, 2025</b> and <b>September 1, 2025</b>.
          </p>
          <p>
            Net revenue is your total gross sales less amounts charged for taxes, shipping, fees, and less refunds made in this period.
          </p>
        </div>
        <div style={responsiveStyles.reportButton}>
          <button
            style={responsiveStyles.viewBtn}
            onClick={() => setShowOrders(!showOrders)}
            className="btn-hover-raise"
          >
            {showOrders ? "Hide Orders" : "View Orders in this Report"}
          </button>
          <AnimatePresence>
            {showOrders && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.22 }} style={responsiveStyles.ordersBox}>
                <p style={{ margin: 0 }}>Order #12345 - $500</p>
                <p style={{ margin: 0 }}>Order #12346 - $750</p>
                <p style={{ margin: 0 }}>Order #12347 - $300</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Chart + Stats */}
      <div style={responsiveStyles.chartSection}>
        <motion.div layout style={responsiveStyles.chartContainer}>
          <div style={responsiveStyles.chartHeader}>
            <h2 style={responsiveStyles.chartTitle}>Revenue</h2>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={responsiveStyles.exportBtn} onClick={exportCSV} className="btn-hover-raise">
                Export
              </button>
            </div>
          </div>

          {/* Chart timeframe toggle (affects chart only) */}
          <div style={responsiveStyles.toggle}>
            <button style={timeframe === "day" ? responsiveStyles.activeToggle : responsiveStyles.toggleBtn} onClick={() => setTimeframe("day")}>
              Day
            </button>
            <button style={timeframe === "week" ? responsiveStyles.activeToggle : responsiveStyles.toggleBtn} onClick={() => setTimeframe("week")}>
              Week
            </button>
            <button style={timeframe === "month" ? responsiveStyles.activeToggle : responsiveStyles.toggleBtn} onClick={() => setTimeframe("month")}>
              Month
            </button>
          </div>

          {/* chart container sizing - set a minHeight so ChartJS can render properly on mobile */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.36 }} style={{ minHeight: isMobile ? 280 : 360 }}>
            <Line data={chartData} options={chartOptions} />
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.36 }} style={responsiveStyles.statsBox}>
          <h3 style={responsiveStyles.statsTitle}>In This Period</h3>
          <div style={responsiveStyles.statsGrid}>
            <div style={responsiveStyles.statsItem}>
              <b>Net Revenue:</b> ${stats.netRevenue.toLocaleString()}{" "}
              <span style={{ color: parseFloat(calcPercent(stats.netRevenue, prevStats.netRevenue)) >= 0 ? "#4CAF50" : "#F44336" }}>
                ({calcPercent(stats.netRevenue, prevStats.netRevenue)}%)
              </span>
            </div>
            <div style={responsiveStyles.statsItem}>
              <b>Gross Sales:</b> ${stats.grossSales.toLocaleString()}{" "}
              <span style={{ color: parseFloat(calcPercent(stats.grossSales, prevStats.grossSales)) >= 0 ? "#4CAF50" : "#F44336" }}>
                ({calcPercent(stats.grossSales, prevStats.grossSales)}%)
              </span>
            </div>
            <div style={responsiveStyles.statsItem}>
              <b>Refunds:</b> ${stats.refunds.toLocaleString()} <span style={{ color: "#F44336" }}>({calcPercent(stats.refunds, prevStats.refunds)}%)</span>
            </div>
            <div style={responsiveStyles.statsItem}>
              <b>Taxes:</b> ${stats.taxes.toLocaleString()} <span style={{ color: "#FF9800" }}>({calcPercent(stats.taxes, prevStats.taxes)}%)</span>
            </div>
            <div style={responsiveStyles.statsItem}>
              <b>Shipping:</b> ${stats.shipping.toLocaleString()} <span style={{ color: "#FF9800" }}>({calcPercent(stats.shipping, prevStats.shipping)}%)</span>
            </div>
            <div style={responsiveStyles.statsItem}>
              <b>Orders:</b> {stats.orders}{" "}
              <span style={{ color: parseFloat(calcPercent(stats.orders, prevStats.orders)) >= 0 ? "#4CAF50" : "#F44336" }}>
                ({calcPercent(stats.orders, prevStats.orders)}%)
              </span>
            </div>
            <div style={responsiveStyles.statsItem}>
              <b>Avg Order:</b> ${stats.avgOrder}{" "}
              <span style={{ color: parseFloat(calcPercent(stats.avgOrder, prevStats.avgOrder)) >= 0 ? "#4CAF50" : "#F44336" }}>
                ({calcPercent(stats.avgOrder, prevStats.avgOrder)}%)
              </span>
            </div>
            <div style={responsiveStyles.statsItem}>
              <b>Fees:</b> ${stats.fees}{" "}
              <span style={{ color: "#FF9800" }}>({calcPercent(stats.fees, prevStats.fees)}%)</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Revenue Breakdown Table */}
      <div style={responsiveStyles.tableContainer}>
        <div style={responsiveStyles.tableHeader}>
          <h2 style={responsiveStyles.chartTitle}>Revenue Breakdown</h2>
          <div style={responsiveStyles.actions}>
            <button style={responsiveStyles.exportBtn} onClick={exportCSV}>
              Export
            </button>

            {/* Table timeframe toggle (affects the table view only) */}
            <div style={responsiveStyles.toggle}>
              <button style={tableTimeframe === "day" ? responsiveStyles.activeToggle : responsiveStyles.toggleBtn} onClick={() => setTableTimeframe("day")}>
                Day
              </button>
              <button style={tableTimeframe === "week" ? responsiveStyles.activeToggle : responsiveStyles.toggleBtn} onClick={() => setTableTimeframe("week")}>
                Week
              </button>
              <button style={tableTimeframe === "month" ? responsiveStyles.activeToggle : responsiveStyles.toggleBtn} onClick={() => setTableTimeframe("month")}>
                Month
              </button>
            </div>
          </div>
        </div>

        <div style={responsiveStyles.tableWrapper}>
          <table style={responsiveStyles.table}>
            <thead style={responsiveStyles.thead}>
              <tr>
                <th style={responsiveStyles.th}>Date</th>
                <th style={responsiveStyles.th}>Orders</th>
                <th style={responsiveStyles.th}>Gross Sales</th>
                <th style={responsiveStyles.th}>Taxes</th>
                <th style={responsiveStyles.th}>Shipping</th>
                <th style={responsiveStyles.th}>Fees</th>
                <th style={responsiveStyles.th}>Refunds</th>
                <th style={responsiveStyles.th}>Net</th>
              </tr>
            </thead>

            <tbody style={responsiveStyles.tbody}>
              {displayedTable.map((row, index) => (
                <tr key={index} style={{ ...responsiveStyles.tr }} className="table-row-fade-in">
                  <td style={responsiveStyles.td}>{row.date}</td>
                  <td style={responsiveStyles.td}>{row.orders}</td>
                  <td style={responsiveStyles.td}>${row.gross.toLocaleString()}</td>
                  <td style={responsiveStyles.td}>${row.taxes}</td>
                  <td style={responsiveStyles.td}>${row.shipping}</td>
                  <td style={responsiveStyles.td}>${row.fees}</td>
                  <td style={responsiveStyles.td}>${row.refunds}</td>
                  <td style={responsiveStyles.td}>${row.net.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>

            <tfoot style={responsiveStyles.tfoot}>
              <tr style={responsiveStyles.totalRow}>
                <td style={{ ...responsiveStyles.td, fontWeight: "bold" }}>Total</td>
                <td style={responsiveStyles.td}>{totals.orders}</td>
                <td style={responsiveStyles.td}>${totals.gross.toLocaleString()}</td>
                <td style={responsiveStyles.td}>${totals.taxes.toLocaleString()}</td>
                <td style={responsiveStyles.td}>${totals.shipping.toLocaleString()}</td>
                <td style={responsiveStyles.td}>${totals.fees.toLocaleString()}</td>
                <td style={responsiveStyles.td}>${totals.refunds.toLocaleString()}</td>
                <td style={responsiveStyles.td}>${totals.net.toLocaleString()}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Integrated GroupedByBilling component */}
      <div style={{ marginTop: 18 }}>
        <GroupedByBilling />
      </div>

      {/* NEW: Grouped by Tax Rate Section (added below the billing section) */}
      <div style={{ marginTop: 18 }}>
        <GroupedByTaxRateInner responsiveStyles={responsiveStyles} />
      </div>
    </motion.div>
  );
}

// Styles (kept at bottom - can be further organized into CSS modules if desired)
const styles = {
  page: {
    padding: "20px",
    backgroundColor: "#0a192f",
    fontFamily: "Inter, Arial, sans-serif",
    color: "#fff",
    minHeight: "100vh",
  },
  stickyHeader: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    backgroundColor: "#0a192f",
    padding: "20px 20px 10px 20px",
    margin: "0 -20px",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 0 },
  headerLeft: { display: "flex", alignItems: "center", gap: "10px" },
  title: { fontSize: "28px", fontWeight: "700", color: "#fff" },
  segmentBtn: {
    padding: "8px 14px",
    backgroundColor: "#2196F3",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 700,
  },
  headerRight: { display: "flex", flexDirection: "column", alignItems: "flex-end" },
  compareBtn: {
    padding: "8px 14px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 700,
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
  },
  calendarWrapper: { marginTop: "10px", display: "flex", gap: "10px" },
  calendar: { padding: "6px", borderRadius: "6px", border: "1px solid #ccc" },
  reportInfo: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px", marginTop: "10px" },
  reportText: { width: "65%", fontSize: "15px", color: "#cbdbe8" },
  reportButton: { display: "flex", flexDirection: "column", alignItems: "flex-end" },
  viewBtn: {
    padding: "8px 14px",
    backgroundColor: "#FF9800",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 700,
  },
  ordersBox: {
    marginTop: "10px",
    padding: "10px",
    backgroundColor: "#0f2a44",
    border: "1px solid #1f4068",
    borderRadius: "8px",
    width: "260px",
    color: "#fff",
  },
  chartSection: { display: "flex", gap: "20px", marginBottom: "30px", alignItems: "flex-start" },
  chartContainer: {
    width: "65%",
    backgroundColor: "#0b2236",
    padding: "18px",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(2,12,27,0.6)",
    border: "1px solid rgba(255,255,255,0.02)",
  },
  chartHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" },
  chartTitle: { fontSize: "20px", color: "#fff" },
  exportBtn: {
    padding: "8px 12px",
    backgroundColor: "#607D8B",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 700,
  },
  toggle: { display: "flex", gap: "8px", justifyContent: "flex-end", marginBottom: "10px" },
  toggleBtn: {
    padding: "6px 10px",
    border: "1px solid #1f4068",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#071b2e",
    color: "#cfefff",
    fontWeight: 700,
  },
  activeToggle: {
    padding: "6px 10px",
    border: "1px solid #2196F3",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#2196F3",
    color: "#041428",
    fontWeight: 800,
  },
  statsBox: {
    width: "35%",
    background: "linear-gradient(145deg, #071a2b, #061428)",
    padding: "18px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(2,6,23,0.6)",
    maxHeight: "400px",
    border: "1px solid rgba(255,255,255,0.02)",
  },
  statsTitle: { fontSize: "18px", marginBottom: "12px", color: "#fff", fontWeight: "700" },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
  },
  statsItem: {
    background: "#071c2e",
    padding: "10px",
    borderRadius: "8px",
    fontSize: "14px",
    color: "#cfefff",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    boxShadow: "inset 0 0 8px rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.02)",
  },

  // Table styles
  tableContainer: {
    backgroundColor: "#07182b",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.03)",
    boxShadow: "0 8px 24px rgba(2,6,23,0.6)",
    padding: "16px",
  },
  tableHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
  },
  actions: { display: "flex", alignItems: "center", gap: "10px" },
  tableWrapper: {
    maxHeight: "420px",
    overflowY: "auto",
    scrollbarWidth: "none", // Firefox
    msOverflowStyle: "none", // IE/Edge
    borderRadius: "8px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    overflow: "hidden",
  },
  thead: { 
    backgroundColor: "#0f2644", 
    position: "sticky", 
    top: 0, 
    zIndex: 3,
    boxShadow: "0 2px 6px rgba(0,0,0,0.3)" // Added shadow to make sticky header more visible
  },
  th: {
    padding: "12px",
    textAlign: "left",
    fontWeight: 700,
    fontSize: "13px",
    color: "#8adfff",
    borderBottom: "1px solid #1f4068",
    backgroundColor: "#0f2644", // Ensure background color is explicitly set
  },
  tbody: {},
  tr: { transition: "background 0.2s ease" },
  td: {
    padding: "10px",
    fontSize: "14px",
    color: "#cfefff",
    borderBottom: "1px solid #1b355a",
  },
  tfoot: {
    backgroundColor: "#0e2a47",
    position: "sticky",
    bottom: 0,
    zIndex: 4,
    boxShadow: "0 -4px 10px rgba(0,0,0,0.25)",
  },
  totalRow: {
    fontWeight: 700,
    backgroundColor: "#102b4c",
  },
};