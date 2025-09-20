// Dashboard.jsx
import React, { useState, useEffect } from "react";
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
import { motion } from "framer-motion";

// <-- Update this import path if Dashboard.jsx is located elsewhere.
// If Dashboard.jsx is in src/components, keep '../assets/a2key.png'.
// If Dashboard.jsx is in src, use './assets/a2key.png'.
import logo from "../assets/a2key.png";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Handle screen resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Apply global background & text colors
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.style.backgroundColor = "#0a1f44";
      root.style.color = "#fff";
    } else {
      root.style.backgroundColor = "#ffffff";
      root.style.color = "#000";
    }
  }, [darkMode]);

  // Chart & dashboard data
  const salesData = {
    labels: ["31/07","01/08","02/08","03/08","04/08","05/08","06/08","07/08","08/08","09/08","10/08","11/08","12/08","13/08","14/08"],
    datasets: [
      {
        label: "Net Sales",
        data: [300,400,500,1700,800,700,650,300,200,150,100,50,80,120,140],
        borderColor: darkMode ? "rgba(75,192,192,1)" : "rgba(0,128,128,1)",
        backgroundColor: darkMode ? "rgba(75,192,192,0.2)" : "rgba(0,128,128,0.1)",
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
      },
    ],
  };

  const activityItems = [
    "Kirk Gregory (Monthly) $19.00",
    "Sergio Holt (Coupon) $9.99",
    "Ella Watkins (Monthly) $19.00",
    "Niklas Meyer (Regular) $9.99",
    "Andrea Juliao (Yearly) $19.00",
    "James Smith (Monthly) $29.00",
  ];

  // Inline styles
  const headerStyle = {
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    justifyContent: "space-between",
    alignItems: isMobile ? "flex-start" : "center",
    gap: isMobile ? "12px" : "0",
    padding: "16px",
    borderRadius: "8px",
    backgroundColor: darkMode ? "#081738" : "#e5e7eb",
    color: darkMode ? "#fff" : "#000",
    transition: "all 0.3s ease",
  };

  const boxStyle = {
    backgroundColor: darkMode ? "#0f2a5c" : "#f3f4f6",
    padding: "16px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    transition: "all 0.3s ease",
    width: "100%",
  };

  const activityItemStyle = {
    backgroundColor: darkMode ? "#081738" : "#e5e7eb",
    padding: "8px",
    borderRadius: "4px",
    cursor: "pointer",
    marginBottom: "4px",
    transition: "all 0.3s ease",
    fontSize: isMobile ? "0.85rem" : "1rem",
  };

  const toggleButtonStyle = {
    width: "40px",
    height: "20px",
    borderRadius: "10px",
    position: "relative",
    cursor: "pointer",
    backgroundColor: darkMode ? "#7c3aed" : "#9ca3af",
    transition: "all 0.3s ease",
  };

  const toggleCircleStyle = {
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    backgroundColor: "#fff",
    position: "absolute",
    top: "1px",
    left: darkMode ? "20px" : "2px",
    transition: "all 0.3s ease",
  };

  // Buttons for Compare & Multi Dashboard
  const actionButtonBase = {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: isMobile ? "6px 8px" : "8px 12px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: darkMode ? "#10243a" : "#ffffff",
    color: darkMode ? "#f1f5f9" : "#111827",
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
    fontSize: isMobile ? "0.85rem" : "0.95rem",
    transition: "all 0.18s ease",
  };

  const iconOnlyStyle = {
    width: isMobile ? "34px" : "auto",
    justifyContent: isMobile ? "center" : "flex-start",
    padding: isMobile ? "6px" : undefined,
  };

  return (
    <div
      style={{
        padding: isMobile ? "12px" : "24px",
        minHeight: "100vh",
        fontFamily: "sans-serif",
        transition: "all 0.3s ease",
      }}
    >
      {/* Header */}
      <header style={headerStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
          <h1 style={{ fontSize: isMobile ? "1rem" : "1.25rem", fontWeight: "bold", margin: 0, display: "flex", alignItems: "center", gap: "12px" }}>
            <img
              src={logo}
              alt="A2Key"
              style={{
                height: isMobile ? 28 : 36,
                display: "block",
                objectFit: "contain",
              }}
            />
            {/* Keep visible text for accessibility on wide screens */}
            {!isMobile && <span style={{ marginLeft: 4 }}>A2Key</span>}
          </h1>

          <nav style={{ display: "flex", gap: isMobile ? "8px" : "16px", flexWrap: "wrap" }}>
            <a href="#" style={{ color: "inherit", textDecoration: "none", fontSize: isMobile ? "0.85rem" : "1rem" }}>Home</a>
            <a href="#" style={{ color: "inherit", textDecoration: "none", fontSize: isMobile ? "0.85rem" : "1rem" }}>Analytics</a>
            <a href="#" style={{ color: "inherit", textDecoration: "none", fontSize: isMobile ? "0.85rem" : "1rem" }}>Reports</a>
            <a href="#" style={{ color: "inherit", textDecoration: "none", fontSize: isMobile ? "0.85rem" : "1rem" }}>Settings</a>
          </nav>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          {/* Compare Button */}
          <button
            type="button"
            style={{ ...actionButtonBase, ...(isMobile ? iconOnlyStyle : {}) }}
            title="Compare"
            onClick={() => {
              // placeholder for compare action
              console.log("Compare clicked");
            }}
          >
            {/* Compare icon (simple bars) */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={isMobile ? 16 : 18}
              height={isMobile ? 16 : 18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="4" height="18" rx="1"></rect>
              <rect x="10" y="8" width="4" height="13" rx="1"></rect>
              <rect x="17" y="13" width="4" height="8" rx="1"></rect>
            </svg>
            {!isMobile && <span>Compare</span>}
          </button>

          {/* Multi Dashboard Button */}
          <button
            type="button"
            style={{ ...actionButtonBase, ...(isMobile ? iconOnlyStyle : {}), marginLeft: "6px" }}
            title="Multi Dashboard"
            onClick={() => {
              // placeholder for multi-dashboard action (open selector / dropdown)
              console.log("Multi Dashboard clicked");
            }}
          >
            {/* Multi Dashboard icon (grid) */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={isMobile ? 16 : 18}
              height={isMobile ? 16 : 18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="8" height="8" rx="1"></rect>
              <rect x="13" y="3" width="8" height="8" rx="1"></rect>
              <rect x="3" y="13" width="8" height="8" rx="1"></rect>
              <rect x="13" y="13" width="8" height="8" rx="1"></rect>
            </svg>
            {!isMobile && <span>Multi Dashboard</span>}
          </button>

          {/* Search input */}
          <input
            type="text"
            placeholder="Search..."
            style={{
              padding: "4px 8px",
              borderRadius: "4px",
              border: "1px solid #222249ff",
              backgroundColor: darkMode ? "#1f2937" : "#f9fafb", // FIXED dark mode bg
              color: darkMode ? "#f9fafb" : "#000",
              transition: "all 0.3s ease",
              fontSize: isMobile ? "0.85rem" : "1rem",
              width: isMobile ? "100%" : "auto",
            }}
          />

          {/* Dark mode toggle */}
          <div style={toggleButtonStyle} onClick={() => setDarkMode(!darkMode)} role="button" aria-label="Toggle dark mode">
            <div style={toggleCircleStyle}></div>
          </div>
        </div>
      </header>

      {/* Dashboard Boxes */}
      <div
        style={{
          marginTop: "24px",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "16px",
        }}
      >
        <div style={boxStyle}>
          <h2 style={{ fontWeight: "600", fontSize: isMobile ? "1rem" : "1.1rem" }}>Net Sales</h2>
          <p style={{ fontSize: isMobile ? "1rem" : "1.25rem", fontWeight: "bold" }}>$8,332.07</p>
          <div style={{ width: "100%", overflowX: "auto" }}>
            <Line data={salesData} height={isMobile ? 140 : 80} />
          </div>
        </div>

        <div style={{ ...boxStyle, maxHeight: "288px", overflowY: "auto" }}>
          <h2
            style={{
              fontWeight: "600",
              fontSize: isMobile ? "1rem" : "1.1rem",
              position: "sticky",
              top: 0,
              backgroundColor: darkMode ? "#0f2a5c" : "#f3f4f6",
              padding: "4px",
              zIndex: 10,
            }}
          >
            Activity
          </h2>
          <ul style={{ marginTop: "8px" }}>
            {activityItems.map((item, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                style={activityItemStyle}
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </div>

        <div style={boxStyle}>
          <h2 style={{ fontWeight: "600", fontSize: isMobile ? "1rem" : "1.1rem" }}>Last 3 Months</h2>
          <div style={{ width: "100%", overflowX: "auto" }}>
            <Line data={last3MonthsData} height={isMobile ? 140 : 80} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;