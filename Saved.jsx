// File: Saved.jsx
// Fully inline-styled JSX clone of the provided "Exports" page
// Darker theme, accessible buttons that work (default actions) and robust hover states.

import React, { useState } from "react";

export default function Saved({ onViewOrders, onLearnMore }) {
  const tabs = ["Saved Exports", "My Subscribed Exports", "Recent Exports"];
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredTab, setHoveredTab] = useState(null);
  const [hoverView, setHoverView] = useState(false);
  const [hoverLearn, setHoverLearn] = useState(false);

  // default handlers (can be overridden by props)
  const handleViewOrders = () => {
    if (typeof onViewOrders === "function") return onViewOrders();
    // default fallback: navigate to a reasonable route in-app (replace as needed)
    if (typeof window !== "undefined") {
      // attempt SPA navigation; if not present, fallback to root /orders
      try {
        // If you use react-router or similar, replace with your router push
        window.location.href = "/orders";
      } catch {
        window.open("/orders", "_self");
      }
    }
  };

  const handleLearnMore = () => {
    if (typeof onLearnMore === "function") return onLearnMore();
    // default fallback: open documentation placeholder in new tab
    if (typeof window !== "undefined") {
      window.open("https://example.com/docs/exports", "_blank");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#040418", // even darker
        minHeight: "100vh",
        color: "#e6eef8",
        fontFamily: "Inter, Arial, sans-serif",
        padding: "24px",
      }}
    >
      {/* Page Title */}
      <h1
        style={{
          fontSize: "30px",
          fontWeight: 700,
          marginBottom: 26,
          color: "#f8fafc",
          letterSpacing: "-0.2px",
        }}
      >
        Exports
      </h1>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        {tabs.map((tab, index) => {
          const isActive = index === activeTab;
          const isHovered = hoveredTab === index;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(index)}
              onMouseEnter={() => setHoveredTab(index)}
              onMouseLeave={() => setHoveredTab(null)}
              aria-pressed={isActive}
              style={{
                padding: "10px 20px",
                borderRadius: 10,
                border: "none",
                background: isActive
                  ? "linear-gradient(90deg, #1747b8 0%, #0ea5a4 100%)"
                  : isHovered
                  ? "linear-gradient(90deg, rgba(23,71,184,0.18), rgba(14,165,164,0.12))"
                  : "#0b0d1a",
                color: isActive ? "#ffffff" : "#aab3c6",
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: isActive ? "0 8px 30px rgba(14,165,164,0.08)" : "none",
                transition: "all 160ms ease",
                fontSize: 14,
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Search and Filter */}
      <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
        <input
          type="text"
          placeholder="Search by export name"
          aria-label="Search exports"
          style={{
            flex: 1,
            padding: "12px 14px",
            borderRadius: 10,
            border: "1px solid #1a1b2b",
            backgroundColor: "#080913",
            color: "#e6eef8",
            fontSize: 14,
            outline: "none",
          }}
        />
        <select
          aria-label="Filter resources"
          style={{
            padding: "12px 14px",
            borderRadius: 10,
            border: "1px solid #1a1b2b",
            backgroundColor: "#080913",
            color: "#e6eef8",
            fontSize: 14,
            minWidth: 180,
            cursor: "pointer",
          }}
        >
          <option>All resources</option>
        </select>
      </div>

      {/* Table Header */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 2fr 2fr 2fr 1fr",
          backgroundColor: "#070822",
          padding: "14px",
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          fontSize: 14,
          fontWeight: 600,
          color: "#9aa6bb",
          borderBottom: "1px solid #11121a",
        }}
      >
        <span>Name</span>
        <span>Resource</span>
        <span>To</span>
        <span>Frequency</span>
        <span>Actions</span>
      </div>

      {/* Empty State */}
      <div
        style={{
          backgroundColor: "#040418",
          border: "1px solid #0f1020",
          borderTop: "none",
          borderBottomLeftRadius: 10,
          borderBottomRightRadius: 10,
          padding: "58px 20px",
          textAlign: "center",
        }}
      >
        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              width: 64,
              height: 88,
              margin: "0 auto 16px auto",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
              borderRadius: 6,
              position: "relative",
              border: "1px solid rgba(255,255,255,0.04)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -12,
                left: 10,
                width: 44,
                height: 10,
                background: "linear-gradient(90deg, #1747b8, #0ea5a4)",
                borderRadius: 3,
                boxShadow: "0 6px 18px rgba(14,165,164,0.07)",
              }}
            />
          </div>
          <p
            style={{
              color: "#98a6b9",
              fontSize: 15,
              margin: 0,
            }}
          >
            No saved exports found under your account.
          </p>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
          <button
            type="button"
            onClick={handleViewOrders}
            onMouseEnter={() => setHoverView(true)}
            onMouseLeave={() => setHoverView(false)}
            aria-label="View Orders"
            style={{
              padding: "11px 22px",
              background: hoverView
                ? "linear-gradient(90deg, #0f3cc3, #059fa7)"
                : "linear-gradient(90deg, #123a9a, #078b84)",
              border: "none",
              borderRadius: 10,
              fontWeight: 700,
              color: "#fff",
              cursor: "pointer",
              transition: "transform 0.18s ease, box-shadow 0.18s ease",
              transform: hoverView ? "translateY(-3px)" : "translateY(0)",
              boxShadow: hoverView ? "0 10px 36px rgba(7,139,132,0.12)" : "none",
              fontSize: 14,
            }}
          >
            View Orders
          </button>

          <button
            type="button"
            onClick={handleLearnMore}
            onMouseEnter={() => setHoverLearn(true)}
            onMouseLeave={() => setHoverLearn(false)}
            aria-label="Learn more about exports"
            style={{
              padding: "11px 22px",
              background: hoverLearn
                ? "linear-gradient(90deg, rgba(17,18,44,0.96), rgba(31,31,58,0.96))"
                : "linear-gradient(90deg, #0b0d1a, #15162a)",
              border: hoverLearn ? "1px solid #0ea5a4" : "1px solid rgba(74,85,104,0.18)",
              borderRadius: 10,
              fontWeight: 700,
              color: hoverLearn ? "#0ea5a4" : "#8fb0c9",
              cursor: "pointer",
              transition: "all 0.18s ease",
              fontSize: 14,
            }}
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}