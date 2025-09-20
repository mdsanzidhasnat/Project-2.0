// File: External.jsx
// Fully inline-styled JSX clone of the provided "Costs" page
// Professional, modern, and attractive darkest-blue theme design
// Full-page layout with larger font sizes (+2px)

import React, { useState } from "react";

export default function External() {
  const [fields, setFields] = useState({
    orderTotalCost: "",
    orderLineItemCost: "",
    orderProductCost: "",
    orderShippingCost: "",
    orderTransactionCost: "",
    orderExtraCost: "",
  });

  const handleChange = (e) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#0a1128",
        color: "#f0f0f0",
        minHeight: "100vh",
        padding: "40px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          background: "#0d1b2a",
          borderRadius: "12px",
          padding: "40px",
          boxShadow: "0 6px 25px rgba(0,0,0,0.5)",
          boxSizing: "border-box",
        }}
      >
        <h2
          style={{
            fontSize: "26px", // +2
            fontWeight: "600",
            marginBottom: "25px",
            color: "#ffffff",
          }}
        >
          Costs
        </h2>

        <h3
          style={{
            fontSize: "20px", // +2
            fontWeight: "500",
            marginBottom: "15px",
            color: "#e0e0e0",
          }}
        >
          Calculate Costs Externally
        </h3>

        <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#c0c0c0" }}> {/* +2 */}
          This is an advanced option for when our other cost settings aren’t
          sufficient.
        </p>
        <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#c0c0c0" }}>
          Instead of using Metorik to calculate your order costs, you can
          calculate costs externally in WooCommerce, by storing the order/item/etc.
          costs in{" "}
          <a
            href="#"
            style={{ color: "#3b82f6", textDecoration: "underline" }}
          >
            custom fields / meta
          </a>{" "}
          – learn more.
        </p>
        <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#c0c0c0" }}>
          When a custom field has been set for the order cost, we will use it
          instead of calculating the cost.
        </p>
        <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#c0c0c0" }}>
          Below you should enter the custom field / meta key for the field where
          the cost is stored:
        </p>

        {/* Inputs */}
        <div style={{ marginTop: "25px" }}>
          {[
            { label: "Order Total Cost", name: "orderTotalCost", placeholder: "_wc_cog_order_total_cost" },
            { label: "Order Line Item Cost", name: "orderLineItemCost", placeholder: "_wc_cog_item_total_cost" },
          ].map((field, idx) => (
            <div key={idx} style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "16px", // +2
                  fontWeight: "500",
                  marginBottom: "6px",
                  color: "#d1d5db",
                }}
              >
                {field.label}
              </label>
              <input
                type="text"
                name={field.name}
                value={fields[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #2c2f38",
                  backgroundColor: "#0a1a40",
                  color: "#f0f0f0",
                  fontSize: "16px", // +2
                  outline: "none",
                }}
              />
            </div>
          ))}

          <p
            style={{
              fontSize: "15px", // +2
              fontStyle: "italic",
              color: "#9ca3af",
              margin: "20px 0",
            }}
          >
            Optionally, you can also set custom fields to be used for specific
            order costs, which will then be used in Metorik's reports:
          </p>

          {[
            { label: "Order Product Cost", name: "orderProductCost", placeholder: "_wc_mtk_order_product_cost" },
            { label: "Order Shipping Cost", name: "orderShippingCost", placeholder: "_wc_mtk_order_shipping_cost" },
            { label: "Order Transaction Cost", name: "orderTransactionCost", placeholder: "_wc_mtk_order_transaction_cost" },
            { label: "Order Extra Cost", name: "orderExtraCost", placeholder: "_wc_mtk_order_extra_cost" },
          ].map((field, idx) => (
            <div key={idx} style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "16px", // +2
                  fontWeight: "500",
                  marginBottom: "6px",
                  color: "#d1d5db",
                }}
              >
                {field.label}
              </label>
              <input
                type="text"
                name={field.name}
                value={fields[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #2c2f38",
                  backgroundColor: "#0a1a40",
                  color: "#f0f0f0",
                  fontSize: "16px", // +2
                  outline: "none",
                }}
              />
            </div>
          ))}
        </div>

        {/* Save button */}
        <button
          style={{
            marginTop: "25px",
            padding: "12px 24px",
            backgroundColor: "#2563eb",
            border: "none",
            borderRadius: "8px",
            color: "#fff",
            fontWeight: "600",
            fontSize: "16px", // +2
            cursor: "pointer",
            transition: "background 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#2563eb")}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}