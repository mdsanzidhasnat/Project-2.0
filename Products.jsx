import React, { useState, useMemo, useRef, useEffect } from "react";

export default function ProductsDashboard() {
  const [activeTab, setActiveTab] = useState("list");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("netSold");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Compare calendar states
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [rangeAFrom, setRangeAFrom] = useState("");
  const [rangeATo, setRangeATo] = useState("");
  const [rangeBFrom, setRangeBFrom] = useState("");
  const [rangeBTo, setRangeBTo] = useState("");

  const popupRef = useRef(null);
  const calendarBtnRef = useRef(null);

  // Responsive state
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target) &&
        calendarBtnRef.current &&
        !calendarBtnRef.current.contains(e.target)
      ) {
        setCalendarOpen(false);
      }
    }
    if (calendarOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [calendarOpen]);

  const styles = {
    page: {
      minHeight: "100vh",
      width: "100%",
      background: "#0b1020",
      color: "#eaeef9",
      fontFamily:
        'Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial',
      boxSizing: "border-box",
      overflowX: "hidden",
      padding: 0, // ensure full edge-to-edge
    },
    // Full width container (no left/right gap)
    container: {
      width: "100%",
      display: "flex",
      gap: 20,
      boxSizing: "border-box",
      padding: 0, // removed side padding so page is full-width
      maxWidth: "100%",
      margin: 0,
    },
    // header full width and sticky
    headerWrap: {
      position: "sticky",
      top: 0,
      left: 0,
      width: "100%",
      zIndex: 120,
      padding: "12px 0",
      background: "#0b1020",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    },
    header: {
      display: "flex",
      alignItems: isMobile ? "flex-start" : "center",
      justifyContent: "space-between",
      gap: 12,
      marginBottom: 16,
      flexDirection: isMobile ? "column" : "row",
      width: "100%",
      maxWidth: "100%", // allow full width
      margin: 0, // remove center margin so it spans edge-to-edge
      padding: 0, // remove internal horizontal padding
    },
    titleWrap: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      width: isMobile ? "100%" : "auto",
      justifyContent: isMobile ? "space-between" : "flex-start",
    },
    dot: {
      width: 10,
      height: 10,
      borderRadius: 999,
      background: "linear-gradient(135deg, #7c5cff, #2ec5ff)",
      boxShadow: "0 0 0 4px rgba(124,92,255,0.15)",
    },
    title: { fontSize: isMobile ? 20 : 26, fontWeight: 700, letterSpacing: 0.2 },
    tabBar: {
      display: "inline-flex",
      background: "#121938",
      border: "1px solid #1f2b5b",
      borderRadius: 14,
      padding: 4,
      gap: 4,
      boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.03)",
      marginLeft: isMobile ? 0 : 12,
    },
    tabBtn: (active) => ({
      appearance: "none",
      cursor: "pointer",
      border: "none",
      background: active ? "linear-gradient(135deg, #2ec5ff, #7c5cff)" : "transparent",
      color: active ? "#0b1020" : "#c8d2f2",
      padding: "8px 12px",
      borderRadius: 8,
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: 0.4,
      transition: "transform 120ms ease, background 160ms ease, color 160ms ease",
      boxShadow: active ? "0 6px 18px rgba(46,197,255,0.15)" : "none",
      outline: "none",
    }),
    // layout: left sidebar + main
    layout: {
      display: "flex",
      gap: 20,
      width: "100%",
      maxWidth: "100%", // full width
      margin: 0, // no auto centering
      alignItems: "flex-start",
      boxSizing: "border-box",
      padding: 0, // remove side padding
    },
    sidebar: {
      width: isMobile ? "100%" : 260,
      minWidth: isMobile ? "100%" : 220,
      background: "#071026",
      border: "1px solid #16284e",
      padding: 12,
      borderRadius: 12,
      boxSizing: "border-box",
      position: "relative",
    },
    sidebarSectionTitle: { fontSize: 13, color: "#c8d2f2", marginBottom: 8, fontWeight: 700 },
    checkboxRow: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 8,
      justifyContent: "space-between",
    },
    checkboxLabel: { fontSize: 13, color: "#c8d2f2" },
    clearFiltersRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 },
    clearBtnSmall: {
      background: "transparent",
      border: "1px solid #2b3a66",
      color: "#c8d2f2",
      padding: "6px 8px",
      borderRadius: 8,
      cursor: "pointer",
      fontSize: 13,
    },
    // 📌 KPI section styles
    kpiRow: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)",
      gap: 16,
      marginBottom: 24,
      width: "100%",
    },
    kpiCard: {
      background: "#0f1531",
      border: "1px solid #1c2755",
      borderRadius: 16,
      padding: 16,
      boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
      display: "flex",
      flexDirection: "column",
      gap: 6,
    },
    kpiTitle: { fontSize: 13, color: "#c8d2f2", fontWeight: 500 },
    kpiValue: { fontSize: 20, fontWeight: 800 },
    kpiSub: { fontSize: 13, color: "#9aa8d6" },
    kpiChange: (negative) => ({
      fontSize: 13,
      fontWeight: 600,
      color: negative ? "#ff5c5c" : "#2ec5ff",
    }),
    toolbar: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      marginTop: 12,
      marginBottom: 20,
      flexWrap: "wrap",
      flexDirection: isMobile ? "column" : "row",
      width: "100%",
    },
    search: {
      flex: isMobile ? "0 0 100%" : 1,
      minWidth: isMobile ? "100%" : 200,
      background: "#0f1531",
      border: "1px solid #1b2652",
      borderRadius: 12,
      padding: "10px 12px",
      color: "#eaeef9",
      outline: "none",
      boxSizing: "border-box",
    },
    dropdownContainer: { position: "relative" },
    dropdownButton: {
      background: "#0f1531",
      border: "1px solid #1b2652",
      color: "#eaeef9",
      padding: "10px 12px",
      borderRadius: 12,
      cursor: "pointer",
      minWidth: isMobile ? 140 : 180,
      textAlign: "left",
      boxSizing: "border-box",
    },
    dropdownList: {
      position: "absolute",
      top: "100%",
      left: 0,
      right: 0,
      background: "#121938",
      border: "1px solid #1b2652",
      borderRadius: 8,
      marginTop: 4,
      boxShadow: "0 8px 16px rgba(0,0,0,0.4)",
      zIndex: 10,
      maxHeight: 240,
      overflow: "auto",
    },
    dropdownItem: {
      padding: "10px 12px",
      cursor: "pointer",
      transition: "background 0.2s",
    },
    card: {
      background: "#0f1531",
      border: "1px solid #1c2755",
      borderRadius: 16,
      padding: isMobile ? 12 : 16,
      boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
      width: "100%",
      boxSizing: "border-box",
    },
    tableWrap: {
      overflow: "auto",
      borderRadius: 12,
      border: "1px solid #1c2755",
      width: "100%",
      marginTop: 16,
    },
    table: {
      width: "100%",
      borderCollapse: "separate",
      borderSpacing: 0,
      fontSize: isMobile ? 13 : 14,
      minWidth: isMobile ? "max-content" : "100%",
    },
    th: {
      textAlign: "left",
      fontWeight: 700,
      padding: "12px 14px",
      background: "#10183a",
      borderBottom: "1px solid #203066",
      position: "sticky",
      top: 0,
      zIndex: 1,
      fontSize: isMobile ? 12 : 14,
      whiteSpace: "nowrap",
    },
    td: {
      padding: "12px 14px",
      borderBottom: "1px solid #16204a",
      fontSize: isMobile ? 13 : 14,
      whiteSpace: "nowrap",
    },
    button: {
      background: "#2ec5ff",
      border: "none",
      borderRadius: 12,
      padding: "10px 16px",
      color: "#0b1020",
      fontWeight: 700,
      cursor: "pointer",
    },
    calendarBtn: {
      border: "1px solid #1b2652",
      borderRadius: 12,
      padding: "8px 12px",
      fontSize: 12,
      background: "#0f1531",
      color: "#eaeef9",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 8,
    },
    calendarPopup: {
      position: isMobile ? "fixed" : "absolute",
      left: isMobile ? 12 : "auto",
      right: isMobile ? 12 : 0,
      bottom: isMobile ? 12 : "auto",
      top: isMobile ? "auto" : "44px",
      width: isMobile ? "calc(100% - 24px)" : 420,
      background: "#0f1531",
      border: "1px solid #1b2652",
      borderRadius: 10,
      padding: 12,
      boxShadow: "0 12px 30px rgba(0,0,0,0.45)",
      zIndex: 50,
      display: "flex",
      gap: 12,
      flexDirection: isMobile ? "column" : "row",
      boxSizing: "border-box",
    },
    calendarColumn: { display: "flex", flexDirection: "column", gap: 8, minWidth: 190 },
    dateInput: {
      background: "#0b1228",
      border: "1px solid #23325a",
      borderRadius: 8,
      padding: "8px 10px",
      color: "#eaeef9",
      outline: "none",
      fontSize: 13,
    },
    smallText: { fontSize: 12, color: "#c8d2f2", opacity: 0.9 },
    popupActions: { display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 8 },
    clearBtn: {
      background: "transparent",
      border: "1px solid #2b3a66",
      color: "#c8d2f2",
      padding: "8px 10px",
      borderRadius: 8,
      cursor: "pointer",
    },
    // mobile card row
    productRow: {
      display: "flex",
      justifyContent: "space-between",
      gap: 8,
      alignItems: "center",
      padding: "8px 0",
      borderBottom: "1px solid #16204a",
    },
    productTitle: { fontSize: 15, fontWeight: 700 },
    productMeta: { fontSize: 13, color: "#c8d2f2" },
  };

  // --- Sample products (extended to include fields used by filters) ---
  // Added 40+ products with various categories and data
  const products = [
    { id: 1, title: "Laptop Pro", stock: 12, netSold: 5, netSales: 3200, customers: 7, category: "Electronics", refundPercent: 0.0 },
    { id: 2, title: "Wireless Mouse", stock: 25, netSold: 10, netSales: 1490, customers: 2, category: "Accessories", refundPercent: 0.02 },
    { id: 3, title: "Gaming Keyboard", stock: 15, netSold: 7, netSales: 870, customers: 6, category: "Accessories", refundPercent: 0.0 },
    { id: 4, title: "Monitor HD", stock: 8, netSold: 3, netSales: 2240, customers: 1, category: "Displays", refundPercent: 0.0 },
    { id: 5, title: "External HDD", stock: 20, netSold: 15, netSales: 5450, customers: 40, category: "Storage", refundPercent: 0.06 },
    { id: 6, title: "Smartphone X", stock: 30, netSold: 22, netSales: 19800, customers: 18, category: "Electronics", refundPercent: 0.03 },
    { id: 7, title: "Bluetooth Headphones", stock: 45, netSold: 38, netSales: 4560, customers: 32, category: "Audio", refundPercent: 0.01 },
    { id: 8, title: "4K Ultra HD TV", stock: 10, netSold: 6, netSales: 7200, customers: 5, category: "Displays", refundPercent: 0.0 },
    { id: 9, title: "Tablet Mini", stock: 18, netSold: 14, netSales: 8400, customers: 12, category: "Electronics", refundPercent: 0.04 },
    { id: 10, title: "Wireless Charger", stock: 60, netSold: 52, netSales: 2600, customers: 45, category: "Accessories", refundPercent: 0.02 },
    { id: 11, title: "Gaming Console", stock: 15, netSold: 12, netSales: 6000, customers: 10, category: "Gaming", refundPercent: 0.01 },
    { id: 12, title: "Smart Watch", stock: 25, netSold: 20, netSales: 8000, customers: 18, category: "Wearables", refundPercent: 0.05 },
    { id: 13, title: "Noise Cancelling Earbuds", stock: 40, netSold: 35, netSales: 5600, customers: 30, category: "Audio", refundPercent: 0.03 },
    { id: 14, title: "Webcam HD", stock: 35, netSold: 28, netSales: 2800, customers: 25, category: "Accessories", refundPercent: 0.01 },
    { id: 15, title: "SSD 1TB", stock: 22, netSold: 18, netSales: 3600, customers: 15, category: "Storage", refundPercent: 0.0 },
    { id: 16, title: "Mechanical Keyboard", stock: 17, netSold: 14, netSales: 1680, customers: 12, category: "Accessories", refundPercent: 0.02 },
    { id: 17, title: "Gaming Mouse", stock: 28, netSold: 23, netSales: 1840, customers: 20, category: "Accessories", refundPercent: 0.01 },
    { id: 18, title: "Laptop Stand", stock: 50, netSold: 42, netSales: 2100, customers: 35, category: "Accessories", refundPercent: 0.0 },
    { id: 19, title: "USB-C Hub", stock: 38, netSold: 32, netSales: 2560, customers: 28, category: "Accessories", refundPercent: 0.02 },
    { id: 20, title: "Portable Speaker", stock: 27, netSold: 22, netSales: 2640, customers: 19, category: "Audio", refundPercent: 0.03 },
    { id: 21, title: "VR Headset", stock: 8, netSold: 5, netSales: 3500, customers: 4, category: "Gaming", refundPercent: 0.08 },
    { id: 22, title: "Fitness Tracker", stock: 33, netSold: 28, netSales: 4200, customers: 25, category: "Wearables", refundPercent: 0.04 },
    { id: 23, title: "External SSD", stock: 16, netSold: 12, netSales: 3600, customers: 10, category: "Storage", refundPercent: 0.0 },
    { id: 24, title: "Graphics Card", stock: 9, netSold: 6, netSales: 4200, customers: 5, category: "Components", refundPercent: 0.01 },
    { id: 25, title: "RAM 16GB", stock: 30, netSold: 25, netSales: 2000, customers: 22, category: "Components", refundPercent: 0.0 },
    { id: 26, title: "Motherboard", stock: 12, netSold: 8, netSales: 1600, customers: 7, category: "Components", refundPercent: 0.02 },
    { id: 27, title: "CPU Cooler", stock: 25, netSold: 20, netSales: 1200, customers: 17, category: "Components", refundPercent: 0.01 },
    { id: 28, title: "Power Supply", stock: 18, netSold: 14, netSales: 1540, customers: 12, category: "Components", refundPercent: 0.0 },
    { id: 29, title: "Gaming Chair", stock: 10, netSold: 7, netSales: 2100, customers: 6, category: "Furniture", refundPercent: 0.05 },
    { id: 30, title: "Desk Lamp", stock: 45, netSold: 40, netSales: 2000, customers: 35, category: "Furniture", refundPercent: 0.02 },
    { id: 31, title: "Monitor Arm", stock: 22, netSold: 18, netSales: 1260, customers: 15, category: "Accessories", refundPercent: 0.01 },
    { id: 32, title: "USB Microphone", stock: 17, netSold: 13, netSales: 1300, customers: 11, category: "Audio", refundPercent: 0.03 },
    { id: 33, title: "Drawing Tablet", stock: 14, netSold: 10, netSales: 3000, customers: 8, category: "Creative", refundPercent: 0.04 },
    { id: 34, title: "Action Camera", stock: 20, netSold: 16, netSales: 4800, customers: 14, category: "Electronics", refundPercent: 0.02 },
    { id: 35, title: "Drone Pro", stock: 7, netSold: 4, netSales: 3600, customers: 3, category: "Electronics", refundPercent: 0.07 },
    { id: 36, title: "Smart Home Hub", stock: 25, netSold: 20, netSales: 3000, customers: 18, category: "Smart Home", refundPercent: 0.03 },
    { id: 37, title: "Smart Bulbs", stock: 60, netSold: 52, netSales: 2600, customers: 45, category: "Smart Home", refundPercent: 0.04 },
    { id: 38, title: "Robot Vacuum", stock: 12, netSold: 9, netSales: 3600, customers: 8, category: "Appliances", refundPercent: 0.05 },
    { id: 39, title: "Air Purifier", stock: 15, netSold: 11, netSales: 3300, customers: 10, category: "Appliances", refundPercent: 0.02 },
    { id: 40, title: "Coffee Maker", stock: 20, netSold: 16, netSales: 2400, customers: 14, category: "Appliances", refundPercent: 0.03 },
    { id: 41, title: "Wireless Router", stock: 28, netSold: 23, netSales: 2300, customers: 20, category: "Networking", refundPercent: 0.01 },
    { id: 42, title: "Network Switch", stock: 18, netSold: 14, netSales: 1400, customers: 12, category: "Networking", refundPercent: 0.0 },
    { id: 43, title: "Security Camera", stock: 30, netSold: 25, netSales: 3750, customers: 22, category: "Smart Home", refundPercent: 0.04 },
    { id: 44, title: "Smart Lock", stock: 22, netSold: 18, netSales: 2700, customers: 15, category: "Smart Home", refundPercent: 0.03 },
    { id: 45, title: "Electric Kettle", stock: 35, netSold: 30, netSales: 1500, customers: 26, category: "Appliances", refundPercent: 0.02 },
  ];

  // categories extraction
  const categories = useMemo(() => {
    const set = new Set();
    products.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [products]);

  const sortOptions = [
    "stock",
    "inStock",
    "netRevenue",
    "netSold",
    "netOrder",
    "title",
    "created",
    "updated",
  ];

  // --- Filter state ---
  const [selectedCustomerRanges, setSelectedCustomerRanges] = useState([]); // values: 'lt2', '2_6', '6_13', '13_40', 'gte40'
  const [selectedQuantityRanges, setSelectedQuantityRanges] = useState([]); // '1_5','5_15','15_48','gte48'
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([]); // 'lt17.54','17.54_35.64','35.64_100.8','100.8_113.4','gte113.4'
  const [selectedRefunds, setSelectedRefunds] = useState([]); // 'notRefunded', 'lt5', '5_10', 'gte10'
  const [selectedCategories, setSelectedCategories] = useState([]);

  // utilities to toggle selection arrays
  function toggleSelection(current, setter, val) {
    if (current.includes(val)) setter(current.filter((c) => c !== val));
    else setter([...current, val]);
  }

  // counts for sidebar (computed from base products)
  const filterCounts = useMemo(() => {
    const counts = {
      customers: { lt2: 0, "2_6": 0, "6_13": 0, "13_40": 0, gte40: 0 },
      quantity: { "1_5": 0, "5_15": 0, "15_48": 0, gte48: 0 },
      price: { lt17_54: 0, "17_54_35_64": 0, "35_64_100_80": 0, "100_80_113_40": 0, gte113_40: 0 },
      refund: { notRefunded: 0, lt5: 0, "5_10": 0, gte10: 0 },
      categories: {},
    };
    products.forEach((p) => {
      // customers
      const c = p.customers ?? 0;
      if (c < 2) counts.customers.lt2++;
      else if (c >= 2 && c < 6) counts.customers["2_6"]++;
      else if (c >= 6 && c < 13) counts.customers["6_13"]++;
      else if (c >= 13 && c < 40) counts.customers["13_40"]++;
      else counts.customers.gte40++;

      // quantity (netSold)
      const q = p.netSold ?? 0;
      if (q >= 1 && q < 5) counts.quantity["1_5"]++;
      else if (q >= 5 && q < 15) counts.quantity["5_15"]++;
      else if (q >= 15 && q < 48) counts.quantity["15_48"]++;
      else if (q >= 48) counts.quantity.gte48++;
      else if (q === 5) counts.quantity["1_5"]++; // edgecases handled above

      // avg price
      const avg = p.netSold > 0 ? p.netSales / p.netSold : 0;
      if (avg < 17.54) counts.price.lt17_54++;
      else if (avg >= 17.54 && avg < 35.64) counts.price["17_54_35_64"]++;
      else if (avg >= 35.64 && avg < 100.8) counts.price["35_64_100_80"]++;
      else if (avg >= 100.8 && avg < 113.4) counts.price["100_80_113_40"]++;
      else counts.price.gte113_40++;

      // refunds
      const r = p.refundPercent ?? 0;
      if (r === 0) counts.refund.notRefunded++;
      else if (r > 0 && r < 0.05) counts.refund.lt5++;
      else if (r >= 0.05 && r < 0.1) counts.refund["5_10"]++;
      else counts.refund.gte10++;

      // categories
      const cat = p.category || "Uncategorized";
      counts.categories[cat] = (counts.categories[cat] || 0) + 1;
    });
    return counts;
  }, [products]);

  // filter matching function
  function matchesFilters(p) {
    // Customers
    if (selectedCustomerRanges.length > 0) {
      const c = p.customers ?? 0;
      const ok = selectedCustomerRanges.some((r) => {
        if (r === "lt2") return c < 2;
        if (r === "2_6") return c >= 2 && c < 6;
        if (r === "6_13") return c >= 6 && c < 13;
        if (r === "13_40") return c >= 13 && c < 40;
        if (r === "gte40") return c >= 40;
        return false;
      });
      if (!ok) return false;
    }

    // Quantity sold (netSold)
    if (selectedQuantityRanges.length > 0) {
      const q = p.netSold ?? 0;
      const ok = selectedQuantityRanges.some((r) => {
        if (r === "1_5") return q >= 1 && q < 5;
        if (r === "5_15") return q >= 5 && q < 15;
        if (r === "15_48") return q >= 15 && q < 48;
        if (r === "gte48") return q >= 48;
        return false;
      });
      if (!ok) return false;
    }

    // Average price
    if (selectedPriceRanges.length > 0) {
      const avg = p.netSold > 0 ? p.netSales / p.netSold : 0;
      const ok = selectedPriceRanges.some((r) => {
        if (r === "lt17.54") return avg < 17.54;
        if (r === "17.54_35.64") return avg >= 17.54 && avg < 35.64;
        if (r === "35.64_100.8") return avg >= 35.64 && avg < 100.8;
        if (r === "100.8_113.4") return avg >= 100.8 && avg < 113.4;
        if (r === "gte113.4") return avg >= 113.4;
        return false;
      });
      if (!ok) return false;
    }

    // Refund percent
    if (selectedRefunds.length > 0) {
      const r = p.refundPercent ?? 0;
      const ok = selectedRefunds.some((s) => {
        if (s === "notRefunded") return r === 0;
        if (s === "lt5") return r > 0 && r < 0.05;
        if (s === "5_10") return r >= 0.05 && r < 0.1;
        if (s === "gte10") return r >= 0.1;
        return false;
      });
      if (!ok) return false;
    }

    // Categories
    if (selectedCategories.length > 0) {
      if (!selectedCategories.includes(p.category)) return false;
    }

    return true;
  }

  // Apply query + filters + sorting
  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchesQuery = !q || p.title.toLowerCase().includes(q);
      return matchesQuery && matchesFilters(p);
    });

    // basic sort
    list = [...list].sort((a, b) => {
      if (sortBy === "netSold") return b.netSold - a.netSold;
      if (sortBy === "stock") return b.stock - a.stock;
      if (sortBy === "netRevenue") return b.netSales - a.netSales;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return 0;
    });

    return list;
  }, [
    products,
    query,
    sortBy,
    selectedCustomerRanges,
    selectedQuantityRanges,
    selectedPriceRanges,
    selectedRefunds,
    selectedCategories,
  ]);

  function formatDate(d) {
    if (!d) return "—";
    try {
      const dd = new Date(d + "T00:00:00");
      return dd.toLocaleDateString();
    } catch {
      return d;
    }
  }

  function applyCompare() {
    setCalendarOpen(false);
  }

  function clearCompare() {
    setRangeAFrom("");
    setRangeATo("");
    setRangeBFrom("");
    setRangeBTo("");
  }

  function clearAllFilters() {
    setSelectedCustomerRanges([]);
    setSelectedQuantityRanges([]);
    setSelectedPriceRanges([]);
    setSelectedRefunds([]);
    setSelectedCategories([]);
  }

  const exportedCount = 45;

  return (
    <div style={styles.page}>
      {/* header outside container to be full-width / sticky */}
      <div style={styles.headerWrap}>
        <div style={styles.header}>
          <div style={styles.titleWrap}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={styles.dot} />
              <div style={styles.title}>Products Dashboard</div>
            </div>

            <div style={styles.tabBar}>
              <button
                type="button"
                onClick={() => setActiveTab("list")}
                style={styles.tabBtn(activeTab === "list")}
              >
                List
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("segments")}
                style={styles.tabBtn(activeTab === "segments")}
              >
                Segments
              </button>
            </div>
          </div>

          {/* Compare Calendar and selected ranges summary */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginTop: isMobile ? 12 : 0,
              width: isMobile ? "100%" : "auto",
              justifyContent: isMobile ? "space-between" : "flex-end",
            }}
          >
            <button
              ref={calendarBtnRef}
              onClick={() => setCalendarOpen((s) => !s)}
              style={styles.calendarBtn}
              aria-haspopup="dialog"
              aria-expanded={calendarOpen}
            >
              Compare Calendar
            </button>

            {(rangeAFrom || rangeATo || rangeBFrom || rangeBTo) && (
              <div style={{ textAlign: "right", minWidth: 140 }}>
                <div style={{ fontSize: 12, color: "#c8d2f2" }}>
                  A: {formatDate(rangeAFrom)} — {formatDate(rangeATo)}
                </div>
                <div style={{ fontSize: 12, color: "#c8d2f2" }}>
                  B: {formatDate(rangeBFrom)} — {formatDate(rangeBTo)}
                </div>
              </div>
            )}

            {calendarOpen && (
              <div style={styles.calendarPopup} ref={popupRef} role="dialog" aria-label="Compare calendar">
                <div style={styles.calendarColumn}>
                  <div style={styles.smallText}>Range A</div>
                  <input
                    type="date"
                    value={rangeAFrom}
                    onChange={(e) => setRangeAFrom(e.target.value)}
                    style={styles.dateInput}
                  />
                  <input
                    type="date"
                    value={rangeATo}
                    onChange={(e) => setRangeATo(e.target.value)}
                    style={styles.dateInput}
                  />
                </div>

                <div style={styles.calendarColumn}>
                  <div style={styles.smallText}>Range B</div>
                  <input
                    type="date"
                    value={rangeBFrom}
                    onChange={(e) => setRangeBFrom(e.target.value)}
                    style={styles.dateInput}
                  />
                  <input
                    type="date"
                    value={rangeBTo}
                    onChange={(e) => setRangeBTo(e.target.value)}
                    style={styles.dateInput}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div />
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 90 }}>
                    <button onClick={applyCompare} style={styles.button}>
                      Apply
                    </button>
                    <button onClick={clearCompare} style={styles.clearBtn}>
                      Clear
                    </button>
                    <button onClick={() => setCalendarOpen(false)} style={styles.clearBtn}>
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* main container with sidebar + content */}
      <div style={styles.container}>
        <div style={styles.layout}>
          {/* Sidebar (filters) */}
          <aside style={styles.sidebar} aria-label="Filters">
            <div style={styles.sidebarSectionTitle}>Filters</div>

            {/* Customers */}
            <div style={{ marginBottom: 12 }}>
              <div style={styles.sidebarSectionTitle}>Customers</div>
              <div>
                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedCustomerRanges.includes("lt2")}
                      onChange={() => toggleSelection(selectedCustomerRanges, setSelectedCustomerRanges, "lt2")}
                    />{" "}
                    &lt; 2
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.customers.lt2}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedCustomerRanges.includes("2_6")}
                      onChange={() => toggleSelection(selectedCustomerRanges, setSelectedCustomerRanges, "2_6")}
                    />{" "}
                    2 - 6
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.customers["2_6"]}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedCustomerRanges.includes("6_13")}
                      onChange={() => toggleSelection(selectedCustomerRanges, setSelectedCustomerRanges, "6_13")}
                    />{" "}
                    6 - 13
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.customers["6_13"]}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedCustomerRanges.includes("13_40")}
                      onChange={() => toggleSelection(selectedCustomerRanges, setSelectedCustomerRanges, "13_40")}
                    />{" "}
                    13 - 40
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.customers["13_40"]}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedCustomerRanges.includes("gte40")}
                      onChange={() => toggleSelection(selectedCustomerRanges, setSelectedCustomerRanges, "gte40")}
                    />{" "}
                    &gt;= 40
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.customers.gte40}</div>
                </div>
              </div>
            </div>

            {/* Quantity sold */}
            <div style={{ marginBottom: 12 }}>
              <div style={styles.sidebarSectionTitle}>Quantity sold</div>
              <div>
                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedQuantityRanges.includes("1_5")}
                      onChange={() => toggleSelection(selectedQuantityRanges, setSelectedQuantityRanges, "1_5")}
                    />{" "}
                    1 - 5
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.quantity["1_5"]}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedQuantityRanges.includes("5_15")}
                      onChange={() => toggleSelection(selectedQuantityRanges, setSelectedQuantityRanges, "5_15")}
                    />{" "}
                    5 - 15
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.quantity["5_15"]}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedQuantityRanges.includes("15_48")}
                      onChange={() => toggleSelection(selectedQuantityRanges, setSelectedQuantityRanges, "15_48")}
                    />{" "}
                    15 - 48
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.quantity["15_48"]}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedQuantityRanges.includes("gte48")}
                      onChange={() => toggleSelection(selectedQuantityRanges, setSelectedQuantityRanges, "gte48")}
                    />{" "}
                    &gt;= 48
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.quantity.gte48}</div>
                </div>
              </div>
            </div>

            {/* Average price */}
            <div style={{ marginBottom: 12 }}>
              <div style={styles.sidebarSectionTitle}>Average price</div>
              <div>
                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedPriceRanges.includes("lt17.54")}
                      onChange={() => toggleSelection(selectedPriceRanges, setSelectedPriceRanges, "lt17.54")}
                    />{" "}
                    &lt; $17.54
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.price.lt17_54}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedPriceRanges.includes("17.54_35.64")}
                      onChange={() => toggleSelection(selectedPriceRanges, setSelectedPriceRanges, "17.54_35.64")}
                    />{" "}
                    $17.54 - $35.64
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.price["17_54_35_64"]}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedPriceRanges.includes("35.64_100.8")}
                      onChange={() => toggleSelection(selectedPriceRanges, setSelectedPriceRanges, "35.64_100.8")}
                    />{" "}
                    $35.64 - $100.80
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.price["35_64_100_80"]}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedPriceRanges.includes("100.8_113.4")}
                      onChange={() => toggleSelection(selectedPriceRanges, setSelectedPriceRanges, "100.8_113.4")}
                    />{" "}
                    $100.80 - $113.40
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.price["100_80_113_40"]}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedPriceRanges.includes("gte113.4")}
                      onChange={() => toggleSelection(selectedPriceRanges, setSelectedPriceRanges, "gte113.4")}
                    />{" "}
                    &gt;= $113.40
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.price.gte113_40}</div>
                </div>
              </div>
            </div>

            {/* Refund Percent */}
            <div style={{ marginBottom: 12 }}>
              <div style={styles.sidebarSectionTitle}>Refund Percent</div>
              <div>
                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedRefunds.includes("notRefunded")}
                      onChange={() => toggleSelection(selectedRefunds, setSelectedRefunds, "notRefunded")}
                    />{" "}
                    Not Refunded
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.refund.notRefunded}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedRefunds.includes("lt5")}
                      onChange={() => toggleSelection(selectedRefunds, setSelectedRefunds, "lt5")}
                    />{" "}
                    &lt; 5%
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.refund.lt5}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedRefunds.includes("5_10")}
                      onChange={() => toggleSelection(selectedRefunds, setSelectedRefunds, "5_10")}
                    />{" "}
                    5 - 10%
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.refund["5_10"]}</div>
                </div>

                <div style={styles.checkboxRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedRefunds.includes("gte10")}
                      onChange={() => toggleSelection(selectedRefunds, setSelectedRefunds, "gte10")}
                    />{" "}
                    &gt;= 10%
                  </label>
                  <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.refund.gte10}</div>
                </div>
              </div>
            </div>

            {/* Attributes -> Categories */}
            <div style={{ marginBottom: 12 }}>
              <div style={styles.sidebarSectionTitle}>Attributes - Categories</div>
              <div>
                {categories.map((cat) => (
                  <div key={cat} style={styles.checkboxRow}>
                    <label style={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat)}
                        onChange={() => toggleSelection(selectedCategories, setSelectedCategories, cat)}
                      />{" "}
                      {cat}
                    </label>
                    <div style={{ color: "#9aa8d6", fontSize: 12 }}>{filterCounts.categories[cat] ?? 0}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.clearFiltersRow}>
              <div style={{ color: "#9aa8d6", fontSize: 12 }}>{/* space */}</div>
              <div>
                <button onClick={clearAllFilters} style={styles.clearBtnSmall}>
                  Clear filters
                </button>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main style={{ flex: 1, minWidth: 0, width: "100%" }}>
            {/* 📌 KPI Section */}
            <div style={styles.kpiRow}>
              <div style={styles.kpiCard}>
                <div style={styles.kpiTitle}>Top 20% Products</div>
                <div style={styles.kpiValue}>95 • 74.61%</div>
                <div style={styles.kpiChange(true)}>-3%</div>
              </div>
              <div style={styles.kpiCard}>
                <div style={styles.kpiTitle}>Others</div>
                <div style={styles.kpiValue}>$2,039.03</div>
                <div style={styles.kpiChange(true)}>-31%</div>
              </div>
              <div style={styles.kpiCard}>
                <div style={styles.kpiTitle}>Recurring Revenue</div>
                <div style={styles.kpiValue}>$7,990.97</div>
                <div style={styles.kpiChange(true)}>-13%</div>
              </div>
              <div style={styles.kpiCard}>
                <div style={styles.kpiTitle}>Gross Revenue</div>
                <div style={styles.kpiValue}>$8,032.22</div>
                <div style={styles.kpiChange(true)}>-13%</div>
              </div>
            </div>

            {/* Toolbar */}
            <div style={styles.toolbar}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, width: isMobile ? "100%" : "auto" }}>
                <div style={styles.dropdownContainer}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    style={styles.dropdownButton}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                  >
                    Sort by: {sortBy}
                  </button>
                  {dropdownOpen && (
                    <div style={styles.dropdownList} role="listbox">
                      {sortOptions.map((option) => (
                        <div
                          key={option}
                          style={styles.dropdownItem}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "#1c2755")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          onClick={() => {
                            setSortBy(option);
                            setDropdownOpen(false);
                          }}
                          role="option"
                          aria-selected={sortBy === option}
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  style={styles.search}
                />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12, width: isMobile ? "100%" : "auto", justifyContent: isMobile ? "space-between" : "flex-end" }}>
                <div style={{ color: "#c8d2f2" }}>Products Exported: {exportedCount}</div>
                <button style={styles.button}>Export</button>
              </div>
            </div>

            {/* Main Card */}
            <div style={styles.card}>
              {activeTab === "list" ? (
                isMobile ? (
                  <div>
                    {filteredProducts.length === 0 && (
                      <div style={{ padding: 12, color: "#c8d2f2" }}>No results found.</div>
                    )}
                    {filteredProducts.map((p) => (
                      <div key={p.id} style={{ marginBottom: 12, borderRadius: 10, border: "1px solid #16204a", padding: 12 }}>
                        <div style={styles.productRow}>
                          <div>
                            <div style={styles.productTitle}>{p.title}</div>
                            <div style={styles.productMeta}>Stock: {p.stock}</div>
                            <div style={{ ...styles.productMeta, marginTop: 4 }}>Category: {p.category}</div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontWeight: 800, fontSize: 14 }}>{p.netSold} sold</div>
                            <div style={styles.productMeta}>৳ {p.netSales.toLocaleString()}</div>
                            <div style={{ ...styles.productMeta, marginTop: 4 }}>Customers: {p.customers}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={styles.tableWrap}>
                    <table style={styles.table}>
                      <thead>
                        <tr>
                          <th style={styles.th}>Products</th>
                          <th style={styles.th}>Category</th>
                          <th style={styles.th}>Stocks</th>
                          <th style={styles.th}>Net Sold</th>
                          <th style={styles.th}>Avg Price</th>
                          <th style={styles.th}>Customers</th>
                          <th style={styles.th}>Net Sales</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((p) => {
                          const avg = p.netSold > 0 ? p.netSales / p.netSold : 0;
                          return (
                            <tr key={p.id}>
                              <td style={styles.td}>{p.title}</td>
                              <td style={styles.td}>{p.category}</td>
                              <td style={styles.td}>{p.stock}</td>
                              <td style={styles.td}>{p.netSold}</td>
                              <td style={styles.td}>৳ {avg ? avg.toFixed(2) : "—"}</td>
                              <td style={styles.td}>{p.customers}</td>
                              <td style={styles.td}>৳ {p.netSales.toLocaleString()}</td>
                            </tr>
                          );
                        })}
                        {filteredProducts.length === 0 && (
                          <tr>
                            <td style={styles.td} colSpan={7}>
                              No results found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )
              ) : (
                <div style={{ textAlign: "center", padding: 20 }}>Segments view coming soon...</div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}