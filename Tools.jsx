// File: Tools.jsx
import React from "react";

export default function Tools() {
  return (
    <div
      style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        background: "linear-gradient(135deg, #0a0d1f, #14182f)", // gradient for modern look
        padding: "40px",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Page Title */}
      <h1
        style={{
          fontSize: "38px",
          marginBottom: "40px",
          color: "#ffffff",
          textAlign: "left", // aligned to left
          width: "100%", // ensures it stays left aligned
          letterSpacing: "1px",
          fontWeight: "bold", // FIXED → added valid property
        }}
      >
        Costs
      </h1>

      {/* Section */}
      <div
        style={{
          backgroundColor: "#1f2236", // slightly lighter dark section
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
          maxWidth: "700px",
          width: "100%",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        {/* Section Header */}
        <h2
          style={{
            fontSize: "28px",
            marginBottom: "20px",
            color: "#f0f0f0",
            borderBottom: "2px solid #4caf50",
            paddingBottom: "8px",
            fontWeight: "600",
          }}
        >
          Step 1: Set Product Costs
        </h2>

        <p
          style={{
            fontSize: "16px",
            lineHeight: "1.8",
            color: "#d0d0d0",
            marginBottom: "25px",
          }}
        >
          You can use Metorik to track your product costs and profit.
          <br />
          It takes just moments to set up and will make keeping track of your
          COGS, profit, and margin as easy as possible.
          <br />
          <br />
          First, you need to set the cost of your products and variations.
        </p>

        {/* Set Product Costs Button */}
        <button
          style={{
            marginTop: "20px",
            padding: "14px 30px",
            background: "linear-gradient(90deg, #4caf50, #66bb6a)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.target.style.transform = "translateY(-3px)")
          }
          onMouseLeave={(e) =>
            (e.target.style.transform = "translateY(0)")
          }
          onClick={() => alert("Set Product Costs clicked!")}
        >
          Set Product Costs
        </button>

        {/* Advertising Costs Section */}
        <p
          style={{
            marginTop: "40px",
            fontSize: "16px",
            lineHeight: "1.8",
            color: "#d0d0d0",
          }}
        >
          If you just want to sync advertising costs from Google, Facebook, and
          other apps, you can do that first:
        </p>

        {/* Advertising Costs Button */}
        <button
          style={{
            marginTop: "15px",
            padding: "14px 30px",
            background: "linear-gradient(90deg, #2196f3, #42a5f5)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.target.style.transform = "translateY(-3px)")
          }
          onMouseLeave={(e) =>
            (e.target.style.transform = "translateY(0)")
          }
          onClick={() => alert("Advertising Costs clicked!")}
        >
          Advertising Costs
        </button>
      </div>
    </div>
  );
}