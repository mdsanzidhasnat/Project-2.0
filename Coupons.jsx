import React, { useState, useMemo, useRef, useEffect } from "react";

export default function CouponsDashboard() {
  const [activeTab, setActiveTab] = useState("list");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("created");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Compare calendar states
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [rangeAFrom, setRangeAFrom] = useState("");
  const [rangeATo, setRangeATo] = useState("");
  const [rangeBFrom, setRangeBFrom] = useState("");
  const [rangeBTo, setRangeBTo] = useState("");

  const popupRef = useRef(null);
  const calendarBtnRef = useRef(null);

  // header ref + measured height (for adjusting table th top)
  const headerRef = useRef(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  // track window width for responsive behavior
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  const isMobile = width <= 720; // breakpoint (adjust if you want)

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

  useEffect(() => {
    function measure() {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      } else {
        setHeaderHeight(0);
      }
    }
    measure();

    function handleResize() {
      setWidth(window.innerWidth);
      measure();
    }

    window.addEventListener("resize", handleResize);
    // Also measure after fonts/images load
    window.addEventListener("load", measure);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", measure);
    };
  }, []);

  const styles = {
    // removed outer page padding so content can stretch full width
    page: {
      minHeight: "100vh",
      background: "#0b1020",
      color: "#eaeef9",
      padding: 0,
      fontFamily:
        'Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial',
    },
    // make container full width (no centered maxWidth) while keeping inner padding
    container: { width: "100%", margin: 0, maxWidth: "100%", padding: 16 },
    // original header styles — we'll merge headerSticky at render
    header: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      marginBottom: 16,
      // keep padding consistent so measured height is stable
      padding: 8,
    },
    headerSticky: {
      position: "sticky",
      top: 0,
      zIndex: 80,
      background:
        "linear-gradient(180deg, rgba(11,16,32,0.96), rgba(11,16,32,0.96))",
      backdropFilter: "saturate(120%) blur(6px)",
      boxShadow: "0 6px 20px rgba(2,6,23,0.6)",
      borderBottom: "1px solid rgba(255,255,255,0.03)",
    },
    titleWrap: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: 12,
    },
    dot: {
      width: 10,
      height: 10,
      borderRadius: 999,
      background: "linear-gradient(135deg, #7c5cff, #2ec5ff)",
      boxShadow: "0 0 0 4px rgba(124,92,255,0.15)",
    },
    title: { fontSize: 22, fontWeight: 700, letterSpacing: 0.2 },
    tabBar: {
      display: "inline-flex",
      background: "#121938",
      border: "1px solid #1f2b5b",
      borderRadius: 14,
      padding: 4,
      gap: 4,
      marginLeft: 8,
    },
    tabBtn: (active) => ({
      appearance: "none",
      cursor: "pointer",
      border: "none",
      background: active
        ? "linear-gradient(135deg, #2ec5ff, #7c5cff)"
        : "transparent",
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
    toolbar: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      marginTop: 12,
      marginBottom: 16,
    },
    search: {
      flex: "0 0 220px",
      background: "#0f1531",
      border: "1px solid #1b2652",
      borderRadius: 12,
      padding: "8px 10px",
      color: "#eaeef9",
      outline: "none",
      fontSize: 14,
    },
    dropdownContainer: { position: "relative", minWidth: 140 },
    dropdownButton: {
      background: "#0f1531",
      border: "1px solid #1b2652",
      color: "#eaeef9",
      padding: "8px 10px",
      borderRadius: 10,
      cursor: "pointer",
      textAlign: "left",
      fontSize: 13,
      width: "100%",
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
      padding: 16,
      boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
      width: "100%",
    },
    tableWrap: {
      overflowX: "auto",
      borderRadius: 12,
      border: "1px solid #1c2755",
      width: "100%",
      marginTop: 12,
    },
    table: {
      width: "100%",
      borderCollapse: "separate",
      borderSpacing: 0,
      fontSize: 14,
      minWidth: 500,
    },
    th: {
      textAlign: "left",
      fontWeight: 700,
      padding: "12px 14px",
      background: "#10183a",
      borderBottom: "1px solid #203066",
      position: "sticky",
      // top will be set dynamically when rendering
      zIndex: 1,
      whiteSpace: "nowrap",
    },
    td: {
      padding: "12px 14px",
      borderBottom: "1px solid #16204a",
      whiteSpace: "nowrap",
    },
    button: {
      background: "#2ec5ff",
      border: "none",
      borderRadius: 10,
      padding: "8px 14px",
      color: "#0b1020",
      fontWeight: 600,
      cursor: "pointer",
      fontSize: 13,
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
      position: "absolute",
      right: 0,
      top: "44px",
      width: "100%",
      maxWidth: 420,
      background: "#0f1531",
      border: "1px solid #1b2652",
      borderRadius: 10,
      padding: 12,
      boxShadow: "0 12px 30px rgba(0,0,0,0.45)",
      zIndex: 110,
      display: "flex",
      flexWrap: "wrap",
      gap: 12,
    },
    calendarColumn: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      minWidth: 140,
      flex: 1,
    },
    dateInput: {
      background: "#0b1228",
      border: "1px solid #23325a",
      borderRadius: 8,
      padding: "8px 10px",
      color: "#eaeef9",
      outline: "none",
      fontSize: 13,
      width: "100%",
    },
    smallText: { fontSize: 12, color: "#c8d2f2", opacity: 0.9 },
    clearBtn: {
      background: "transparent",
      border: "1px solid #2b3a66",
      color: "#c8d2f2",
      padding: "8px 10px",
      borderRadius: 8,
      cursor: "pointer",
      width: "100%",
    },
    // mobile cards
    mobileCard: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      background: "#0b1228",
      border: "1px solid #203066",
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
    },
    mobileRow: {
      display: "flex",
      justifyContent: "space-between",
      gap: 8,
      alignItems: "center",
    },
    mobileLabel: { fontSize: 12, color: "#c8d2f2", opacity: 0.9 },
    mobileValue: { fontSize: 14, fontWeight: 700 },
  };

  // More coupons added here (kept original values; duplicates kept intentionally to preserve data)
  const coupons = [
    { id: 1, code: "SAVE10", discount: "10%", uses: 5, totalDiscounted: 3200, salesGranted: 5000 },
    { id: 2, code: "FREESHIP", discount: "Free Shipping", uses: 12, totalDiscounted: 1490, salesGranted: 3000 },
    { id: 3, code: "SUMMER15", discount: "15%", uses: 7, totalDiscounted: 870, salesGranted: 2500 },
    { id: 4, code: "WINTER20", discount: "20%", uses: 3, totalDiscounted: 2240, salesGranted: 4000 },
    { id: 5, code: "WELCOME5", discount: "5%", uses: 15, totalDiscounted: 5450, salesGranted: 8000 },
    { id: 6, code: "NEWYEAR25", discount: "25%", uses: 8, totalDiscounted: 3100, salesGranted: 7200 },
    { id: 7, code: "FLASH50", discount: "50%", uses: 2, totalDiscounted: 4500, salesGranted: 9000 },
    { id: 8, code: "BDAY30", discount: "30%", uses: 6, totalDiscounted: 3900, salesGranted: 6500 },
    { id: 9, code: "VIP40", discount: "40%", uses: 4, totalDiscounted: 5600, salesGranted: 10000 },
    { id: 10, code: "FESTIVE10", discount: "10%", uses: 20, totalDiscounted: 7200, salesGranted: 15000 },
    { id: 11, code: "SPRING12", discount: "12%", uses: 9, totalDiscounted: 2300, salesGranted: 4800 },
    { id: 12, code: "AUTUMN18", discount: "18%", uses: 11, totalDiscounted: 4100, salesGranted: 8600 },
    { id: 13, code: "HOLIDAY22", discount: "22%", uses: 13, totalDiscounted: 6900, salesGranted: 12500 },
    { id: 14, code: "BLACKFRIDAY60", discount: "60%", uses: 25, totalDiscounted: 15200, salesGranted: 27000 },
    { id: 15, code: "CYBER30", discount: "30%", uses: 18, totalDiscounted: 7200, salesGranted: 12000 },
    { id: 16, code: "STUDENT5", discount: "5%", uses: 22, totalDiscounted: 3100, salesGranted: 6900 },
    { id: 17, code: "LOYALTY15", discount: "15%", uses: 10, totalDiscounted: 2800, salesGranted: 5500 },
    { id: 18, code: "MEGA75", discount: "75%", uses: 5, totalDiscounted: 13400, salesGranted: 18000 },
    { id: 19, code: "FLASH25", discount: "25%", uses: 14, totalDiscounted: 4700, salesGranted: 9600 },
    { id: 20, code: "WELCOME20", discount: "20%", uses: 19, totalDiscounted: 8200, salesGranted: 14400 },
    // duplicates intentionally kept as in original
    { id: 1, code: "SAVE10", discount: "10%", uses: 5, totalDiscounted: 3200, salesGranted: 5000 },
    { id: 2, code: "FREESHIP", discount: "Free Shipping", uses: 12, totalDiscounted: 1490, salesGranted: 3000 },
    { id: 3, code: "SUMMER15", discount: "15%", uses: 7, totalDiscounted: 870, salesGranted: 2500 },
    { id: 4, code: "WINTER20", discount: "20%", uses: 3, totalDiscounted: 2240, salesGranted: 4000 },
    { id: 5, code: "WELCOME5", discount: "5%", uses: 15, totalDiscounted: 5450, salesGranted: 8000 },
    { id: 6, code: "NEWYEAR25", discount: "25%", uses: 8, totalDiscounted: 3100, salesGranted: 7200 },
    { id: 7, code: "FLASH50", discount: "50%", uses: 2, totalDiscounted: 4500, salesGranted: 9000 },
    { id: 8, code: "BDAY30", discount: "30%", uses: 6, totalDiscounted: 3900, salesGranted: 6500 },
    { id: 9, code: "VIP40", discount: "40%", uses: 4, totalDiscounted: 5600, salesGranted: 10000 },
    { id: 10, code: "FESTIVE10", discount: "10%", uses: 20, totalDiscounted: 7200, salesGranted: 15000 },
    { id: 11, code: "SPRING12", discount: "12%", uses: 9, totalDiscounted: 2300, salesGranted: 4800 },
    { id: 12, code: "AUTUMN18", discount: "18%", uses: 11, totalDiscounted: 4100, salesGranted: 8600 },
    { id: 13, code: "HOLIDAY22", discount: "22%", uses: 13, totalDiscounted: 6900, salesGranted: 12500 },
    { id: 14, code: "BLACKFRIDAY60", discount: "60%", uses: 25, totalDiscounted: 15200, salesGranted: 27000 },
    { id: 15, code: "CYBER30", discount: "30%", uses: 18, totalDiscounted: 7200, salesGranted: 12000 },
    { id: 16, code: "STUDENT5", discount: "5%", uses: 22, totalDiscounted: 3100, salesGranted: 6900 },
    { id: 17, code: "LOYALTY15", discount: "15%", uses: 10, totalDiscounted: 2800, salesGranted: 5500 },
    { id: 18, code: "MEGA75", discount: "75%", uses: 5, totalDiscounted: 13400, salesGranted: 18000 },
    { id: 19, code: "FLASH25", discount: "25%", uses: 14, totalDiscounted: 4700, salesGranted: 9600 },
    { id: 20, code: "WELCOME20", discount: "20%", uses: 19, totalDiscounted: 8200, salesGranted: 14400 },
    // final set copy
    { id: 1, code: "SAVE10", discount: "10%", uses: 5, totalDiscounted: 3200, salesGranted: 5000 },
    { id: 2, code: "FREESHIP", discount: "Free Shipping", uses: 12, totalDiscounted: 1490, salesGranted: 3000 },
    { id: 3, code: "SUMMER15", discount: "15%", uses: 7, totalDiscounted: 870, salesGranted: 2500 },
    { id: 4, code: "WINTER20", discount: "20%", uses: 3, totalDiscounted: 2240, salesGranted: 4000 },
    { id: 5, code: "WELCOME5", discount: "5%", uses: 15, totalDiscounted: 5450, salesGranted: 8000 },
    { id: 6, code: "NEWYEAR25", discount: "25%", uses: 8, totalDiscounted: 3100, salesGranted: 7200 },
    { id: 7, code: "FLASH50", discount: "50%", uses: 2, totalDiscounted: 4500, salesGranted: 9000 },
    { id: 8, code: "BDAY30", discount: "30%", uses: 6, totalDiscounted: 3900, salesGranted: 6500 },
    { id: 9, code: "VIP40", discount: "40%", uses: 4, totalDiscounted: 5600, salesGranted: 10000 },
    { id: 10, code: "FESTIVE10", discount: "10%", uses: 20, totalDiscounted: 7200, salesGranted: 15000 },
    { id: 11, code: "SPRING12", discount: "12%", uses: 9, totalDiscounted: 2300, salesGranted: 4800 },
    { id: 12, code: "AUTUMN18", discount: "18%", uses: 11, totalDiscounted: 4100, salesGranted: 8600 },
    { id: 13, code: "HOLIDAY22", discount: "22%", uses: 13, totalDiscounted: 6900, salesGranted: 12500 },
    { id: 14, code: "BLACKFRIDAY60", discount: "60%", uses: 25, totalDiscounted: 15200, salesGranted: 27000 },
    { id: 15, code: "CYBER30", discount: "30%", uses: 18, totalDiscounted: 7200, salesGranted: 12000 },
    { id: 16, code: "STUDENT5", discount: "5%", uses: 22, totalDiscounted: 3100, salesGranted: 6900 },
    { id: 17, code: "LOYALTY15", discount: "15%", uses: 10, totalDiscounted: 2800, salesGranted: 5500 },
    { id: 18, code: "MEGA75", discount: "75%", uses: 5, totalDiscounted: 13400, salesGranted: 18000 },
    { id: 19, code: "FLASH25", discount: "25%", uses: 14, totalDiscounted: 4700, salesGranted: 9600 },
    { id: 20, code: "WELCOME20", discount: "20%", uses: 19, totalDiscounted: 8200, salesGranted: 14400 },
  ];

  const sortOptions = [
    "created",
    "expire",
    "code",
    "lastUsedAt",
    "totalDiscounts",
    "salesGranted",
  ];

  const filteredCoupons = useMemo(() => {
    if (!query) return coupons;
    const q = query.toLowerCase();
    return coupons.filter((c) => c.code.toLowerCase().includes(q));
  }, [coupons, query]);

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

  // dynamic th style to prevent overlap with sticky header
  const thDynamicStyle = {
    ...styles.th,
    top: headerHeight ? `${headerHeight}px` : 0,
    zIndex: 50, // ensure table headers stay above rows
  };

  // calendar popup style adjusted for mobile (bottom sheet)
  const calendarPopupStyle = isMobile
    ? {
        ...styles.calendarPopup,
        position: "fixed",
        left: 12,
        right: 12,
        bottom: 16,
        top: "auto",
        maxWidth: "none",
        width: "auto",
        borderRadius: 12,
      }
    : styles.calendarPopup;

  // toolbar layout overrides for mobile
  const toolbarStyle = isMobile
    ? {
        ...styles.toolbar,
        flexDirection: "column",
        alignItems: "stretch",
        gap: 10,
      }
    : styles.toolbar;

  const searchStyle = isMobile
    ? { ...styles.search, flex: "1 1 auto", width: "100%" }
    : styles.search;

  const dropdownContainerStyle = isMobile
    ? { ...styles.dropdownContainer, width: "140px" }
    : styles.dropdownContainer;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header (now sticky) */}
        <div
          ref={headerRef}
          style={{
            ...styles.header,
            ...styles.headerSticky,
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "flex-start" : "center",
            gap: isMobile ? 8 : 12,
          }}
        >
          <div style={styles.titleWrap}>
            <div style={styles.dot} />
            <div style={styles.title}>Coupons Dashboard</div>

            <div style={{ marginTop: isMobile ? 8 : 0 }}>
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
          </div>

          {/* Compare Calendar */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginTop: isMobile ? 10 : 0,
              width: isMobile ? "100%" : "auto",
              justifyContent: isMobile ? "space-between" : "flex-end",
            }}
          >
            <button
              ref={calendarBtnRef}
              onClick={() => setCalendarOpen((s) => !s)}
              style={styles.calendarBtn}
            >
              Compare Calendar
            </button>

            {(rangeAFrom || rangeATo || rangeBFrom || rangeBTo) && (
              <div style={{ textAlign: "right", fontSize: 12, color: "#c8d2f2" }}>
                <div>A: {formatDate(rangeAFrom)} — {formatDate(rangeATo)}</div>
                <div>B: {formatDate(rangeBFrom)} — {formatDate(rangeBTo)}</div>
              </div>
            )}

            {calendarOpen && (
              <div style={calendarPopupStyle} ref={popupRef}>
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

                <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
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
            )}
          </div>
        </div>

        {/* Toolbar - placed after sticky header */}
        <div style={toolbarStyle}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search coupons..."
            style={searchStyle}
          />

          <div style={{ display: "flex", alignItems: "center", gap: 8, width: isMobile ? "100%" : "auto", justifyContent: isMobile ? "space-between" : "flex-end" }}>
            <button style={styles.button}>Export Coupons</button>
            <div style={dropdownContainerStyle}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                style={styles.dropdownButton}
              >
                Sort by: {sortBy}
              </button>
              {dropdownOpen && (
                <div style={styles.dropdownList}>
                  {sortOptions.map((option) => (
                    <div
                      key={option}
                      style={styles.dropdownItem}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#1c2755")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "transparent")
                      }
                      onClick={() => {
                        setSortBy(option);
                        setDropdownOpen(false);
                      }}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div style={styles.card}>
          {activeTab === "list" ? (
            <>
              {/* mobile: card list */}
              {isMobile ? (
                <div>
                  {filteredCoupons.map((c, idx) => (
                    <div key={`${c.id}-${idx}`} style={styles.mobileCard}>
                      <div style={styles.mobileRow}>
                        <div>
                          <div style={styles.mobileLabel}>Code</div>
                          <div style={styles.mobileValue}>{c.code}</div>
                        </div>
                        <div>
                          <div style={styles.mobileLabel}>Uses</div>
                          <div style={styles.mobileValue}>{c.uses}</div>
                        </div>
                      </div>

                      <div style={styles.mobileRow}>
                        <div>
                          <div style={styles.mobileLabel}>Discount</div>
                          <div style={styles.mobileValue}>{c.discount}</div>
                        </div>
                        <div>
                          <div style={styles.mobileLabel}>Total Discounted</div>
                          <div style={styles.mobileValue}>৳ {c.totalDiscounted.toLocaleString()}</div>
                        </div>
                      </div>

                      <div style={styles.mobileRow}>
                        <div style={{ flex: 1 }}>
                          <div style={styles.mobileLabel}>Sales Granted</div>
                          <div style={styles.mobileValue}>৳ {c.salesGranted.toLocaleString()}</div>
                        </div>
                        <div>
                          <button style={{ ...styles.button, padding: "6px 10px", fontSize: 12 }}>
                            Actions
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {filteredCoupons.length === 0 && (
                    <div style={{ color: "#c8d2f2", padding: 12 }}>No results found.</div>
                  )}
                </div>
              ) : (
                <div style={styles.tableWrap}>
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th style={thDynamicStyle}>Code</th>
                        <th style={thDynamicStyle}>Discounts</th>
                        <th style={thDynamicStyle}>Uses</th>
                        <th style={thDynamicStyle}>Total Discounted</th>
                        <th style={thDynamicStyle}>Sales Granted</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCoupons.map((c, idx) => (
                        <tr key={`${c.id}-${idx}`}>
                          <td style={styles.td}>{c.code}</td>
                          <td style={styles.td}>{c.discount}</td>
                          <td style={styles.td}>{c.uses}</td>
                          <td style={styles.td}>৳ {c.totalDiscounted.toLocaleString()}</td>
                          <td style={styles.td}>৳ {c.salesGranted.toLocaleString()}</td>
                        </tr>
                      ))}
                      {filteredCoupons.length === 0 && (
                        <tr>
                          <td style={styles.td} colSpan={5}>
                            No results found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          ) : (
            <div style={{ textAlign: "center", padding: 20 }}>Segments view coming soon...</div>
          )}
        </div>
      </div>
    </div>
  );
}