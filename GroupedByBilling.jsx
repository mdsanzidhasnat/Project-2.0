// File: GroupedByBilling.jsx
import React, { useState } from "react";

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

const tableData = [
  { country: "USA", orders: 120, items: 300, customers: 100, netSales: 5000, avgNet: 41.67, grossSales: 5500, avgGross: 45.83 },
  { country: "UK", orders: 80, items: 200, customers: 70, netSales: 3500, avgNet: 43.75, grossSales: 4000, avgGross: 50.0 },
  { country: "BD", orders: 150, items: 400, customers: 130, netSales: 6000, avgNet: 46.15, grossSales: 6500, avgGross: 50.0 },
  { country: "Canada", orders: 60, items: 150, customers: 50, netSales: 2500, avgNet: 41.67, grossSales: 2800, avgGross: 46.67 },
  { country: "Australia", orders: 90, items: 220, customers: 80, netSales: 4000, avgNet: 50.0, grossSales: 4500, avgGross: 56.25 },
];

const GroupedByBilling = () => {
  const [selectedOption, setSelectedOption] = useState(groupedByOptions[0]);
  const [sortConfig, setSortConfig] = useState({ key: "country", direction: "asc" });

  const sortedData = [...tableData].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "asc" ? -1 : 1;
    if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc";
    setSortConfig({ key, direction });
  };

  const containerStyle = {
    padding: 20,
    fontFamily: "Arial, sans-serif",
  };

  const headerStyle = {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    flexWrap: "wrap",
    gap: 10,
  };

  const selectStyle = {
    padding: 5,
    backgroundColor: "#003366",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    minWidth: 150,
  };

  const buttonStyle = {
    padding: "5px 15px",
    cursor: "pointer",
    marginTop: 5,
  };

  const tableContainerStyle = {
    overflowX: "auto",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: 650,
  };

  const thStyle = {
    border: "1px solid #ccc",
    padding: "8px",
    cursor: "pointer",
    backgroundColor: "#003366",
    color: "#fff",
    textTransform: "capitalize",
    whiteSpace: "nowrap",
  };

  const tdStyle = {
    padding: "8px",
    whiteSpace: "nowrap",
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontWeight: "bold" }}>Grouped by:</span>
          <select value={selectedOption} onChange={(e) => setSelectedOption(e.target.value)} style={selectStyle}>
            {groupedByOptions.map((opt, idx) => (
              <option key={idx} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button style={buttonStyle}>AI Prompt</button>
          <button style={buttonStyle}>Export</button>
        </div>
      </div>

      {/* Table */}
      <div style={tableContainerStyle}>
        <table style={tableStyle}>
          <thead>
            <tr>
              {["country", "orders", "items", "customers", "netSales", "avgNet", "grossSales", "avgGross"].map((key) => (
                <th key={key} onClick={() => requestSort(key)} style={thStyle}>
                  {key === "country" ? "Billing Country" :
                   key === "avgNet" ? "Average Net" :
                   key === "avgGross" ? "Average Gross" :
                   key.replace(/([A-Z])/g, " $1")}
                  {sortConfig.key === key ? (sortConfig.direction === "asc" ? " ▲" : " ▼") : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, idx) => (
              <tr key={idx} style={{ borderBottom: "1px solid #ccc" }}>
                <td style={tdStyle}>{row.country}</td>
                <td style={tdStyle}>{row.orders}</td>
                <td style={tdStyle}>{row.items}</td>
                <td style={tdStyle}>{row.customers}</td>
                <td style={tdStyle}>{row.netSales}</td>
                <td style={tdStyle}>{row.avgNet}</td>
                <td style={tdStyle}>{row.grossSales}</td>
                <td style={tdStyle}>{row.avgGross}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GroupedByBilling;