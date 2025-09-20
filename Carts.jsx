import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sampleCarts = [
  { id: "Cart001", customer: "John Doe", items: 3, total: "$350", created: "2025-09-01", note: "Express shipping" },
  { id: "Cart002", customer: "Jane Smith", items: 5, total: "$720", created: "2025-09-03", note: "Gift wrap" },
  { id: "Cart003", customer: "Alice Brown", items: 2, total: "$180", created: "2025-08-27", note: "" },
  { id: "Cart004", customer: "Bob Martin", items: 4, total: "$400", created: "2025-09-02", note: "Apply coupon: SAVE10" },
  { id: "Cart005", customer: "Carlos Vega", items: 6, total: "$1,120", created: "2025-09-05", note: "Bulk order" },
  { id: "Cart006", customer: "Diana Prince", items: 1, total: "$85", created: "2025-09-06", note: "Customer asked Q" },
  { id: "Cart007", customer: "Ethan Hunt", items: 9, total: "$2,340", created: "2025-09-07", note: "Hold for verification" },
  { id: "Cart008", customer: "Fiona Gallagher", items: 2, total: "$210", created: "2025-09-08", note: "" },
  { id: "Cart009", customer: "George King", items: 7, total: "$980", created: "2025-09-09", note: "High priority" },
  { id: "Cart010", customer: "Hanna Lee", items: 3, total: "$300", created: "2025-09-10", note: "Local pickup" },

  // Added 50 more carts
  { id: "Cart011", customer: "Ian Turner", items: 8, total: "$640", created: "2025-08-30", note: "" },
  { id: "Cart012", customer: "Jasmine Patel", items: 2, total: "$150", created: "2025-09-04", note: "Gift message" },
  { id: "Cart013", customer: "Kevin White", items: 10, total: "$1,500", created: "2025-08-25", note: "Corporate order" },
  { id: "Cart014", customer: "Laura Chen", items: 1, total: "$45", created: "2025-09-11", note: "" },
  { id: "Cart015", customer: "Marcus Young", items: 4, total: "$320", created: "2025-08-29", note: "Urgent" },
  { id: "Cart016", customer: "Nina Gomez", items: 3, total: "$255", created: "2025-09-12", note: "" },
  { id: "Cart017", customer: "Oscar Diaz", items: 12, total: "$2,400", created: "2025-08-20", note: "Wholesale" },
  { id: "Cart018", customer: "Paula Rivers", items: 5, total: "$475", created: "2025-09-07", note: "" },
  { id: "Cart019", customer: "Quentin Blake", items: 2, total: "$190", created: "2025-09-08", note: "Gift wrap" },
  { id: "Cart020", customer: "Rita Moreno", items: 7, total: "$980", created: "2025-08-18", note: "" },

  { id: "Cart021", customer: "Samir Khan", items: 6, total: "$690", created: "2025-09-03", note: "VIP" },
  { id: "Cart022", customer: "Tara O'Neil", items: 3, total: "$225", created: "2025-08-26", note: "" },
  { id: "Cart023", customer: "Umar Farouk", items: 9, total: "$1,260", created: "2025-09-01", note: "Hold for address confirmation" },
  { id: "Cart024", customer: "Violet Adams", items: 1, total: "$60", created: "2025-08-31", note: "" },
  { id: "Cart025", customer: "Wesley Clark", items: 11, total: "$1,980", created: "2025-09-02", note: "Bulk discount applied" },
  { id: "Cart026", customer: "Ximena Ruiz", items: 2, total: "$140", created: "2025-08-22", note: "" },
  { id: "Cart027", customer: "Yasmin Ali", items: 4, total: "$360", created: "2025-09-05", note: "Local pickup" },
  { id: "Cart028", customer: "Zack Miller", items: 8, total: "$880", created: "2025-08-28", note: "" },
  { id: "Cart029", customer: "Aaliyah Ray", items: 3, total: "$270", created: "2025-09-06", note: "Gift wrap" },
  { id: "Cart030", customer: "Ben Holt", items: 5, total: "$475", created: "2025-09-09", note: "" },

  { id: "Cart031", customer: "Cara Simmons", items: 2, total: "$130", created: "2025-09-10", note: "" },
  { id: "Cart032", customer: "Devon Park", items: 7, total: "$770", created: "2025-08-21", note: "High priority" },
  { id: "Cart033", customer: "Elena Fisher", items: 6, total: "$660", created: "2025-08-24", note: "" },
  { id: "Cart034", customer: "Felix Grant", items: 1, total: "$55", created: "2025-09-11", note: "" },
  { id: "Cart035", customer: "Greta Novak", items: 4, total: "$360", created: "2025-09-04", note: "Hold for payment" },
  { id: "Cart036", customer: "Hector Ruiz", items: 9, total: "$1,170", created: "2025-08-23", note: "" },
  { id: "Cart037", customer: "Iris Park", items: 3, total: "$255", created: "2025-09-08", note: "" },
  { id: "Cart038", customer: "Jared Cole", items: 10, total: "$1,250", created: "2025-08-19", note: "Apply promo: SEPT25" },
  { id: "Cart039", customer: "Kelsey Moore", items: 2, total: "$160", created: "2025-09-07", note: "" },
  { id: "Cart040", customer: "Liam O'Connor", items: 5, total: "$525", created: "2025-08-27", note: "" },

  { id: "Cart041", customer: "Maya Singh", items: 6, total: "$720", created: "2025-09-12", note: "Gift wrap" },
  { id: "Cart042", customer: "Noah Bennett", items: 3, total: "$285", created: "2025-08-16", note: "" },
  { id: "Cart043", customer: "Olivia Park", items: 8, total: "$960", created: "2025-08-17", note: "Express shipping" },
  { id: "Cart044", customer: "Peter Zhao", items: 4, total: "$340", created: "2025-08-29", note: "" },
  { id: "Cart045", customer: "Queenie Lau", items: 7, total: "$840", created: "2025-09-01", note: "" },
  { id: "Cart046", customer: "Rafael Costa", items: 2, total: "$150", created: "2025-09-03", note: "Customer note: leave at door" },
  { id: "Cart047", customer: "Sofia Marino", items: 5, total: "$525", created: "2025-08-26", note: "" },
  { id: "Cart048", customer: "Theo James", items: 11, total: "$1,760", created: "2025-08-25", note: "Large order - verify" },
  { id: "Cart049", customer: "Una Brooks", items: 1, total: "$40", created: "2025-09-06", note: "" },
  { id: "Cart050", customer: "Victor Huang", items: 9, total: "$1,080", created: "2025-08-20", note: "" },
  { id: "Cart051", customer: "Winnie Zhao", items: 3, total: "$255", created: "2025-09-02", note: "" },
  { id: "Cart052", customer: "Xander Price", items: 4, total: "$320", created: "2025-09-05", note: "Apply coupon: XANDER10" },
  { id: "Cart053", customer: "Yvonne Park", items: 6, total: "$690", created: "2025-08-18", note: "" },
  { id: "Cart054", customer: "Zane Richards", items: 2, total: "$170", created: "2025-09-09", note: "" },
  { id: "Cart055", customer: "Asha Menon", items: 7, total: "$770", created: "2025-08-22", note: "Local pickup" },
  { id: "Cart056", customer: "Bobby Ray", items: 5, total: "$510", created: "2025-09-10", note: "" },
  { id: "Cart057", customer: "Cecilia Park", items: 8, total: "$1,040", created: "2025-08-21", note: "" },
  { id: "Cart058", customer: "Dante Rossi", items: 3, total: "$210", created: "2025-09-11", note: "Gift wrap" },
  { id: "Cart059", customer: "Emi Tanaka", items: 10, total: "$1,300", created: "2025-08-24", note: "" },
  { id: "Cart060", customer: "Fabian Cruz", items: 12, total: "$2,160", created: "2025-09-13", note: "Priority: overnight" }
];

