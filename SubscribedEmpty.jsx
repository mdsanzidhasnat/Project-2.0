// File: SubscribedEmpty.jsx
// Fully inline-styled JSX clone of the provided "Exports" page
// Darker theme, accessible buttons removed (empty state shown), robust hover states.

import React, { useState } from "react";

export default function SubscribedEmpty() {
  const tabs = ["Saved Exports", "My Subscribed Exports", "Recent Exports"];
  const [activeTab, setActiveTab] = useState(1); // default to "My Subscribed Exports"
  const [hoveredTab, setHoveredTab] = useState(null);

  return (
    <div
      style={{
        backgroundColor: "#040418", // page background (very dark)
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
            border: "1px solid #122033",
            backgroundColor: "#071229", // slightly lighter than page bg so it stands out
            color: "#e6eef8",
            fontSize: 14,
            outline: "none",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02)",
          }}
        />
        <select
          aria-label="Filter resources"
          style={{
            padding: "12px 14px",
            borderRadius: 10,
            border: "1px solid #122033",
            backgroundColor: "#071229", // match input
            color: "#e6eef8",
            fontSize: 14,
            minWidth: 180,
            cursor: "pointer",
          }}
        >
          <option>All resources</option>
        </select>
      </div>

      {/* Table Header (only Name / Frequency / Status) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr",
          backgroundColor: "#070822",
          padding: "14px",
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          fontSize: 14,
          fontWeight: 600,
          color: "#9aa6bb",
          borderBottom: "1px solid #0f1724",
        }}
      >
        <span>Name</span>
        <span>Frequency</span>
        <span>Status</span>
      </div>

      {/* Empty State */}
      <div
        style={{
          // make the empty state card visually distinct from the page background
          backgroundColor: "#071229", // subtle bluish card color to separate from #040418 page bg
          border: "1px solid #0f1724",
          borderTop: "none",
          borderBottomLeftRadius: 10,
          borderBottomRightRadius: 10,
          padding: "58px 20px",
          textAlign: "center",
          boxShadow: "0 8px 30px rgba(2,6,23,0.6)",
        }}
      >
        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              width: 64,
              height: 88,
              margin: "0 auto 16px auto",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
              borderRadius: 6,
              position: "relative",
              border: "1px solid rgba(255,255,255,0.03)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
            {/* subtle icon placeholder (keeps visual balance) */}
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M4 6H20V8H4zM4 10H20V12H4zM4 14H13V16H4z"
                fill="rgba(255,255,255,0.08)"
              />
            </svg>
          </div>

          <p
            style={{
              color: "#98a6b9",
              fontSize: 15,
              margin: 0,
            }}
          >
            You are not currently subscribed to any exports.
          </p>
        </div>

        {/* (No action buttons as requested) */}
      </div>
    </div>
  );
}