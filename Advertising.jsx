// File: Advertising.jsx
import React, { useState } from "react";

export default function Advertising() {
  const [csvUrl, setCsvUrl] = useState("");

  const containerStyle = {
    backgroundColor: "#0f1117",
    color: "#fff",
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  };

  const sectionStyle = {
    backgroundColor: "#11141d",
    borderRadius: "8px",
    padding: "20px",
    marginBottom: "20px",
  };

  const sectionHeaderStyle = {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "15px",
  };

  const infoTextStyle = {
    fontSize: "14px",
    marginBottom: "10px",
    lineHeight: "1.5",
  };

  const integrationItemStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0f1117",
    padding: "10px 15px",
    borderRadius: "6px",
    marginBottom: "10px",
    border: "1px solid #1c1f2a",
  };

  const buttonStyle = {
    backgroundColor: "#2a2d3f",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "4px",
    cursor: "pointer",
  };

  const inputStyle = {
    width: "100%",
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #333",
    marginRight: "10px",
    backgroundColor: "#0f1117",
    color: "#fff",
  };

  const handleConnect = (platform) => {
    alert(`${platform} Connect button clicked!`);
  };

  const handleSaveCsv = () => {
    alert(`CSV URL saved: ${csvUrl}`);
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ marginBottom: "20px" }}>Costs</h1>

      <div style={sectionStyle}>
        <p style={infoTextStyle}>
          You can sync and import daily advertising costs for the{" "}
          <span style={{ color: "#5a7fff", cursor: "pointer" }}>cost</span>{" "}
          reports.
        </p>
      </div>

      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>Integrations</div>

        {[
          { name: "Facebook Ads" },
          { name: "Google Ads" },
          { name: "TikTok Ads" },
          { name: "Pinterest Ads" },
          { name: "Microsoft Ads" },
        ].map((platform) => (
          <div key={platform.name} style={integrationItemStyle}>
            <span>{platform.name}</span>
            <button
              style={buttonStyle}
              onClick={() => handleConnect(platform.name)}
            >
              Connect
            </button>
          </div>
        ))}

        <p style={{ ...infoTextStyle, marginTop: "10px" }}>
          We'll automatically sync your{" "}
          <span style={{ color: "#5a7fff", cursor: "pointer" }}>
            daily ad costs
          </span>{" "}
          every 15 minutes -{" "}
          <span style={{ color: "#5a7fff", cursor: "pointer" }}>learn more</span>.
        </p>
      </div>

      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>CSV Sync</div>

        <p style={infoTextStyle}>
          Additionally, you can publish a CSV file online with your daily costs.
          We will then sync it once a day and import the data into Metorik.
        </p>
        <p style={infoTextStyle}>
          If you have Google, Facebook, and/or TikTok integrated above, this
          will add additional costs.
        </p>
        <p style={infoTextStyle}>
          The CSV should be based off{" "}
          <span style={{ color: "#5a7fff", cursor: "pointer" }}>this template</span>. 
          If you have a Google account,{" "}
          <span style={{ color: "#5a7fff", cursor: "pointer" }}>
            click here
          </span>{" "}
          to create a copy of the template. Step by step instructions can be
          found{" "}
          <span style={{ color: "#5a7fff", cursor: "pointer" }}>in the docs here</span>.
        </p>

        <div style={{ display: "flex", marginTop: "10px" }}>
          <input
            type="text"
            placeholder="URL"
            style={inputStyle}
            value={csvUrl}
            onChange={(e) => setCsvUrl(e.target.value)}
          />
          <button style={buttonStyle} onClick={handleSaveCsv}>
            Save
          </button>
          <button style={{ ...buttonStyle, marginLeft: "5px" }}>Sync Now</button>
        </div>
      </div>
    </div>
  );
}