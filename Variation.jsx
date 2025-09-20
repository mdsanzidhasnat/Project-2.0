// File: Variation.jsx
import React, { useState } from "react";

export default function Variation() {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for: ${search}`);
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#0a0d1f",
        color: "#ffffff",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <h1 style={{ fontSize: "28px", fontWeight: "600" }}>Costs</h1>
        <div
          style={{
            cursor: "pointer",
            fontSize: "16px",
            color: "#a0a0ff",
          }}
        >
          Help ?
        </div>
      </div>

      {/* Segment dropdown + Load Segment */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "flex-start",
          gap: "10px",
          marginBottom: "20px",
          alignItems: "center",
        }}
      >
        <select
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #333",
            backgroundColor: "#11142d",
            color: "#fff",
            fontSize: "14px",
            flex: "1",
            minWidth: "150px",
            maxWidth: "250px",
          }}
        >
          <option>Segment variations by anything...</option>
          <option>Title</option>
          <option>SKU</option>
          <option>Category</option>
          <option>Stock Quantity</option>
        </select>

        <button
          style={{
            padding: "8px 15px",
            borderRadius: "6px",
            border: "none",
            background: "linear-gradient(90deg, #4e54c8, #8f94fb)",
            color: "#fff",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
            minWidth: "120px",
          }}
        >
          Load Segment
        </button>
      </div>

      {/* Search bar + Bulk Import */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
          gap: "10px",
        }}
      >
        <form
          onSubmit={handleSearch}
          style={{ display: "flex", flexWrap: "wrap", gap: "10px", flex: "1" }}
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search variations"
            style={{
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #333",
              backgroundColor: "#11142d",
              color: "#fff",
              fontSize: "14px",
              flex: "1",
              minWidth: "150px",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "8px 15px",
              borderRadius: "6px",
              border: "none",
              background: "linear-gradient(90deg, #ff7e5f, #feb47b)",
              color: "#fff",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
              minWidth: "100px",
            }}
          >
            Search
          </button>
        </form>

        <button
          style={{
            padding: "8px 15px",
            borderRadius: "6px",
            border: "none",
            background: "linear-gradient(90deg, #43cea2, #185a9d)",
            color: "#fff",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
            minWidth: "150px",
            maxWidth: "200px",
          }}
        >
          Bulk Import Costs
        </button>
      </div>

      {/* Table */}
      <div
        style={{
          backgroundColor: "#11142d",
          borderRadius: "10px",
          padding: "20px",
          marginTop: "20px",
          overflowX: "auto",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                textAlign: "left",
                borderBottom: "1px solid #333",
                fontSize: "14px",
                color: "#ccc",
              }}
            >
              <th style={{ padding: "10px" }}>Variation</th>
              <th style={{ padding: "10px" }}>Retail Price</th>
              <th style={{ padding: "10px" }}>Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                colSpan="3"
                style={{
                  textAlign: "center",
                  padding: "40px",
                  color: "#777",
                }}
              >
                <img
                  src="/mnt/data/54a8c9b0-c77e-44e5-8d54-325a3adb942d.png"
                  alt="No variations"
                  style={{ width: "120px", marginBottom: "10px" }}
                />
                <div>No matching variations were found.</div>
                <div style={{ fontSize: "14px", color: "#aaa" }}>
                  Change the filters or dates above.
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}