export default function Carts() {
  const [carts, setCarts] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null); // selected cart for details
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setCarts(sampleCarts), 300);
    return () => clearTimeout(timeout);
  }, []);

  const filtered = carts.filter(
    (c) =>
      c.customer.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase())
  );

  const openDetails = (cart) => {
    setSelected(cart);
    setPanelOpen(true);
    // keep focus manageable - could add focus management here
  };

  const closeDetails = () => {
    setPanelOpen(false);
    // leave selected so panel can animate out smoothly
    setTimeout(() => setSelected(null), 220);
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#071028",
        padding: "16px",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "#071028",
          paddingTop: 8,
          paddingBottom: 8,
        }}
      >
        <div style={{ flex: "1 1 auto", minWidth: "200px" }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#e8ebf8" }}>
            Carts
          </h1>
          <p style={{ marginTop: 4, color: "#c7cffc" }}>
            View all active shopping carts.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          style={{
            padding: "8px 16px",
            background: "#6366f1",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
            fontWeight: 600,
            transition: "0.2s",
            flexShrink: 0,
          }}
          onClick={() => alert("Cart settings clicked!")}
        >
          Cart Settings
        </motion.button>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.3 }}
        style={{ marginTop: 20, width: "100%" }}
      >
        <input
          type="text"
          placeholder="Search by Customer or Cart ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "10px 14px",
            borderRadius: 8,
            border: "1px solid #2c334d",
            background: "#0f172a",
            color: "#e8ebf8",
            outline: "none",
            fontSize: 14,
            boxSizing: "border-box",
          }}
        />
      </motion.div>

      {/* Main area: table/cards + right-side panel */}
      <div
        style={{
          display: "flex",
          gap: 24,
          marginTop: 24,
          width: "100%",
          alignItems: "flex-start",
        }}
      >
        <motion.div
          style={{
            flex: 1,
            minWidth: 0, // allow overflow container to work
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
        >
          {/* Desktop Table */}
          <div
            style={{
              overflowX: "auto",
              width: "100%",
            }}
            className="desktop-table"
          >
            <div
              style={{
                background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
                borderRadius: 10,
                padding: 8,
                boxShadow: "0 2px 12px rgba(2,6,23,0.6)",
                border: "1px solid rgba(255,255,255,0.02)",
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: 760,
                  tableLayout: "fixed",
                }}
              >
                <thead>
                  <tr
                    style={{
                      color: "#9aa0c9",
                      textAlign: "left",
                      fontSize: 13,
                    }}
                  >
                    <th style={{ padding: "14px 18px", position: "sticky", top: 0, background: "transparent" }}>
                      Cart ID
                    </th>
                    <th style={{ padding: "14px 18px", position: "sticky", top: 0, background: "transparent" }}>
                      Customer
                    </th>
                    <th style={{ padding: "14px 18px", position: "sticky", top: 0, background: "transparent", width: 90 }}>
                      Items
                    </th>
                    <th style={{ padding: "14px 18px", position: "sticky", top: 0, background: "transparent", width: 110 }}>
                      Total
                    </th>
                    <th style={{ padding: "14px 18px", position: "sticky", top: 0, background: "transparent", width: 140 }}>
                      Created
                    </th>
                    <th style={{ padding: "14px 18px", position: "sticky", top: 0, background: "transparent", width: 140 }}>
                      Note
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {filtered.map((c, idx) => (
                      <motion.tr
                        key={c.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        style={{
                          background: idx % 2 === 0 ? "linear-gradient(90deg, rgba(255,255,255,0.01), rgba(255,255,255,0))" : "transparent",
                          borderBottom: "1px solid rgba(255,255,255,0.02)",
                          cursor: "pointer",
                        }}
                        whileHover={{
                          scale: 1.01,
                          // slightly lift row on hover
                        }}
                      >
                        <td style={{ padding: "12px 18px", color: "#e8ebf8", fontWeight: 600 }}>
                          {c.id}
                        </td>
                        <td style={{ padding: "12px 18px" }}>
                          <button
                            onClick={() => openDetails(c)}
                            style={{
                              background: "transparent",
                              border: "none",
                              padding: 0,
                              margin: 0,
                              color: "#bfc8ff",
                              cursor: "pointer",
                              textDecoration: "underline",
                              fontSize: 14,
                              textAlign: "left",
                            }}
                            title={`View ${c.customer}'s cart`}
                          >
                            {c.customer}
                          </button>
                        </td>
                        <td style={{ padding: "12px 18px", color: "#d7ddff", textAlign: "center" }}>{c.items}</td>
                        <td style={{ padding: "12px 18px", color: "#d7ddff", fontWeight: 700 }}>{c.total}</td>
                        <td style={{ padding: "12px 18px", color: "#c7cffc" }}>{c.created}</td>
                        <td style={{ padding: "12px 18px", color: "#9fa6dc", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {c.note || "—"}
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div
            style={{
              display: "grid",
              gap: "12px",
              width: "100%",
              marginTop: 12,
            }}
            className="mobile-cards"
          >
            <AnimatePresence>
              {filtered.map((c) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ scale: 1.02 }}
                  style={{
                    background: "#0b1020",
                    border: "1px solid #1c2033",
                    borderRadius: 8,
                    padding: "12px 16px",
                    color: "#e8ebf8",
                    width: "100%",
                    boxShadow: "0 2px 8px rgba(2,6,23,0.5)",
                  }}
                >
                  <p style={{ margin: "6px 0" }}>
                    <strong>Cart ID:</strong> {c.id}
                  </p>
                  <p style={{ margin: "6px 0" }}>
                    <strong>Customer:</strong>{" "}
                    <button
                      onClick={() => openDetails(c)}
                      style={{
                        background: "transparent",
                        border: "none",
                        padding: 0,
                        margin: 0,
                        color: "#bfc8ff",
                        cursor: "pointer",
                        textDecoration: "underline",
                        fontSize: 14,
                      }}
                    >
                      {c.customer}
                    </button>
                  </p>
                  <p style={{ margin: "6px 0" }}>
                    <strong>Items:</strong> {c.items}
                  </p>
                  <p style={{ margin: "6px 0" }}>
                    <strong>Total:</strong> {c.total}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <p style={{ marginTop: 12, color: "#c7cffc" }}>No carts found.</p>
          )}
        </motion.div>

        {/* Right-side Details Panel (desktop) */}
        <AnimatePresence>
          {panelOpen && (
            <motion.aside
              key="panel"
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 200, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              style={{
                width: 360,
                minWidth: 260,
                maxWidth: "36%",
                background: "#0b1220",
                borderRadius: 10,
                padding: 16,
                boxShadow: "0 10px 30px rgba(2,6,23,0.7)",
                border: "1px solid rgba(255,255,255,0.02)",
                color: "#e8ebf8",
                position: "relative",
                alignSelf: "flex-start",
              }}
              className="details-panel"
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 16 }}>{selected ? selected.customer : "Cart Details"}</h3>
                  <div style={{ color: "#9fa6dc", fontSize: 13 }}>{selected ? selected.id : ""}</div>
                </div>
                <button
                  onClick={closeDetails}
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.04)",
                    color: "#c7cffc",
                    padding: "6px 10px",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Close
                </button>
              </div>

              <div style={{ marginTop: 12, borderTop: "1px dashed rgba(255,255,255,0.03)", paddingTop: 12 }}>
                {selected ? (
                  <>
                    <div style={{ marginBottom: 8 }}>
                      <div style={{ color: "#9fa6dc", fontSize: 13 }}>Items</div>
                      <div style={{ fontWeight: 700, fontSize: 18 }}>{selected.items}</div>
                    </div>

                    <div style={{ marginBottom: 8 }}>
                      <div style={{ color: "#9fa6dc", fontSize: 13 }}>Total</div>
                      <div style={{ fontWeight: 700, fontSize: 18 }}>{selected.total}</div>
                    </div>

                    <div style={{ marginBottom: 8 }}>
                      <div style={{ color: "#9fa6dc", fontSize: 13 }}>Created</div>
                      <div style={{ fontSize: 14 }}>{selected.created}</div>
                    </div>

                    <div style={{ marginBottom: 12 }}>
                      <div style={{ color: "#9fa6dc", fontSize: 13 }}>Notes</div>
                      <div style={{ fontSize: 14 }}>{selected.note || "No notes"}</div>
                    </div>

                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        onClick={() => alert(`Open full cart ${selected.id}`)}
                        style={{
                          flex: 1,
                          padding: "10px 12px",
                          borderRadius: 8,
                          border: "none",
                          background: "#6366f1",
                          color: "#fff",
                          cursor: "pointer",
                          fontWeight: 700,
                        }}
                      >
                        Open Cart
                      </button>
                      <button
                        onClick={() => alert(`Mark ${selected.id} as reviewed`)}
                        style={{
                          padding: "10px 12px",
                          borderRadius: 8,
                          border: "1px solid rgba(255,255,255,0.05)",
                          background: "transparent",
                          color: "#c7cffc",
                          cursor: "pointer",
                          fontWeight: 700,
                        }}
                      >
                        Review
                      </button>
                    </div>
                  </>
                ) : (
                  <div style={{ color: "#9fa6dc" }}>Select a cart to view details</div>
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Responsive CSS */}
      <style>
        {`
          @media (min-width: 768px) {
            .desktop-table { display: block !important; }
            .mobile-cards { display: none !important; }
          }
          @media (max-width: 767px) {
            /* On small screens, hide the right panel and show modal instead */
            .details-panel { display: none !important; }
            /* We'll show a small bottom sheet/modal when a cart is selected */
            .mobile-details-sheet {
              position: fixed;
              left: 12px;
              right: 12px;
              bottom: 12px;
              background: #0b1220;
              border-radius: 12px;
              padding: 14px;
              z-index: 80;
              box-shadow: 0 10px 30px rgba(2,6,23,0.7);
              border: 1px solid rgba(255,255,255,0.02);
            }
          }

          input:focus { box-shadow: 0 0 0 3px rgba(99,102,241,0.12); }
          ::-webkit-scrollbar { height: 8px; width: 8px; }
          ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.06); border-radius: 8px; }

          /* Make table text not wrap awkwardly */
          table td, table th { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

        `}
      </style>

      {/* Mobile details bottom sheet (simple implementation) */}
      <AnimatePresence>
        {panelOpen && (
          <motion.div
            className="mobile-details-sheet"
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 200, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ display: "none" }}
          >
            {/* We hide this block with CSS on desktop; on mobile media query it's shown */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{selected ? selected.customer : ""}</div>
                <div style={{ color: "#9fa6dc", fontSize: 12 }}>{selected ? selected.id : ""}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() => {
                    // if on mobile, this will close sheet
                    closeDetails();
                  }}
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.04)",
                    color: "#c7cffc",
                    padding: "6px 10px",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Close
                </button>
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <div style={{ color: "#9fa6dc", fontSize: 13 }}>Items</div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{selected ? selected.items : ""}</div>

              <div style={{ marginTop: 8 }}>
                <div style={{ color: "#9fa6dc", fontSize: 13 }}>Total</div>
                <div style={{ fontSize: 16 }}>{selected ? selected.total : ""}</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}