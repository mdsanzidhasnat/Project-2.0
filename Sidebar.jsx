// File: A2KeySidebarLayout.jsx
import React, { useMemo, useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  ShoppingCart,
  Users,
  Tag,
  Package,
  CreditCard,
  ChevronLeft,
  BarChart3,
  PieChart,
  RefreshCcw,
  DollarSign,
  FileText,
  Settings,
  Plus,
} from "lucide-react";

// Use theme hook from context (App already wraps top-level with ThemeProvider)
import { useTheme } from "../context/ThemeContext.jsx";
// -- NEW: import local logo image from your assets folder
import a2keyLogo from "../assets/a2key-Favicon.png";

export default function A2KeySidebarLayout({ children, isMobile, theme: themeProp }) {
  const contextTheme = useTheme()?.theme;
  const theme = themeProp || contextTheme;

  const [collapsed, setCollapsed] = useState(false);
  const [analyzeOpen, setAnalyzeOpen] = useState(false);
  const [reportsOpen, setReportsOpen] = useState(false);
  const [cohortsOpen, setCohortsOpen] = useState(false);
  const [digestsOpen, setDigestsOpen] = useState(false);
  const [exportsOpen, setExportsOpen] = useState(false);
  const [costsOpen, setCostsOpen] = useState(false);
  const [isMobileState, setIsMobile] = useState(false);

  // NEW: multi dashboard state
  const [multiOpen, setMultiOpen] = useState(false);

  // Reserve bottom space so nav's scroll area doesn't collide with pinned multi control
  const reservedBottom = 160; // px (tweak if needed)

  const sizes = useMemo(() => ({ expanded: 220, collapsed: 64, buttonOffset: 8 }), []);
  const sidebarWidth = collapsed ? sizes.collapsed : sizes.expanded;

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setCollapsed(mobile);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // When the sidebar collapses we should also close the multi menu
  useEffect(() => {
    if (collapsed) {
      setMultiOpen(false);
    }
  }, [collapsed]);

  // Theme-aware colors (keeps original dark palette by default)
  const colors = {
    layoutBg: theme === "dark" ? "#0b1020" : "#f8fafc",
    layoutText: theme === "dark" ? "#e8ebf8" : "#0f172a",
    sidebarBg: theme === "dark" ? "#0f172a" : "#ffffff",
    sidebarBorder: theme === "dark" ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(15,23,42,0.06)",
    linkColor: theme === "dark" ? "#c7cffc" : "#374151",
    linkActiveBg: "rgba(99,102,241,0.18)",
    linkActiveColor: theme === "dark" ? "#e8ebf8" : "#0b1020",
    overlayBg: "rgba(0,0,0,0.5)",
    toggleBg: theme === "dark" ? "#0f172a" : "#ffffff",
    toggleBorder: theme === "dark" ? "1px solid rgba(255,255,255,0.14)" : "1px solid rgba(15,23,42,0.06)",
    multiFixedBg: theme === "dark"
      ? "linear-gradient(180deg, rgba(15,23,42,0.95), rgba(10,13,25,0.95))"
      : "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(245,245,246,0.95))",
    multiFixedBorder: theme === "dark" ? "1px solid rgba(255,255,255,0.04)" : "1px solid rgba(15,23,42,0.04)",
  };

  const styles = {
    layout: {
      display: "flex",
      minHeight: "100vh",
      background: colors.layoutBg,
      color: colors.layoutText,
      paddingLeft: isMobile ? 0 : sidebarWidth,
      transition: "padding-left 300ms ease, background 300ms ease, color 300ms ease",
      position: "relative",
    },
    sidebar: {
      position: "fixed",
      top: 0,
      left: isMobile && collapsed ? -sizes.expanded : 0,
      bottom: 0,
      width: sidebarWidth,
      background: colors.sidebarBg,
      borderRight: colors.sidebarBorder,
      transition: "left 300ms ease, width 300ms ease, background 300ms ease, border-color 300ms ease",
      display: "flex",
      flexDirection: "column",
      overflowY: "auto",
      zIndex: 50,
      paddingBottom: reservedBottom + 28,
    },
    brand: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
      padding: "12px 12px",
      borderBottom: theme === "dark" ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(15,23,42,0.03)",
      whiteSpace: "nowrap",
    },
    brandLeft: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      overflow: "hidden",
    },
    logo: {
      width: 34,
      height: 34,
      borderRadius: 10,
      background: "linear-gradient(135deg,#22d3ee,#6366f1)",
      display: "grid",
      placeItems: "center",
      fontWeight: 800,
      color: theme === "dark" ? "#0b1020" : "#ffffff",
      flex: "0 0 auto",
      overflow: "hidden",
    },
    brandText: {
      fontSize: 17,
      fontWeight: 700,
      opacity: collapsed ? 0 : 1,
      transform: collapsed ? "translateX(-10px)" : "translateX(0)",
      transition: "opacity 250ms ease, transform 250ms ease",
      marginLeft: 6,
      whiteSpace: "nowrap",
      color: colors.layoutText,
    },
    profileContainer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      minWidth: 0,
      marginLeft: 8,
    },
    nav: {
      display: "flex",
      flexDirection: "column",
      padding: 8,
      gap: 6,
      paddingBottom: reservedBottom,
    },
    link: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 12px",
      borderRadius: 10,
      color: colors.linkColor,
      textDecoration: "none",
      fontSize: 15,
      transition: "background 200ms ease, color 200ms ease, transform 150ms ease",
      cursor: "pointer",
      whiteSpace: "nowrap",
    },
    linkActive: {
      background: colors.linkActiveBg,
      color: colors.linkActiveColor,
    },
    icon: {
      width: 22,
      height: 22,
      flex: "0 0 auto",
      display: "grid",
      placeItems: "center",
      borderRadius: 6,
      fontSize: 16,
    },
    label: {
      flex: 1,
      opacity: collapsed ? 0 : 1,
      transform: collapsed ? "translateX(-10px)" : "translateX(0)",
      transition: "opacity 250ms ease, transform 250ms ease",
      whiteSpace: "nowrap",
      fontWeight: 700,
    },
    submenuContainer: {
      marginTop: 6,
    },
    submenuToggle: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
      padding: "10px 12px",
      borderRadius: 10,
      color: colors.linkColor,
      cursor: "pointer",
      whiteSpace: "nowrap",
    },
    submenu: {
      display: analyzeOpen ? "flex" : "none",
      flexDirection: "column",
      marginLeft: collapsed ? 6 : 8,
      marginTop: 4,
      gap: 4,
    },
    nestedToggle: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
      padding: "8px 10px",
      borderRadius: 8,
      cursor: "pointer",
      color: theme === "dark" ? "#aeb9ff" : "#374151",
      textDecoration: "none",
      whiteSpace: "nowrap",
      fontWeight: 700,
    },
    nestedSubmenu: {
      display: "flex",
      flexDirection: "column",
      gap: 4,
      marginLeft: collapsed ? 4 : 12,
      marginTop: 6,
    },
    submenuLink: {
      fontSize: 14,
      padding: "6px 12px",
      color: theme === "dark" ? "#a3b1fc" : "#4b5563",
      textDecoration: "none",
      borderRadius: 8,
      transition: "background 200ms ease, color 200ms ease",
      display: "flex",
      alignItems: "center",
      gap: 8,
      whiteSpace: "nowrap",
      fontWeight: 700,
    },
    submenuLinkActive: {
      background: "rgba(99,102,241,0.18)",
      color: "#fff",
    },
    footer: {
      position: "absolute",
      bottom: 12,
      left: 12,
      right: 12,
      fontSize: 12,
      opacity: 0.6,
      pointerEvents: "none",
      color: colors.layoutText,
    },
    toggleBtn: {
      position: "fixed",
      top: 16,
      left: isMobile ? (collapsed ? 16 : sidebarWidth + sizes.buttonOffset) : (collapsed ? 16 : sidebarWidth + sizes.buttonOffset),
      zIndex: 100,
      border: colors.toggleBorder,
      background: colors.toggleBg,
      color: colors.layoutText,
      padding: "6px 10px",
      borderRadius: 999,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: theme === "dark" ? "0 6px 18px rgba(0,0,0,0.35)" : "0 6px 18px rgba(2,6,23,0.06)",
      transition: "left 300ms ease, background 150ms ease, color 150ms ease",
      fontSize: 14,
      width: 38,
      height: 38,
    },
    caret: {
      display: "inline-block",
      transition: "transform 250ms ease",
      transform: collapsed ? "rotate(180deg)" : "rotate(0deg)",
      fontSize: 14,
    },
    content: {
      flex: 1,
      width: "100%",
      padding: isMobile ? 16 : 24,
      transition: "padding-left 300ms ease",
      background: theme === "dark" ? "#0f172a" : "#f8fafc", // <-- This controls main background
      minHeight: "100vh",
    },
    overlay: {
      display: isMobile && !collapsed ? "block" : "none",
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: colors.overlayBg,
      zIndex: 40,
    },

    // MULTI: pinned inside sidebar footer (fixed at bottom of sidebar)
    multiFixed: {
      position: "absolute",
      bottom: 12,
      left: 12,
      right: 12,
      padding: "10px",
      borderRadius: 12,
      background: colors.multiFixedBg,
      border: colors.multiFixedBorder,
      boxShadow: theme === "dark" ? "0 6px 20px rgba(2,6,23,0.6)" : "0 6px 20px rgba(2,6,23,0.04)",
      zIndex: 60,
      transition: "transform 200ms ease, opacity 200ms ease, background 200ms ease",
      minHeight: 48,
      display: "flex",
      flexDirection: "column",
    },
    multiToggle: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
      padding: "8px 6px",
      borderRadius: 8,
      color: colors.linkColor,
      cursor: "pointer",
      whiteSpace: "nowrap",
    },
    // NOTE: moved display control to JSX so we can toggle it via state (multiOpen)
    multiMenu: {
      flexDirection: "column",
      gap: 6,
      marginTop: 8,
      marginLeft: collapsed ? 4 : 8,
      paddingBottom: 8,
      maxHeight: 220,
      overflowY: "auto",
    },
    multiItem: {
      fontSize: 14,
      padding: "8px 10px",
      color: theme === "dark" ? "#a3b1fc" : "#4b5563",
      textDecoration: "none",
      borderRadius: 8,
      transition: "background 200ms ease, color 200ms ease, transform 120ms",
      display: "flex",
      alignItems: "center",
      gap: 8,
      whiteSpace: "nowrap",
      fontWeight: 700,
    },
    multiItemActive: {
      background: "rgba(99,102,241,0.18)",
      color: "#fff",
    },
    addButton: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      padding: "8px 10px",
      borderRadius: 8,
      cursor: "pointer",
      fontWeight: 700,
      color: "#9fe0ff",
    },
  };

  const items = [
    { to: "/dashboard", label: "Dashboard", icon: <Home size={18} /> },
    { to: "/orders", label: "Orders", icon: <ShoppingCart size={18} /> },
    { to: "/customers", label: "Customers", icon: <Users size={18} /> },
    { to: "/coupons", label: "Coupons", icon: <Tag size={18} /> },
    { to: "/products", label: "Products", icon: <Package size={18} /> },
    { to: "/carts", label: "Carts", icon: <CreditCard size={18} /> },
  ];

  // ... reportsItems, cohortsItems, digestsItems, exportsItems, costsItems remain unchanged
  const reportsItems = [
    { to: "/analyze/revenue", label: "Revenue", icon: <DollarSign size={14} /> },
    { to: "/analyze/orders", label: "Order", icon: <ShoppingCart size={14} /> },
    { to: "/analyze/refunds", label: "Refunds", icon: <RefreshCcw size={14} /> },
    { to: "/analyze/orderdevices", label: "OrderDevices", icon: <Package size={14} /> },
    { to: "/analyze/sources", label: "Source", icon: <PieChart size={14} /> },
    { to: "/analyze/forecast", label: "Forecast", icon: <BarChart3 size={14} /> },
    { to: "/analyze/CartSettings", label: "Cart Settings", icon: <Settings size={14} /> },
    { to: "/analyze/customers", label: "Customers", icon: <Users size={14} /> },
    { to: "/analyze/customersgroup", label: "CustomersGroup", icon: <Users size={14} /> },
    { to: "/analyze/customer-retention", label: "CustomerRetention", icon: <Users size={14} /> },
  ];

  const cohortsItems = [
    { to: "/analyze/returningcustomers", label: "Returning Customers", icon: <Users size={14} /> },
    { to: "/analyze/customerscohorts", label: "By Order Count", icon: <BarChart3 size={14} /> },
    { to: "/analyze/orderpercustomers", label: "Order per customers", icon: <ShoppingCart size={14} /> },
    { to: "/analyze/averageordervalue", label: "Average order value", icon: <DollarSign size={14} /> },
    { to: "/analyze/lifetimevalue", label: "Lifetime Value", icon: <DollarSign size={14} /> },
    { to: "/analyze/ordersovertime", label: "Orders over time", icon: <BarChart3 size={14} /> },
    { to: "/analyze/salesovertime", label: "Sales over time", icon: <PieChart size={14} /> },
  ];

  const digestsItems = [
    { to: "/analyze/list", label: "List", icon: <FileText size={14} /> },
    { to: "/analyze/subscribed", label: "Subscribed", icon: <Users size={14} /> },
  ];

  const exportsItems = [
    { to: "/analyze/saved", label: "Saved", icon: <FileText size={14} /> },
    { to: "/analyze/subscribed", label: "Subscribed", icon: <Users size={14} /> },
    { to: "/analyze/recent", label: "Recent", icon: <RefreshCcw size={14} /> },
  ];

  const costsItems = [
    { to: "/analyze/productcosts", label: "Products", icon: <Package size={14} /> },
    { to: "/analyze/variation", label: "Variation", icon: <Tag size={14} /> },
    { to: "/analyze/shipping", label: "Shipping", icon: <ShoppingCart size={14} /> },
    { to: "/analyze/transaction", label: "Transaction", icon: <CreditCard size={14} /> },
    { to: "/analyze/extra", label: "Extra", icon: <FileText size={14} /> },
    { to: "/analyze/external", label: "External", icon: <RefreshCcw size={14} /> },
    { to: "/analyze/advertising", label: "Advertising", icon: <BarChart3 size={14} /> },
    { to: "/analyze/tools", label: "Tools", icon: <Settings size={14} /> },
  ];

  // multi dashboards list (state so we can add)
  const [multiDashboards, setMultiDashboards] = useState([
    { to: "/multidashboard", label: "Multi Dashboard (Overview)", icon: <PieChart size={14} /> },
    { to: "/store/alpha", label: "Store — Alpha", icon: <Home size={14} /> },
    { to: "/store/beta", label: "Store — Beta", icon: <ShoppingCart size={14} /> },
    { to: "/store/gamma", label: "Store — Gamma", icon: <Users size={14} /> },
  ]);

  // handler to add new dashboard
  const handleAddDashboard = () => {
    const name = window.prompt("New dashboard name");
    if (!name) return;
    const slug = name.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9\-]/g, "");
    const newItem = { to: `/store/${slug}`, label: name, icon: <PieChart size={14} /> };
    setMultiDashboards((prev) => [...prev, newItem]);
    setMultiOpen(true);
  };

  return (
    <div style={styles.layout}>
      <style>{`
          .a2key-sidebar::-webkit-scrollbar { display: none; }
          .a2key-sidebar { -ms-overflow-style: none; scrollbar-width: none; }
          .a2key-multi-item:hover { transform: translateX(4px); }
        `}</style>

      <div style={styles.overlay} onClick={() => setCollapsed(true)} />

      <aside
        className="a2key-sidebar"
        style={styles.sidebar}
        aria-label="A2Key sidebar"
        onMouseEnter={() => !isMobile && setCollapsed(false)}
        onMouseLeave={() => !isMobile && setCollapsed(true)}
      >
        <div style={styles.brand}>
          <div style={styles.brandLeft}>
            <div style={styles.logo} aria-label="A2Key logo">
              {/* REPLACED: show local image instead of the text 'A' */}
              <img
                src={a2keyLogo}
                alt="A2Key logo"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
            <span style={styles.brandText}>A2Key</span>
          </div>

          {/* ProfileMenu removed per request - keeping layout simple */}
        </div>

        <nav style={styles.nav}>
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.to === "/dashboard"}
              style={({ isActive }) => ({
                ...styles.link,
                ...(isActive ? styles.linkActive : {}),
              })}
              onClick={() => {
                // collapse sidebar on navigation (sub-menu requirement implemented)
                setCollapsed(true);
                if (isMobile) setCollapsed(true);
              }}
            >
              <span style={styles.icon}>{it.icon}</span>
              <span style={styles.label}>{it.label}</span>
            </NavLink>
          ))}

          <div style={styles.submenuContainer}>
            {/* Analyze toggle */}
            <div
              onClick={() => setAnalyzeOpen((v) => !v)}
              style={{ ...styles.link, ...styles.submenuToggle }}
              role="button"
              aria-expanded={analyzeOpen}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setAnalyzeOpen((v) => !v);
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <BarChart3 size={18} />
                <span style={styles.label}>Analyze</span>
              </div>
              <ChevronLeft
                style={{
                  transform: analyzeOpen ? "rotate(-90deg)" : "rotate(0)",
                  transition: "transform 250ms ease",
                }}
              />
            </div>

            <div style={styles.submenu}>
              {/* Reports */}
              <div
                onClick={() => setReportsOpen((v) => !v)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setReportsOpen((v) => !v);
                }}
                style={styles.nestedToggle}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FileText size={14} />
                  <span style={{ ...styles.label, fontWeight: 700 }}>Reports</span>
                </div>
                <ChevronLeft
                  style={{
                    transform: reportsOpen ? "rotate(-90deg)" : "rotate(0)",
                    transition: "transform 200ms ease",
                  }}
                />
              </div>

              {reportsOpen && (
                <div style={styles.nestedSubmenu}>
                  {reportsItems.map((it) => (
                    <NavLink
                      key={it.to}
                      to={it.to}
                      style={({ isActive }) => ({
                        ...styles.submenuLink,
                        ...(isActive ? styles.submenuLinkActive : {}),
                      })}
                      onClick={() => {
                        // collapse sidebar when a sub-item is chosen (per request)
                        setCollapsed(true);
                      }}
                    >
                      <span style={{ width: 18, display: "inline-grid", placeItems: "center" }}>{it.icon}</span>
                      <span style={{ opacity: collapsed ? 0 : 1, transition: "opacity 200ms", fontWeight: 700 }}>{it.label}</span>
                    </NavLink>
                  ))}
                </div>
              )}

              {/* Cohorts */}
              <div
                onClick={() => setCohortsOpen((v) => !v)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setCohortsOpen((v) => !v);
                }}
                style={{ ...styles.nestedToggle, marginTop: 6 }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Users size={14} />
                  <span style={{ ...styles.label, fontWeight: 700 }}>Cohorts</span>
                </div>
                <ChevronLeft
                  style={{
                    transform: cohortsOpen ? "rotate(-90deg)" : "rotate(0)",
                    transition: "transform 200ms ease",
                  }}
                />
              </div>

              {cohortsOpen && (
                <div style={styles.nestedSubmenu}>
                  {cohortsItems.map((it) => (
                    <NavLink
                      key={it.to}
                      to={it.to}
                      style={({ isActive }) => ({
                        ...styles.submenuLink,
                        ...(isActive ? styles.submenuLinkActive : {}),
                      })}
                      onClick={() => {
                        setCollapsed(true);
                      }}
                    >
                      <span style={{ width: 18, display: "inline-grid", placeItems: "center" }}>{it.icon}</span>
                      <span style={{ opacity: collapsed ? 0 : 1, transition: "opacity 200ms", fontWeight: 700 }}>{it.label}</span>
                    </NavLink>
                  ))}
                </div>
              )}

              {/* Digests */}
              <div
                onClick={() => setDigestsOpen((v) => !v)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setDigestsOpen((v) => !v);
                }}
                style={{ ...styles.nestedToggle, marginTop: 6 }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FileText size={14} />
                  <span style={{ ...styles.label, fontWeight: 700 }}>Digests</span>
                </div>
                <ChevronLeft
                  style={{
                    transform: digestsOpen ? "rotate(-90deg)" : "rotate(0)",
                    transition: "transform 200ms ease",
                  }}
                />
              </div>

              {digestsOpen && (
                <div style={styles.nestedSubmenu}>
                  {digestsItems.map((it) => (
                    <NavLink
                      key={it.to}
                      to={it.to}
                      style={({ isActive }) => ({
                        ...styles.submenuLink,
                        ...(isActive ? styles.submenuLinkActive : {}),
                      })}
                      onClick={() => {
                        setCollapsed(true);
                      }}
                    >
                      <span style={{ width: 18, display: "inline-grid", placeItems: "center" }}>{it.icon}</span>
                      <span style={{ opacity: collapsed ? 0 : 1, transition: "opacity 200ms", fontWeight: 700 }}>{it.label}</span>
                    </NavLink>
                  ))}
                </div>
              )}

              {/* Costs */}
              <div
                onClick={() => setCostsOpen((v) => !v)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setCostsOpen((v) => !v);
                }}
                style={{ ...styles.nestedToggle, marginTop: 6 }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <DollarSign size={14} />
                  <span style={{ ...styles.label, fontWeight: 700 }}>Costs</span>
                </div>
                <ChevronLeft
                  style={{
                    transform: costsOpen ? "rotate(-90deg)" : "rotate(0)",
                    transition: "transform 200ms ease",
                  }}
                />
              </div>

              {costsOpen && (
                <div style={styles.nestedSubmenu}>
                  {costsItems.map((it) => (
                    <NavLink
                      key={it.to}
                      to={it.to}
                      style={({ isActive }) => ({
                        ...styles.submenuLink,
                        ...(isActive ? styles.submenuLinkActive : {}),
                      })}
                      onClick={() => {
                        setCollapsed(true);
                      }}
                    >
                      <span style={{ width: 18, display: "inline-grid", placeItems: "center" }}>{it.icon}</span>
                      <span style={{ opacity: collapsed ? 0 : 1, transition: "opacity 200ms", fontWeight: 700 }}>{it.label}</span>
                    </NavLink>
                  ))}
                </div>
              )}

              {/* Exports */}
              <div
                onClick={() => setExportsOpen((v) => !v)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setExportsOpen((v) => !v);
                }}
                style={{ ...styles.nestedToggle, marginTop: 6 }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FileText size={14} />
                  <span style={{ ...styles.label, fontWeight: 700 }}>Exports</span>
                </div>
                <ChevronLeft
                  style={{
                    transform: exportsOpen ? "rotate(-90deg)" : "rotate(0)",
                    transition: "transform 200ms ease",
                  }}
                />
              </div>

              {exportsOpen && (
                <div style={styles.nestedSubmenu}>
                  {exportsItems.map((it) => (
                    <NavLink
                      key={it.to}
                      to={it.to}
                      style={({ isActive }) => ({
                        ...styles.submenuLink,
                        ...(isActive ? styles.submenuLinkActive : {}),
                      })}
                      onClick={() => {
                        setCollapsed(true);
                      }}
                    >
                      <span style={{ width: 18, display: "inline-grid", placeItems: "center" }}>{it.icon}</span>
                      <span style={{ opacity: collapsed ? 0 : 1, transition: "opacity 200ms", fontWeight: 700 }}>{it.label}</span>
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </div>
        </nav>

        {/* --- MULTI: pinned within the sidebar footer (fixed bottom inside the sidebar)
              Styled/behaves like the nested Reports section. Will hide its label content when sidebar is collapsed.
              On mobile we keep the same behavior (collapsed => hidden). --- */}
        {!isMobile && (
          <div
            className="a2key-multi-fixed"
            style={{
              ...styles.multiFixed,
              opacity: collapsed ? 1 : 1,
              transform: "translateY(0)",
            }}
            aria-hidden={false}
          >
            <div
              onClick={() => setMultiOpen((v) => !v)}
              role="button"
              tabIndex={0}
              aria-expanded={multiOpen}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setMultiOpen((v) => !v);
              }}
              style={styles.multiToggle}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <PieChart size={18} />
                <span style={{ ...styles.label, fontWeight: 800, letterSpacing: 0.2 }}>Multi Dashboards</span>
              </div>

              <ChevronLeft
                style={{
                  transform: multiOpen ? "rotate(-90deg)" : "rotate(0)",
                  transition: "transform 200ms ease",
                }}
              />
            </div>

            {/* multiMenu visibility is controlled by multiOpen state now */}
            <div style={{ ...styles.multiMenu, display: multiOpen ? "flex" : "none" }} aria-hidden={!multiOpen}>
              {multiDashboards.map((it) => (
                <NavLink
                  key={it.to + it.label}
                  to={it.to}
                  end={it.to === "/multidashboard"}
                  className="a2key-multi-item"
                  style={({ isActive }) => ({
                    ...styles.multiItem,
                    ...(isActive ? styles.multiItemActive : {}),
                  })}
                  onClick={() => {
                    // collapse sidebar when navigating to a multi dashboard (per request)
                    setCollapsed(true);
                  }}
                >
                  <span style={{ width: 18, display: "inline-grid", placeItems: "center" }}>{it.icon}</span>
                  <span style={{ opacity: collapsed ? 0 : 1, transition: "opacity 200ms" }}>{it.label}</span>
                </NavLink>
              ))}

              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  handleAddDashboard();
                  // ensure sidebar collapses after adding (keeps consistent behavior)
                  setCollapsed(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleAddDashboard();
                    setCollapsed(true);
                  }
                }}
                style={styles.addButton}
              >
                <Plus size={14} />
                <span style={{ opacity: collapsed ? 0 : 1, transition: "opacity 200ms" }}>Add new dashboard</span>
              </div>
            </div>
          </div>
        )}

        <div style={styles.footer}>© {new Date().getFullYear()} A2Key</div>
      </aside>

      <button
        type="button"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        onClick={() => setCollapsed((v) => !v)}
        style={styles.toggleBtn}
      >
        <span style={styles.caret}>❮❯</span>
      </button>

      <main style={styles.content}>{children}</main>
    </div>
  );
}