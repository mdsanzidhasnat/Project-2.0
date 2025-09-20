// File: Dashboard.jsx
import React, { useState, useEffect, useRef } from "react";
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
import { DatePicker } from "antd";
import dayjs from "dayjs";
import "antd/dist/reset.css";
const { RangePicker } = DatePicker;

// <-- IMPORT YOUR LOGO HERE: adjust path if Dashboard.jsx is located elsewhere -->
import logo from "../assets/a2key.png";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedSegment, setSelectedSegment] = useState("All Segments");
  const [timeRange, setTimeRange] = useState("1 month");
  const [showCompare, setShowCompare] = useState(false);

  // Top-right compare dropdown state
  const [showTopCompare, setShowTopCompare] = useState(false);
  const topCompareRef = useRef(null);

  const [mainDates, setMainDates] = useState([
    dayjs().subtract(29, "day"),
    dayjs(),
  ]);
  const [compareDates, setCompareDates] = useState([
    dayjs().subtract(29, "day"),
    dayjs(),
  ]);
  const [prevCompareDates, setPrevCompareDates] = useState([dayjs(), dayjs()]);

  // Local temporary ranges for top compare UI (so user can change without immediate apply)
  const [topPrimaryTemp, setTopPrimaryTemp] = useState(mainDates);
  const [topCompareTemp, setTopCompareTemp] = useState(compareDates);

  // mobile nav
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    if (compareDates && compareDates.length === 2) {
      const diff = compareDates[1].diff(compareDates[0], "day") + 1;
      const prevEnd = compareDates[0].subtract(1, "day");
      const prevStart = prevEnd.subtract(diff - 1, "day");
      setPrevCompareDates([prevStart, prevEnd]);
    }
  }, [compareDates]);

  // Close top dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (topCompareRef.current && !topCompareRef.current.contains(e.target)) {
        setShowTopCompare(false);
      }
    };
    if (showTopCompare) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showTopCompare]);

  const rangeOptions = [
    { label: "1 week", days: 7 },
    { label: "4 week", days: 28 },
    { label: "1 month", days: 30 },
    { label: "6 month", days: 182 },
    { label: "1 year", days: 365 },
  ];

  const handleQuickRange = (label, days) => {
    setTimeRange(label);
    const end = dayjs();
    const start = end.subtract(days - 1, "day");
    setMainDates([start, end]);
    setCompareDates([start, end]);
    setTopPrimaryTemp([start, end]);
    setTopCompareTemp([start, end]);
  };

  // base chart labels & values (sample)
  const baseLabels = [
    "31/07/2025","01/08/2025","02/08/2025","03/08/2025","04/08/2025",
    "05/08/2025","06/08/2025","07/08/2025","08/08/2025","09/08/2025",
    "10/08/2025","11/08/2025","12/08/2025","13/08/2025","14/08/2025"
  ];
  const baseValues = [300,400,500,1700,800,700,650,300,200,150,100,50,80,120,140];

  // Visible (filtered) labels/values based on mainDates
  const [visibleLabels, setVisibleLabels] = useState([...baseLabels]);
  const [visibleValues, setVisibleValues] = useState([...baseValues]);

  useEffect(() => {
    try {
      if (!mainDates || mainDates.length !== 2) {
        setVisibleLabels([...baseLabels]);
        setVisibleValues([...baseValues]);
        return;
      }
      const [start, end] = mainDates;
      const filtered = baseLabels
        .map((lbl, idx) => ({ lbl, idx, date: dayjs(lbl, "DD/MM/YYYY") }))
        .filter(({ date }) => {
          return (date.isSame(start, "day") || date.isAfter(start, "day")) &&
                 (date.isSame(end, "day") || date.isBefore(end, "day"));
        });

      if (filtered.length > 0) {
        const newLabels = filtered.map((f) => f.lbl);
        const newValues = filtered.map((f) => baseValues[f.idx] ?? 0);
        setVisibleLabels(newLabels);
        setVisibleValues(newValues);
      } else {
        // fallback: if no labels fall into selected range, show a recent slice for user feedback
        const fallbackCount = Math.min(14, baseLabels.length);
        setVisibleLabels(baseLabels.slice(-fallbackCount));
        setVisibleValues(baseValues.slice(-fallbackCount));
      }
    } catch (err) {
      // on error, revert to full
      setVisibleLabels([...baseLabels]);
      setVisibleValues([...baseValues]);
    }
  }, [mainDates]);

  // Chart options that make charts responsive and hide axes/ticks
  const responsiveChartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: {
        display: false,
        grid: { display: false },
      },
      y: {
        display: false,
        grid: { display: false },
      },
    },
    animation: false
  };

  const netSalesChartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: "index",
        intersect: false,
        padding: 8,
        backgroundColor: darkMode ? "#050f2c" : "#ffffff",
        titleColor: darkMode ? "#ffffff" : "#000000",
        bodyColor: darkMode ? "#e6f7ff" : "#000000",
        boxPadding: 4,
      },
    },
    interaction: { mode: "index", intersect: false },
    elements: {
      line: {
        borderWidth: 3,
        borderCapStyle: "round",
        tension: 0.45,
      },
      point: {
        radius: 0,
        hoverRadius: 6,
        hoverBorderWidth: 2,
      },
    },
    scales: {
      x: { display: false, grid: { display: false } },
      y: { display: false, grid: { display: false } },
    },
    animation: false
  };

  // Net Sales timeframe state (Monthly, Daily, Yesterday)
  const [netTimeframe, setNetTimeframe] = useState("Monthly");

  const computeAvg = (arr) => {
    if (!arr || arr.length === 0) return 0;
    const sum = arr.reduce((s, v) => s + (Number(v) || 0), 0);
    return Math.round((sum / arr.length) * 100) / 100;
  };

  const computedDailyAvg = `$${computeAvg(visibleValues)}`;

  const getNetSalesChartData = (timeframe) => {
    let labels = [...visibleLabels];
    let data = [...visibleValues];

    if (timeframe === "Daily") {
      labels = labels.slice(-7);
      data = data.slice(-7);
    } else if (timeframe === "Yesterday") {
      labels = labels.slice(-2);
      data = data.slice(-2);
    }

    return {
      labels,
      datasets: [
        {
          label: "Net Sales",
          data,
          borderColor: darkMode ? "rgba(13,166,154,1)" : "rgba(13,166,154,1)",
          backgroundColor: darkMode ? "rgba(13,166,154,0.12)" : "rgba(13,166,154,0.12)",
          tension: 0.45,
          pointRadius: 0,
          borderWidth: 3,
          fill: true,
        },
      ],
    };
  };

  const visitorsData = {
    labels: visibleLabels,
    datasets: [
      {
        label: "Visitors",
        data:
          visibleValues.length > 0
            ? visibleValues.map((v) => Math.max(0.1, (Number(v) || 0) / 1000))
            : Array(visibleLabels.length).fill(0.1),
        borderColor: darkMode ? "rgba(153,102,255,1)" : "rgba(128,0,128,1)",
        backgroundColor: darkMode ? "rgba(153,102,255,0.2)" : "rgba(128,0,128,0.1)",
        tension: 0.3,
        pointRadius: 2,
      },
    ],
  };

  const last3MonthsData = {
    labels: ["June", "July", "August"],
    datasets: [
      {
        label: "Revenue",
        data: [12000, 15000, 18000],
        borderColor: darkMode ? "#10b981" : "#059669",
        backgroundColor: darkMode ? "rgba(16,185,129,0.2)" : "rgba(5,150,105,0.1)",
        tension: 0.3,
        pointRadius: 2,
      },
    ],
  };

  const [activityFilter, setActivityFilter] = useState("All");

  // Updated activity items with price, user name, product name, subscription type, and purchase timing
  const activityItems = [
    { text: "Kirk Gregory purchased Ergonomic Rubber Pants (Monthly) $19.00 - 2 hours ago", type: "sales" },
    { text: "Sergio Holt refunded Putler Starter-Monthly (Refund) $9.99 - 5 hours ago", type: "refunds" },
    { text: "Ella Watkins purchased Cardigan (Monthly) $19.00 - 1 day ago", type: "sales" },
    { text: "Charge dispute: Niklas Meyer for Chair $9.99 - 1 day ago", type: "disputes" },
    { text: "Andrea Juliao purchased Table Lamp (Yearly) $19.00 - 2 days ago", type: "sales" },
    { text: "Failed payment: James Smith for Ergonomic Rubber Pants $29.00 - 2 days ago", type: "failed" },
    { text: "Sophia Lee refunded Cardigan (Refund) $5.99 - 3 days ago", type: "refunds" },
    { text: "Transfer: Michael Brown for Putler Starter-Monthly $49.00 - 3 days ago", type: "transfer" },
    { text: "Olivia Johnson purchased Chair (Monthly) $19.00 - 4 days ago", type: "sales" },
    { text: "Failed payout: William Davis for Table Lamp $9.99 - 4 days ago", type: "failed" },
    { text: "Charge dispute: Emma Wilson for Cardigan $14.99 - 5 days ago", type: "disputes" },
    { text: "Liam Martinez purchased Putler Starter-Monthly (Monthly) $24.00 - 1 week ago", type: "sales" },
    { text: "Noah Anderson purchased Ergonomic Rubber Pants (Yearly) $39.00 - 1 week ago", type: "sales" },
    { text: "Ava Thompson purchased Chair (Monthly) $22.00 - 1 week ago", type: "sales" },
    { text: "William Clark refunded Table Lamp (Refund) $12.50 - 2 weeks ago", type: "refunds" },
    { text: "Mia Rodriguez purchased Cardigan (Monthly) $19.00 - 2 weeks ago", type: "sales" },
    { text: "James Wilson purchased Putler Starter-Monthly (Yearly) $99.00 - 2 weeks ago", type: "sales" },
    { text: "Charlotte Lee purchased Ergonomic Rubber Pants (Monthly) $19.00 - 3 weeks ago", type: "sales" },
    { text: "Benjamin Davis refunded Chair (Refund) $15.00 - 3 weeks ago", type: "refunds" },
    { text: "Amelia Brown purchased Table Lamp (Monthly) $12.00 - 1 month ago", type: "sales" },
  ];

  const filteredActivity = activityItems.filter((it) =>
    activityFilter === "All" ? true : it.type === activityFilter.toLowerCase()
  );

  const topCustomers = [
    { name: "Deron Huels", price: "$314" },
    { name: "Winifred Grimes", price: "$303" },
    { name: "Terry du Buque", price: "$281" },
    { name: "Jorge Kulas", price: "$256" },
    { name: "Julius Kiehn", price: "$254" },
    { name: "Ferne Kulas", price: "$248" },
    { name: "John Doe", price: "$240" },
    { name: "Jane Smith", price: "$230" },
    { name: "Alice Brown", price: "$225" },
    { name: "Bob Johnson", price: "$220" },
    { name: "Charlie Davis", price: "$215" },
    { name: "Eve Wilson", price: "$210" },
    { name: "Frank Moore", price: "$205" },
    { name: "Grace Lee", price: "$200" },
    { name: "Hank Taylor", price: "$195" },
    { name: "Ivy Thomas", price: "$190" },
    { name: "Jack White", price: "$185" },
  ];

  const topProducts = [
    {
      name: "Ergonomic Rubber Pants",
      price: "$2,665.56",
      sold: 128,
      category: "Apparel",
      description: "Top-selling ergonomic trousers",
      abbr: "ERP",
    },
    { name: "Putler Starter-Monthly", price: "$1,388.98", sold: 96, category: "SaaS", description: "Monthly starter plan", abbr: "PSM" },
    { name: "Cardigan", price: "$1,245.00", sold: 84, category: "Apparel", description: "Premium knit cardigan", abbr: "CRD" },
    { name: "Chair", price: "$1,100.50", sold: 72, category: "Furniture", description: "Ergonomic office chair", abbr: "CHR" },
    { name: "Table Lamp", price: "$999.99", sold: 65, category: "Home", description: "LED table lamp", abbr: "TLP" },
  ];

  const bg = darkMode ? "bg-[#050f2c]" : "bg-gray-100";
  const boxText = darkMode ? "text-white" : "text-black";
  const headerBg = darkMode ? "bg-[#030a1f]" : "bg-gray-200";

  // Local state specifically for Net Sales card UI (matching screenshot numbers)
  const netDailyAvg = "$492.50";
  const netMRR = "$1,028.71";
  const netSalesSoFar = "$7,684.68";
  const todayValue = "$47.99";
  const yesterdayValue = "$9.99";
  const forecastText = "Forecast: $15,892 - $127,428";

  const applyTopCompare = () => {
    if (topPrimaryTemp && topPrimaryTemp.length === 2) {
      setMainDates(topPrimaryTemp);
    }
    if (topCompareTemp && topCompareTemp.length === 2) {
      setCompareDates(topCompareTemp);
    }
    setShowTopCompare(false);
  };

  const formatCurrency = (num) => {
    if (num === null || num === undefined || isNaN(num)) return "-$0";
    return `$${Number(num).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  };

  const getPriceForTimeframe = (timeframe) => {
    if (timeframe === "Daily") {
      const last = visibleValues[visibleValues.length - 1] ?? 0;
      return formatCurrency(last);
    } else if (timeframe === "Yesterday") {
      const yesterday = visibleValues[visibleValues.length - 2] ?? visibleValues[visibleValues.length - 1] ?? 0;
      return formatCurrency(yesterday);
    } else {
      const sum = visibleValues.reduce((s, v) => s + (Number(v) || 0), 0);
      return formatCurrency(sum);
    }
  };

  const priceBoxValue = getPriceForTimeframe(netTimeframe);

  const netSalesChartData = getNetSalesChartData(netTimeframe);

  // Shared sizing style so overview-related cards are equal height
  const equalCardStyle = { maxHeight: 300, minHeight: 300 };

  const recentEvents = [
    { name: "John Doe", id: "#C10234", items: 3, price: "$120.00", date: "12 Sep 2025", status: "Complete" },
    { name: "Sarah Lee", id: "#C10567", items: 1, price: "$45.00", date: "12 Sep 2025", status: "Complete" },
    { name: "Michael Smith", id: "#C10921", items: 5, price: "$250.00", date: "11 Sep 2025", status: "Complete" },
    { name: "Emily Johnson", id: "#C11234", items: 2, price: "$80.00", date: "11 Sep 2025", status: "Complete" },
    { name: "Liam Martinez", id: "#C11500", items: 4, price: "$160.00", date: "11 Sep 2025", status: "Refunded" },
    { name: "Olivia Brown", id: "#C11876", items: 2, price: "$70.00", date: "10 Sep 2025", status: "Complete" },
    { name: "Noah Wilson", id: "#C12045", items: 3, price: "$110.00", date: "10 Sep 2025", status: "Complete" },
    { name: "Ava Davis", id: "#C12333", items: 1, price: "$50.00", date: "09 Sep 2025", status: "Failed" },
    { name: "Mason Reed", id: "#C12567", items: 6, price: "$310.00", date: "09 Sep 2025", status: "Complete" },
    { name: "Sophia Turner", id: "#C12890", items: 2, price: "$95.00", date: "08 Sep 2025", status: "Complete" },
    { name: "Lucas Perez", id: "#C13011", items: 7, price: "$420.00", date: "08 Sep 2025", status: "Complete" },
    { name: "Charlotte Hill", id: "#C13321", items: 1, price: "$25.00", date: "07 Sep 2025", status: "Complete" },
    { name: "Ethan Scott", id: "#C13542", items: 8, price: "$520.00", date: "07 Sep 2025", status: "Complete" },
    { name: "Amelia Green", id: "#C13800", items: 2, price: "$78.00", date: "06 Sep 2025", status: "Complete" },
    { name: "James Baker", id: "#C14012", items: 3, price: "$140.00", date: "06 Sep 2025", status: "Complete" },
    { name: "Mia Carter", id: "#C14234", items: 4, price: "$199.00", date: "05 Sep 2025", status: "Complete" },
    { name: "Benjamin Diaz", id: "#C14567", items: 2, price: "$89.00", date: "05 Sep 2025", status: "Complete" },
    { name: "Harper Brooks", id: "#C14890", items: 5, price: "$245.00", date: "04 Sep 2025", status: "Complete" },
    { name: "Elijah Flores", id: "#C15000", items: 6, price: "$300.00", date: "04 Sep 2025", status: "Complete" },
    { name: "Evelyn Diaz", id: "#C15222", items: 3, price: "$130.00", date: "03 Sep 2025", status: "Complete" },
    { name: "Alexander Moore", id: "#C15444", items: 2, price: "$75.00", date: "02 Sep 2025", status: "Complete" },
    { name: "Isabella Ward", id: "#C15666", items: 1, price: "$39.00", date: "01 Sep 2025", status: "Complete" },
    { name: "Henry Young", id: "#C15888", items: 9, price: "$640.00", date: "31 Aug 2025", status: "Complete" },
    { name: "Scarlett King", id: "#C16000", items: 2, price: "$98.00", date: "30 Aug 2025", status: "Complete" },
    { name: "Owen Reed", id: "#C16222", items: 3, price: "$120.00", date: "29 Aug 2025", status: "Disputed" },
    { name: "Victoria Lane", id: "#C16444", items: 1, price: "$22.00", date: "28 Aug 2025", status: "Complete" },
    { name: "Wyatt Fox", id: "#C16666", items: 2, price: "$60.00", date: "27 Aug 2025", status: "Complete" },
    { name: "Grace Neal", id: "#C16888", items: 4, price: "$180.00", date: "26 Aug 2025", status: "Complete" },
    { name: "Jack Knight", id: "#C17000", items: 3, price: "$110.00", date: "25 Aug 2025", status: "Complete" },
  ];

  const statusColor = (s) => {
    if (!s) return "bg-gray-400";
    if (s.toLowerCase().includes("refund") || s.toLowerCase().includes("refunded")) return "bg-yellow-500";
    if (s.toLowerCase().includes("failed") || s.toLowerCase().includes("disputed")) return "bg-red-500";
    return "bg-green-500";
  };

  return (
    <div className={`${darkMode ? "bg-[#030a1f] text-white" : "bg-white text-black"} p-4 sm:p-6 min-h-screen font-sans transition-colors duration-500 text-sm`}>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .glass-effect {
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.04);
        }
        .dark .glass-effect {
          background: rgba(0, 0, 0, 0.24);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .btn-3d { transition: all 0.2s ease; box-shadow: 0 4px 0 rgba(0,0,0,0.18), 0 6px 16px rgba(0,0,0,0.12); }
        .btn-3d:active { transform: translateY(4px); box-shadow: none; }
      `}</style>

      {/* Header */}
      <header className={`${headerBg} flex justify-between items-center p-3 sm:p-4 rounded-lg shadow-2xl transition-colors duration-500 sticky top-0 z-50 glass-effect`}>
        <div className="flex items-center gap-3">
          {/* <-- LOGO IMAGE (replaced text) --> */}
          <div className="flex items-center">
            <img src={logo} alt="A2Key" className="h-6 sm:h-8 object-contain" />
            <span className="sr-only">A2Key</span>
          </div>

          <nav className="hidden md:flex gap-3 text-sm">
            {["Home", "Analytics", "Reports", "Settings"].map((item) => (
              <a key={item} href="#" className="transition-colors duration-300">{item}</a>
            ))}
          </nav>
          <button
            className="md:hidden ml-1 p-2 rounded-lg hover:bg-white/10 btn-3d"
            onClick={() => setMobileNavOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {mobileNavOpen ? (
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        <div className="flex items-center gap-3 relative">
          <div className="relative" ref={topCompareRef}>
            <button
              onClick={() => {
                setTopPrimaryTemp(mainDates);
                setTopCompareTemp(compareDates);
                setShowTopCompare(!showTopCompare);
              }}
              className="px-3 py-1 bg-indigo-600 rounded-lg text-white hover:bg-indigo-700 transition-colors duration-200 text-sm btn-3d"
            >
              Compare
            </button>
            {showTopCompare && (
              <div className={`absolute right-0 mt-2 p-4 rounded-lg shadow-2xl z-50 glass-effect ${darkMode ? "text-white" : "text-black"}`} style={{ minWidth: 320, maxWidth: "95vw" }}>
                <div className="flex flex-col md:flex-row gap-3 items-start">
                  <div className="flex flex-col w-full md:w-auto">
                    <label className="mb-1 text-sm">Primary</label>
                    <RangePicker
                      value={topPrimaryTemp}
                      onChange={(dates) => setTopPrimaryTemp(dates)}
                      format="DD MMM YYYY"
                      className="p-2 rounded-lg border w-full md:w-80"
                    />
                  </div>
                  <div className="flex flex-col w-full md:w-auto">
                    <label className="mb-1 text-sm">Compare</label>
                    <RangePicker
                      value={topCompareTemp}
                      onChange={(dates) => setTopCompareTemp(dates)}
                      format="DD MMM YYYY"
                      className="p-2 rounded-lg border w-full md:w-80"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 mt-3">
                  <button
                    onClick={() => setShowTopCompare(false)}
                    className={`px-3 py-1 rounded-lg border btn-3d ${darkMode ? "border-gray-600" : "border-gray-300"}`}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={applyTopCompare}
                    className="px-3 py-1 rounded-lg bg-purple-500 text-white hover:bg-purple-600 btn-3d"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile nav menu */}
      {mobileNavOpen && (
        <div className={`mt-2 p-3 rounded-lg shadow ${darkMode ? "bg-[#050f2c]" : "bg-white"} sticky top-16 z-40 glass-effect`}>
          <nav className="flex flex-col gap-2 text-sm">
            {["Home", "Analytics", "Reports", "Settings"].map((item) => (
              <a key={item} href="#" className="block py-1 transition-colors duration-300">{item}</a>
            ))}
          </nav>
        </div>
      )}

      {/* Account Balance */}
      <div className="mt-4 p-3 rounded-lg shadow text-right font-semibold transition-colors duration-500 text-sm glass-effect" style={darkMode ? {backgroundColor: "rgba(5, 15, 44, 0.7)"} : {}}>
        <div>Account Balance: $12,345.67</div>
      </div>

      {/* First Row */}
      {/* Layout changed: use flex so we can set explicit percentage widths on md+ screens:
          - 1st card: 40%
          - 2nd card: 40%
          - 3rd card: 20%
          On small screens they stack (w-full).
      */}
      <div className="flex flex-col md:flex-row gap-4 sm:gap-6 mt-6 items-stretch">
        {/* Net Sales Card (40% width on md+) */}
        <div className={`${bg} p-4 rounded-xl shadow-xl transition-colors duration-500 flex flex-col h-full overflow-hidden glass-effect w-full md:w-[40%]`} style={{ maxHeight: 310 }}>
          {/* Top row inside card: left big title/amount, center Today/Yesterday, right Daily Avg/MRR */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="mb-1">
                <div className="text-sm text-gray-300">Sep 2025 Sales so far...</div>
                {/* Reduced font size to prevent clipping */}
                <div className="text-xl sm:text-2xl font-bold">{netSalesSoFar}</div>
              </div>
              <div className="text-[11px] text-gray-400">Overview of sales — same features as screenshot (chart, compare, targets).</div>
            </div>

            <div className="flex flex-col items-start gap-2 min-w-[95px]">
              <div className={`p-1 rounded-lg w-full text-left ${darkMode ? "bg-[#030a1f]" : "bg-white"} glass-effect`}>
                <div className="text-[10px] text-gray-300">Today</div>
                <div className="font-semibold text-sm">{todayValue}</div>
              </div>
              <div className={`p-1 rounded-lg w-full text-left ${darkMode ? "bg-[#030a1f]" : "bg-white"} glass-effect`}>
                <div className="text-[10px] text-gray-300">Yesterday</div>
                <div className="font-semibold text-sm">{yesterdayValue}</div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2 min-w-[120px]">
              <div className={`p-1 rounded-lg w-full text-right ${darkMode ? "bg-[#030a1f]" : "bg-white"} glass-effect`}>
                <div className="text-[10px] text-gray-300">Daily Average</div>
                <div className="font-bold text-sm">{netDailyAvg}</div>
              </div>
              <div className={`p-1 rounded-lg w-full text-right ${darkMode ? "bg-[#030a1f]" : "bg-white"} glass-effect`}>
                <div className="text-[10px] text-gray-300">MRR</div>
                <div className="font-bold text-sm">{netMRR}</div>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="mt-3" style={{ minHeight: 60 }}>
            <Line data={netSalesChartData} options={netSalesChartOptions} />
          </div>

          {/* Footer small boxes: left Sales target & Set now, center Forecast, right Historic */}
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-2 items-start">
            {/* Left */}
            <div className={`p-2 rounded-lg ${darkMode ? "bg-[#030a1f]" : "bg-white"} shadow-sm glass-effect`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xm text-gray-300">Sales target</div>
                  <div className="font-semibold text-base">$25,000</div>
                </div>
                <div className="text-sm text-green-400 font-medium">62%</div>
              </div>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div className="h-2 rounded-full" style={{ background: "#0db19a", width: "62%" }}></div>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <div className="text-xs text-gray-400">You have not set a goal</div>
                <button className="px-2 py-1 rounded-lg bg-purple-600 text-white hover:bg-purple-700 text-xs btn-3d">
                  Set now
                </button>
              </div>
            </div>

            {/* Center */}
            <div className={`p-2 rounded-lg ${darkMode ? "bg-[#030a1f]" : "bg-white"} shadow-sm flex flex-col justify-center glass-effect`}>
              <div className="text-sm text-gray-300">Forecast</div>
              <div className="mt-1 font-semibold text-sm">{forecastText}</div>
            </div>

            {/* Right (Historic list like screenshot) */}
            <div className={`p-2 rounded-lg ${darkMode ? "bg-[#030a1f]" : "bg-white"} shadow-sm glass-effect`}>
              <div className="text-sm text-gray-310 mb-2">Historic</div>
              <div className="flex flex-col hide-scrollbar overflow-y-auto max-h-28">
                {[ 
                  { month: "Aug 2025", value: "$19,964.59" },
                  { month: "Sep 2024", value: "$19,526.66" },
                  { month: "Aug 2024", value: "$4,932.48" },
                  { month: "Jul 2024", value: "$11,200.00" },
                  { month: "Jun 2024", value: "$7,450.00" },
                  { month: "May 2024", value: "$6,200.00" },
                  { month: "Apr 2024", value: "$5,300.00" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-1">
                    <div className="text-sm">{item.month}</div>
                    <div className="font-semibold text-sm">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Activity Box (40% width on md+) */}
        <div className={`${bg} p-2 rounded-xl shadow-xl transition-colors duration-500 h-full overflow-auto flex flex-col glass-effect w-full md:w-[40%]`} style={{ maxHeight: 300 }}>
          <div className="flex items-center justify-between mb-2">
            <h2 className={`font-semibold ${boxText} ${darkMode ? "bg-[#050a1f] px-2 py-1 rounded-lg" : "bg-white px-2 py-1 rounded-lg"} text-sm`}>Activity</h2>
            <div>
              <label htmlFor="activity-filter" className="sr-only">Filter activity</label>
              <select
                id="activity-filter"
                value={activityFilter}
                onChange={(e) => setActivityFilter(e.target.value)}
                className={`text-sm p-1 rounded-lg border ${darkMode ? "bg-[#030a1f] text-white border-gray-600" : "bg-white text-black border-gray-300"}`}
                aria-label="Filter activity"
              >
                <option>All</option>
                <option>Sales</option>
                <option>Refunds</option>
                <option>Disputes</option>
                <option>Failed</option>
                <option>Transfer</option>
              </select>
            </div>
          </div>
          <ul className="mt-1 space-y-2 overflow-auto flex-1 hide-scrollbar">
            {filteredActivity.map((item, idx) => (
              <li
                key={idx}
                className={`${darkMode ? "bg-[#030a1f] hover:bg-[#081738]" : "bg-gray-200 hover:bg-gray-300"} p-2 rounded-lg cursor-pointer transition-colors flex justify-between items-center text-sm glass-effect`}
              >
                <span>{item.text}</span>
                <span className="text-xs px-2 py-0.5 rounded-md bg-black/10 dark:bg-white/10">{item.type}</span>
              </li>
            ))}
            {filteredActivity.length === 0 && (
              <li className="p-2 text-sm text-gray-400">
                No activity for selected filter.
              </li>
            )}
          </ul>
        </div>

        {/* Last 3 Months (20% width on md+) */}
        <div className={`${bg} p-4 rounded-xl shadow-xl transition-colors duration-500 flex flex-col h-full overflow-hidden glass-effect w-full md:w-[20%]`} style={{ maxHeight: 300 }}>
          <h2 className="font-semibold text-sm">Last 3 Months</h2>
          <p className="text-sm text-gray-300">Revenue summary</p>
          <div className="flex-1 overflow-auto hide-scrollbar mt-3">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-gray-700 dark:divide-gray-600"> 
                <tr>
                  <td className="py-3">Revenue</td>
                  <td className="py-3 text-right font-bold">$61,257</td>
                  <td className="py-3 text-right text-green-400">+7%</td>
                </tr>
                <tr>
                  <td className="py-3">ARPU</td>
                  <td className="py-3 text-right font-semibold">$115</td>
                  <td className="py-3 text-right text-green-400">+11%</td>
                </tr>
                <tr>
                  <td className="py-3">Visitors</td>
                  <td className="py-3 text-right font-bold">0</td>
                  <td className="py-3 text-right text-gray-300">—</td>
                </tr>
                <tr>
                  <td className="py-3">Conversion</td>
                  <td className="py-3 text-right font-bold">0%</td>
                  <td className="py-3 text-right text-gray-300">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Overview Section, Date Picker & Segments */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mt-8 mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="text-lg sm:text-xl font-bold">Overview</h2>
          <div>
            <label htmlFor="overview-range" className="sr-only">Select range</label>
            <select
              id="overview-range"
              value={timeRange}
              onChange={(e) => {
                const selected = e.target.value;
                const opt = rangeOptions.find((r) => r.label === selected);
                if (opt) handleQuickRange(opt.label, opt.days);
              }}
              className={`ml-2 p-2 rounded-lg border text-sm ${darkMode ? "bg-[#030a1f] text-white border-gray-600" : "bg-white text-black border-gray-300"}`}
              aria-label="Quick range selector"
            >
              {rangeOptions.map((r) => (
                <option key={r.label} value={r.label}>{r.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="w-full md:w-auto">
            <RangePicker
              value={mainDates}
              onChange={(dates) => setMainDates(dates)}
              format="DD MMM YYYY"
              className="p-2 rounded-lg border w-full md:w-80 text-sm"
            />
          </div>
          <select
            value={selectedSegment}
            onChange={(e) => setSelectedSegment(e.target.value)}
            className={`p-2 rounded-lg border transition-colors duration-200 text-sm ${darkMode ? "bg-[#030a1f] text-white border-gray-600 hover:bg-[#081738]" : "bg-white text-black border-gray-400 hover:bg-gray-200"}`}
          >
            <option>All Segments</option>
            <option>User Defined</option>
            <option>Test</option>
          </select>
          <div className="relative">
            <button
              onClick={() => setShowCompare(!showCompare)}
              className="px-3 py-1 bg-purple-500 rounded-lg text-white hover:bg-purple-600 transition-colors duration-200 text-sm btn-3d"
            >
              Compare With
            </button>
            {showCompare && (
              <div className="absolute top-full left-0 mt-2 bg-white dark:bg-[#030a1f] p-3 rounded-lg shadow-2xl flex flex-col gap-3 z-10 w-full md:w-auto glass-effect">
                <RangePicker
                  value={compareDates}
                  onChange={(dates) => setCompareDates(dates)}
                  format="DD MMM YYYY"
                  className="p-2 rounded-lg border w-full md:w-80"
                />
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Previous Period: {" "}
                  <span className="font-semibold text-green-400">
                    {prevCompareDates[0].format("DD MMM YYYY")}
                  </span>{" "}
                  - {" "}
                  <span className="font-semibold text-green-400">
                    {prevCompareDates[1].format("DD MMM YYYY")}
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Overview Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <div className={`${bg} p-4 rounded-xl shadow-xl transition-colors duration-500 glass-effect`} style={equalCardStyle}>
          <h2 className="font-semibold text-sm">Net Sales</h2>
          <p className="text-xl font-bold">$9,115.88 <span className="text-red-500">-47%</span></p>
          <p className="text-gray-300 text-sm">Daily Avg: {computedDailyAvg}</p>
          <div style={{ height: 140, minHeight: 120 }}>
            <Line data={getNetSalesChartData("Monthly")} options={responsiveChartOptions} />
          </div>
        </div>
        <div className={`${bg} p-4 rounded-xl shadow-xl transition-colors duration-500 glass-effect`} style={equalCardStyle}>
          <h2 className="font-semibold text-sm">Customers</h2>
          <p className="text-xl font-bold">144 <span className="text-red-500">-34%</span></p>
          <p className="text-sm">Orders: 175 <span className="text-red-500">-29%</span></p>
          <div className="mt-3">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-gray-700 dark:divide-gray-600">
                <tr>
                  <td className="py-2">ARPPU</td>
                  <td className="py-2 text-right font-semibold">$81.57</td>
                  <td className="py-2 text-right text-red-500">-12%</td>
                </tr>
                <tr>
                  <td className="py-2">Disputes</td>
                  <td className="py-2 text-right font-semibold">-</td>
                  <td className="py-2 text-right text-gray-300">-</td>
                </tr>
                <tr>
                  <td className="py-2">Failed Orders</td>
                  <td className="py-2 text-right font-semibold">115</td>
                  <td className="py-2 text-right"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className={`${bg} p-4 rounded-xl shadow-xl transition-colors duration-500 glass-effect`} style={equalCardStyle}>
          <h2 className="font-semibold text-sm">Visitors</h2>
          <p className="text-xl font-bold">779,702</p>
          <p className="text-sm">Conversion Rate: 3% <span className="text-green-500">+32%</span></p>
          <div style={{ height: 140, minHeight: 120 }}>
            <Line data={visitorsData} options={responsiveChartOptions} />
          </div>
        </div>
      </div>

      {/* Third Row: 4 Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-6">
        {/* MRR */}
        <div className={`${bg} p-4 rounded-xl shadow-xl transition-colors duration-500 glass-effect`} style={equalCardStyle}>
          <h2 className="font-semibold text-sm">MRR</h2>
          <p className="text-xl font-bold">
            $890.10 <span className="text-red-500">-31%</span>
          </p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Churn Rate</span>
              <span>5%</span>
            </div>
            <div className="flex justify-between">
              <span>Active Subscriptions</span>
              <span>1,230</span>
            </div>
          </div>
          <div className="mt-4">
            <svg className="w-full h-12" viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polyline
                points="0,15 10,10 20,20 30,8 40,18 50,12 60,22 70,14 80,25 90,10 100,15"
                stroke="#4F46E5"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Top Customers */}
        <div className={`${bg} p-0 rounded-xl shadow-xl transition-colors duration-500 overflow-hidden glass-effect`} style={equalCardStyle}>
          <div className="h-full flex flex-col">
            <div className={`p-4 sticky top-0 z-10 ${darkMode ? 'bg-[#050f2c]' : 'bg-white'} border-b border-gray-700 glass-effect`}>
              <h2 className="font-semibold text-sm">{`Top 20 Customers`}</h2>
            </div>
            <div className="p-4 overflow-y-auto hide-scrollbar" style={{ flex: 1 }}>
              <ul className="divide-y divide-gray-200 dark:divide-gray-700 text-sm">
                {topCustomers.map((customer, index) => (
                  <li key={index} className="flex justify-between py-2">
                    <span>{customer.name}</span>
                    <span className="font-medium">{customer.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className={`${bg} p-0 rounded-xl shadow-xl transition-colors duration-500 overflow-hidden glass-effect`} style={equalCardStyle}>
          <div className="h-full flex flex-col">
            <div className={`p-4 sticky top-0 z-10 ${darkMode ? 'bg-[#050f2c]' : 'bg-white'} border-b border-gray-700 glass-effect`}>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-sm">Top 20 Products</h2>
                <span className="text-xs text-gray-400">Showing top products by revenue</span>
              </div>
            </div>
            <div className="p-4 overflow-auto hide-scrollbar" style={{ flex: 1 }}>
              <table className="w-full text-sm table-auto">
                <thead>
                  <tr className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} text-xs uppercase tracking-wider`}>
                    <th className="text-left py-2">Product</th>
                    <th className="text-right py-2">Price</th>
                    <th className="text-right py-2">Sold</th>
                    <th className="text-right py-2">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700 dark:divide-gray-600">
                  {topProducts.map((p, i) => (
                    <tr key={i} className={`transition-colors ${darkMode ? 'hover:bg-white/3' : 'hover:bg-gray-100'}`}>
                      <td className="py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-md flex items-center justify-center font-semibold text-xs" style={{ background: darkMode ? '#030a1f' : '#eef2ff' }}>
                            {p.abbr}
                          </div>
                          <div>
                            <div className="font-medium">{p.name}</div>
                            <div className="text-xs text-gray-400">{p.description}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 text-right font-semibold">{p.price}</td>
                      <td className="py-3 text-right">{p.sold}</td>
                      <td className="py-3 text-right">
                        <span className="text-xs px-2 py-0.5 rounded-md bg-black/10 dark:bg-white/10">{p.category}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quality Check */}
        <div className={`${bg} p-4 rounded-xl shadow-xl transition-colors duration-500 glass-effect`} style={equalCardStyle}>
          <h2 className="font-semibold text-lg text-sm">Quality Check</h2>
          <p className="mt-2 text-green-400">All systems operational ✅</p>
          <p className="mt-1 text-gray-300 text-sm">No pending alerts</p>
          <div className="my-3 border-t border-gray-600"></div>
          <div className="w-full">
            <table className="w-full text-sm text-left">
              <tbody className="divide-y divide-gray-700 text-sm">
                <tr>
                  <td className="py-2 font-semibold text-blue-400">Transactions</td>
                  <td className="py-2 text-gray-300">24 success • 2 pending • 1 fail</td>
                </tr>
                <tr>
                  <td className="py-2 font-semibold text-purple-400">Emails</td>
                  <td className="py-2 text-gray-300">52 sent • 14 replies • 1 bounce</td>
                </tr>
                <tr>
                  <td className="py-2 font-semibold text-yellow-400">Locations</td>
                  <td className="py-2 text-gray-300">Dhaka • New York • London</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Events */}
      <div className={`${bg} p-4 rounded-xl shadow-xl mt-6 transition-colors duration-500 glass-effect`}>
        <h2 className="font-semibold text-lg mb-3">Recent Events</h2>
        <div className="overflow-auto hide-scrollbar rounded-lg" style={{ maxHeight: 320 }}>
          <table className="w-full text-sm text-left border-collapse">
            <thead className="sticky top-0 z-30">
              <tr style={{ background: darkMode ? "#050f2c" : "#0b3b7a" }}>
                <th className="px-4 py-3 text-white font-medium">Name</th>
                <th className="px-4 py-3 text-white font-medium">Customer ID</th>
                <th className="px-4 py-3 text-white font-medium">Items</th>
                <th className="px-4 py-3 text-white font-medium">Price</th>
                <th className="px-4 py-3 text-white font-medium hidden md:table-cell">Date</th>
                <th className="px-4 py-3 text-white font-medium">Status</th>
              </tr>
            </thead>
            <tbody className={`${darkMode ? "text-gray-200" : "text-gray-800"}`}>
              {recentEvents.map((ev, idx) => (
                <tr key={idx} className={`border-b ${darkMode ? "border-gray-700" : "border-gray-200"} hover:bg-white/3 transition-colors`}>
                  <td className="px-4 py-3 font-medium">{ev.name}</td>
                  <td className="px-4 py-3">{ev.id}</td>
                  <td className="px-4 py-3">{ev.items}</td>
                  <td className="px-4 py-3 text-green-400 font-semibold">{ev.price}</td>
                  <td className="px-4 py-3 hidden md:table-cell">{ev.date}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-1 text-xs rounded ${statusColor(ev.status)} text-white`}>
                      {ev.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;