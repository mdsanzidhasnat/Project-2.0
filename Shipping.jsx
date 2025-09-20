// File: Shipping.jsx
import React, { useState } from "react";
import shippingImage from "../../assets/image.jpg"; 

export default function Shipping() {
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("");

  const handleCountryChange = (e) => setSelectedCountry(e.target.value);
  const handleMethodChange = (e) => setSelectedMethod(e.target.value);

  const connectShipStation = () => alert("ShipStation Connected!");

  const addCountryRule = () => {
    if (selectedCountry) {
      alert(`Added shipping rule for ${selectedCountry}`);
      setSelectedCountry("");
    }
  };

  const addMethodRule = () => {
    if (selectedMethod) {
      alert(`Added shipping method rule for ${selectedMethod}`);
      setSelectedMethod("");
    }
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#0f111a",
        color: "#ffffff",
        minHeight: "100vh",
        padding: "40px",
        display: "flex",
        flexWrap: "wrap",
        gap: "30px",
      }}
    >
      {/* Left Section */}
      <div style={{ flex: "1 1 500px", minWidth: "300px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "30px" }}>
          Costs
        </h1>

        {/* Info Box */}
        <div
          style={{
            backgroundColor: "#1c1f2a",
            padding: "20px",
            borderRadius: "8px",
            marginBottom: "30px",
            lineHeight: "1.6",
            fontSize: "14px",
          }}
        >
          We will only set a shipping cost on orders that have at least one{" "}
          <em>shipping line</em>.
          <br />
          <br />
          Your store's default product weight unit is <strong>kg</strong>. To change this,
          update the weight unit setting in{" "}
          <a href="#" style={{ color: "#5b6bf2", textDecoration: "underline" }}>
            WooCommerce here
          </a>{" "}
          and then sync the default weight here - <strong>sync default weight</strong>. You
          may need to{" "}
          <a href="#" style={{ color: "#5b6bf2", textDecoration: "underline" }}>
            calculate your costs
          </a>{" "}
          again after updating this, if you have weight-based costs below.
        </div>

        {/* ShipStation Section */}
        <div
          style={{
            backgroundColor: "#1c1f2a",
            padding: "20px",
            borderRadius: "8px",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "15px",
            }}
          >
            <h2 style={{ fontSize: "18px", fontWeight: "bold" }}>ShipStation</h2>
            <span style={{ fontSize: "12px", color: "#888" }}>Learn More ℹ️</span>
          </div>
          <p style={{ fontSize: "14px", marginBottom: "15px", lineHeight: "1.6" }}>
            If you use ShipStation, you may connect it. If enabled, we will try to set
            each order's shipping cost using the actual cost from ShipStation.
          </p>
          <button
            onClick={connectShipStation}
            style={{
              backgroundColor: "#5b6bf2",
              color: "#fff",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Connect ShipStation
          </button>
        </div>

        {/* Country Rules Section */}
        <div
          style={{
            backgroundColor: "#1c1f2a",
            padding: "20px",
            borderRadius: "8px",
            marginBottom: "30px",
          }}
        >
          <h2 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "15px" }}>
            Country Rules
          </h2>
          <p style={{ fontSize: "14px", marginBottom: "15px", lineHeight: "1.6" }}>
            First we will try to set the shipping cost based on country rules you set up
            here. <em>You don't need to set a cost for every country.</em>
          </p>
          <div style={{ display: "flex", gap: "10px" }}>
            <select
              value={selectedCountry}
              onChange={handleCountryChange}
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #333",
                backgroundColor: "#0f111a",
                color: "#fff",
                fontSize: "14px",
              }}
            >
              <option value="">Select a country...</option>
              <option value="USA">USA</option>
              <option value="Canada">Canada</option>
              <option value="UK">UK</option>
              <option value="Australia">Australia</option>
              <option value="Bangladesh">Bangladesh</option>
            </select>
            <button
              onClick={addCountryRule}
              style={{
                backgroundColor: "#5b6bf2",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Add Country Rule
            </button>
          </div>
        </div>

        {/* Method Rules Section */}
        <div
          style={{
            backgroundColor: "#1c1f2a",
            padding: "20px",
            borderRadius: "8px",
            marginBottom: "30px",
          }}
        >
          <h2 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "15px" }}>
            Method Rules
          </h2>
          <p style={{ fontSize: "14px", marginBottom: "15px", lineHeight: "1.6" }}>
            If no shipping cost is set based on the above country rules, you can apply a
            shipping cost based on the <strong>shipping method title</strong>. You don't
            need to set a cost for every shipping method.
          </p>
          <div style={{ display: "flex", gap: "10px" }}>
            <select
              value={selectedMethod}
              onChange={handleMethodChange}
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #333",
                backgroundColor: "#0f111a",
                color: "#fff",
                fontSize: "14px",
              }}
            >
              <option value="">Select a shipping method...</option>
              <option value="Standard">Standard</option>
              <option value="Express">Express</option>
              <option value="Overnight">Overnight</option>
            </select>
            <button
              onClick={addMethodRule}
              style={{
                backgroundColor: "#5b6bf2",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Add Shipping Method Rule
            </button>
          </div>
        </div>

        {/* Backup Rules Section */}
        <div
          style={{
            backgroundColor: "#1c1f2a",
            padding: "20px",
            borderRadius: "8px",
          }}
        >
          <h2 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "15px" }}>
            Backup Rules
          </h2>
          <p style={{ fontSize: "14px", marginBottom: "15px", lineHeight: "1.6" }}>
            If no shipping cost is set based on the above rules, you can apply a backup
            shipping cost.
          </p>
          <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
            <button
              style={{
                backgroundColor: "#5b6bf2",
                color: "#fff",
                padding: "10px 15px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
                flex: 1,
              }}
            >
              Use a fixed amount
            </button>
            <button
              style={{
                backgroundColor: "#333",
                color: "#fff",
                padding: "10px 15px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
                flex: 1,
              }}
            >
              Use amount charged to customer
            </button>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "10px" }}>
            <input
              type="number"
              placeholder="Weight Cost"
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #333",
                backgroundColor: "#0f111a",
                color: "#fff",
                fontSize: "14px",
              }}
            />
            <select
              style={{
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #333",
                backgroundColor: "#0f111a",
                color: "#fff",
                fontSize: "14px",
              }}
            >
              <option value="/kg">/ kg</option>
              <option value="/lb">/ lb</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <input
              type="number"
              placeholder="Handling Fee (£)"
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #333",
                backgroundColor: "#0f111a",
                color: "#fff",
                fontSize: "14px",
              }}
            />
            <span>+ % of Order Total</span>
            <input
              type="number"
              placeholder="%"
              style={{
                width: "60px",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #333",
                backgroundColor: "#0f111a",
                color: "#fff",
                fontSize: "14px",
              }}
            />
          </div>

          <p style={{ fontSize: "12px", marginTop: "10px", color: "#888" }}>
            Get cost from a custom field in WooCommerce?
          </p>
        </div>
      </div>

      {/* Right Section - Illustration */}
      <div style={{ flex: "1 1 300px", display: "flex", justifyContent: "center" }}>
        <img
          src={shippingImage} 
          alt="Shipping Illustration"
          style={{ width: "100%", height: "50%" ,maxWidth: "350px", aspectRatio: "1 / 1", objectFit: "cover" }}
        />
      </div>
    </div>
  );
}