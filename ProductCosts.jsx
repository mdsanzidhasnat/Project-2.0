import React, { useMemo, useState } from "react";

// ProductCosts.jsx
// Single-file React component using inline styles + a tiny internal <style> block
// Export: default ProductCosts component. Save as ProductCosts.jsx and import into your app.

export default function ProductCosts() {
  const [segmentQuery, setSegmentQuery] = useState("");
  const [segmentBy, setSegmentBy] = useState("title");
  const [productSearch, setProductSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20; // show 20 products per page

  // Mock products
  const products = useMemo(
    () => [
      { id: 1, title: "Classic T-Shirt", sku: "TSH-001", category: "Apparel", stock: 120, retail: "$24.00", cost: "$10.00" },
      { id: 2, title: "Slim Jeans", sku: "JNS-101", category: "Apparel", stock: 45, retail: "$48.00", cost: "$22.00" },
      { id: 3, title: "Running Shoes", sku: "SHO-300", category: "Footwear", stock: 30, retail: "$79.00", cost: "$40.00" },
      { id: 4, title: "Baseball Cap", sku: "CAP-021", category: "Accessories", stock: 200, retail: "$15.00", cost: "$5.00" },
      { id: 5, title: "Leather Belt", sku: "BLT-450", category: "Accessories", stock: 80, retail: "$29.00", cost: "$12.00" },
      { id: 6, title: "Hoodie", sku: "HD-007", category: "Apparel", stock: 60, retail: "$59.00", cost: "$28.00" },
      { id: 7, title: "Sunglasses", sku: "SUN-900", category: "Accessories", stock: 25, retail: "$99.00", cost: "$45.00" },
      { id: 8, title: "Sports Socks", sku: "SCK-110", category: "Apparel", stock: 400, retail: "$8.50", cost: "$1.80" },
      { id: 9, title: "Gym Bag", sku: "BAG-221", category: "Bags", stock: 18, retail: "$39.00", cost: "$16.00" },
      { id: 10, title: "Watch Strap", sku: "WST-33", category: "Accessories", stock: 140, retail: "$12.00", cost: "$4.00" },
      { id: 11, title: "Wireless Earbuds", sku: "EAR-500", category: "Electronics", stock: 12, retail: "$129.00", cost: "$60.00" },
      { id: 12, title: "Desk Lamp", sku: "LMP-88", category: "Home", stock: 55, retail: "$34.00", cost: "$14.00" },
      { id: 13, title: "Travel Mug", sku: "MUG-012", category: "Home", stock: 230, retail: "$18.00", cost: "$6.50" },
      { id: 14, title: "Bluetooth Speaker", sku: "SPK-210", category: "Electronics", stock: 40, retail: "$89.00", cost: "$38.00" },
      { id: 15, title: "Yoga Mat", sku: "YGM-77", category: "Fitness", stock: 90, retail: "$32.00", cost: "$11.00" },
      { id: 16, title: "Water Bottle", sku: "WTB-03", category: "Fitness", stock: 300, retail: "$14.00", cost: "$3.20" },
      { id: 17, title: "Laptop Sleeve", sku: "LSV-66", category: "Bags", stock: 48, retail: "$22.00", cost: "$9.00" },
      { id: 18, title: "Noise Cancelling Headphones", sku: "HPH-900", category: "Electronics", stock: 9, retail: "$199.00", cost: "$95.00" },
      { id: 19, title: "Notebook A5", sku: "NTB-101", category: "Stationery", stock: 560, retail: "$6.00", cost: "$1.10" },
      { id: 20, title: "Mechanical Keyboard", sku: "KB-504", category: "Electronics", stock: 22, retail: "$129.00", cost: "$54.00" },
      { id: 21, title: "Gaming Mouse", sku: "MSE-707", category: "Electronics", stock: 33, retail: "$59.00", cost: "$24.00" },
      { id: 22, title: "Graphic Tablet", sku: "TAB-520", category: "Electronics", stock: 15, retail: "$149.00", cost: "$70.00" },
      { id: 23, title: "Power Bank", sku: "PBK-303", category: "Electronics", stock: 75, retail: "$45.00", cost: "$18.00" },
      { id: 24, title: "Smart Watch", sku: "SWT-909", category: "Electronics", stock: 28, retail: "$199.00", cost: "$88.00" },
      { id: 25, title: "Backpack", sku: "BKP-220", category: "Bags", stock: 50, retail: "$69.00", cost: "$30.00" },
      { id: 26, title: "Wireless Keyboard", sku: "WKB-778", category: "Electronics", stock: 40, retail: "$89.00", cost: "$35.00" },
      { id: 27, title: "Office Chair", sku: "CHR-992", category: "Home", stock: 20, retail: "$249.00", cost: "$110.00" },
      { id: 28, title: "Table Fan", sku: "FAN-601", category: "Home", stock: 60, retail: "$39.00", cost: "$15.00" },
      { id: 29, title: "Beanie Hat", sku: "BHT-331", category: "Accessories", stock: 85, retail: "$14.00", cost: "$5.50" },
      { id: 30, title: "Graphic Hoodie", sku: "GHD-712", category: "Apparel", stock: 44, retail: "$65.00", cost: "$25.00" },
    ],
    []
  );

  // filter logic
  const filtered = products.filter((p) => {
    const segVal = String(p[segmentBy]).toLowerCase();
    const segQuery = segmentQuery.toLowerCase().trim();
    const prodQuery = productSearch.toLowerCase().trim();

    const segmentMatch = segQuery === "" ? true : segVal.includes(segQuery);
    const productMatch =
      prodQuery === "" ||
      p.title.toLowerCase().includes(prodQuery) ||
      p.sku.toLowerCase().includes(prodQuery) ||
      p.category.toLowerCase().includes(prodQuery);

    return segmentMatch && productMatch;
  });

  const pageCount = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const currentData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const styles = {
    page: {
      fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      background: "linear-gradient(180deg,#071029 0%, #05061a 100%)",
      color: "#e6eef8",
      position: "relative",
    },
    headerWrap: {
      padding: 12,
      display: "flex",
      justifyContent: "space-between",
      gap: 12,
      alignItems: "center",
      background: "linear-gradient(180deg, rgba(6,12,30,0.6), rgba(3,6,15,0.45))",
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      width: "100%",
      zIndex: 1100,
      backdropFilter: "blur(8px)",
      borderBottom: "1px solid rgba(255,255,255,0.03)",
      boxShadow: "0 6px 24px rgba(2,6,23,0.6)",
      alignItems: "flex-start",
      flexWrap: "wrap",
    },
    headerLeft: { display: "flex", gap: 12, alignItems: "center", minWidth: 0 },
    pageTitle: {
      fontSize: 20,
      fontWeight: 700,
      letterSpacing: 0.3,
      padding: "8px 12px",
      borderRadius: 10,
      background: "linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
      color: "#eaf4ff",
      marginRight: 8,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
    container: {
      paddingTop: 112, // make space for fixed headerWrap (height + padding)
      paddingLeft: 20,
      paddingRight: 20,
      paddingBottom: 120,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      height: "100%",
      marginLeft: 0,
      marginRight: 0,
    },
    panel: {
      display: "flex",
      justifyContent: "space-between",
      gap: 12,
      alignItems: "center",
      background: "transparent",
      padding: 0,
      borderRadius: 10,
      boxShadow: "none",
      width: "100%",
    },
    leftCompact: { display: "flex", gap: 8, alignItems: "center", minWidth: 0 },
    right: { display: "flex", gap: 10, alignItems: "center", minWidth: 0 },
    inputSmall: {
      padding: "8px 10px",
      borderRadius: 8,
      border: "1px solid rgba(255,255,255,0.06)",
      background: "rgba(255,255,255,0.02)",
      color: "#eaf4ff",
      outline: "none",
      minWidth: 140,
      fontSize: 13,
    },
    inputMedium: {
      padding: "9px 12px",
      borderRadius: 8,
      border: "1px solid rgba(255,255,255,0.06)",
      background: "rgba(255,255,255,0.02)",
      color: "#eaf4ff",
      outline: "none",
      minWidth: 220,
      fontSize: 13,
    },
    selectCompact: {
      padding: "8px 10px",
      borderRadius: 8,
      border: "1px solid rgba(255,255,255,0.06)",
      background: "rgba(255,255,255,0.03)",
      color: "#eaf4ff",
      outline: "none",
      minWidth: 150,
      fontSize: 13,
    },
    button: {
      padding: "10px 14px",
      borderRadius: 8,
      border: "none",
      cursor: "pointer",
      background: "linear-gradient(90deg,#1b6cff,#6f4dff)",
      color: "white",
      fontWeight: 600,
      boxShadow: "0 8px 20px rgba(28,57,125,0.25)",
      fontSize: 13,
    },
    contentArea: {
      marginTop: 6,
      flex: 1,
      overflow: "auto",
      padding: 12,
      borderRadius: 10,
      background: "linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.00))",
      width: "100%",
    },
    table: { width: "100%", borderCollapse: "collapse", minWidth: 720, tableLayout: "fixed" },
    th: { textAlign: "left", padding: "12px 14px", fontSize: 13, opacity: 0.85, color: "#cfe6ff", borderBottom: "1px solid rgba(255,255,255,0.04)", whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
    td: { padding: "12px 14px", borderTop: "1px solid rgba(255,255,255,0.03)", whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
    productName: { color: "#eaf4ff", fontWeight: 700, textDecoration: "none", fontSize: 14, display: 'inline-block', maxWidth: '100%' },
    footer: {
      position: "fixed",
      left: 0,
      right: 0,
      bottom: 0,
      height: 72,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 20px",
      background: "linear-gradient(180deg, rgba(3,6,15,0.6), rgba(3,6,15,0.85))",
      borderTop: "1px solid rgba(255,255,255,0.03)",
      backdropFilter: "blur(6px)",
      gap: 12,
      zIndex: 1050,
    },
    pager: { display: "flex", gap: 8, alignItems: "center" },
    rowHover: { transition: "background 160ms ease, transform 120ms ease" },
    cardBase: {
      padding: 12,
      borderRadius: 12,
      background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
      boxShadow: "0 8px 20px rgba(3,7,20,0.6)",
      marginBottom: 12,
    },
  };

  function handleSave() {
    alert("Changes saved (mock). Implement API call here.");
  }

  function gotoNext() {
    setCurrentPage((p) => Math.min(pageCount, p + 1));
  }
  function gotoPrev() {
    setCurrentPage((p) => Math.max(1, p - 1));
  }

  return (
    <div style={styles.page}>
      {/* internal CSS for responsive behavior and mobile card view */}
      <style>{`
        /* hide scrollbars visually but keep them accessible */
        *::-webkit-scrollbar { width: 0; height: 0; }
        * { -ms-overflow-style: none; scrollbar-width: none; }

        .product-row:hover { background: rgba(255,255,255,0.02); transform: translateY(-2px); }
        a.product-link:hover { text-decoration: underline; }

        /* Desktop table visible by default; mobile cards hidden */
        .desktop-table { display: block; width: 100%; }
        .mobile-cards { display: none; }

        /* Provide a responsive table container that uses full width */
        .table-wrap { width: 100%; overflow-x: auto; }

        /* Header/panel layout on larger screens */
        .header-panel { display: flex; align-items: center; gap: 12px; width: 100%; justify-content: space-between; flex-wrap: wrap; }
        .panel-row { display: flex; gap: 12px; align-items: center; }

        /* Mobile-first adjustments at <= 880px */
        @media (max-width: 880px) {
          .panel-row { flex-direction: column; gap: 8px; align-items: stretch; width: 100%; }
          .compact-left { flex-direction: column; align-items: stretch; gap: 8px; width: 100%; }
          .right { flex-direction: column; align-items: stretch; gap: 8px; width: 100%; }

          /* Make inputs and buttons full width on mobile */
          .compact-left input, .compact-left select, .right input { width: 100% !important; min-width: 0 !important; }
          .mobile-button { width: 100% !important; }

          /* reduce header padding and title size on mobile */
          .page-title { font-size: 16px !important; padding: 6px 10px !important; border-radius: 8px !important; }

          /* footer adjustments */
          .fixed-footer { padding-left: 16px !important; padding-right: 16px !important; height: auto !important; gap: 12px; flex-direction: column; align-items: stretch; }

          /* Swap to card view for better mobile readability */
          .desktop-table { display: none !important; }
          .mobile-cards { display: block !important; }
        }

        /* small polish for links and buttons */
        .btn-disabled { opacity: 0.6; cursor: not-allowed; }

        /* ensure table cells truncate instead of wrapping */
        table.fixed-table td, table.fixed-table th { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

        /* keep header content from overlapping with the table's left/right edges on very small screens */
        .main-container { max-width: 1600px; margin-left: auto; margin-right: auto; }
      `}</style>

      {/* Sticky header + segment panel combined */}
      <div style={styles.headerWrap} className="header-wrap">
        <div style={styles.headerLeft}>
          <div className="page-title" style={styles.pageTitle}>Costs</div>
        </div>

        <div className="header-panel" style={{ flex: 1 }}>
          <div style={styles.panel} className="panel-row">
            <div style={styles.leftCompact} className="compact-left">
              <select
                value={segmentBy}
                onChange={(e) => { setSegmentBy(e.target.value); setCurrentPage(1); }}
                style={styles.selectCompact}
                aria-label="Segment by"
              >
                <option value="title">Title</option>
                <option value="sku">SKU</option>
                <option value="category">Category</option>
                <option value="stock">Stock Quantity</option>
              </select>

              <input
                placeholder={`Segment by... (${segmentBy})`}
                value={segmentQuery}
                onChange={(e) => { setSegmentQuery(e.target.value); setCurrentPage(1); }}
                style={styles.inputSmall}
                aria-label="Segment query"
              />
            </div>

            <div style={styles.right} className="right">
              <input
                placeholder="Search products (title, SKU, category...)"
                value={productSearch}
                onChange={(e) => { setProductSearch(e.target.value); setCurrentPage(1); }}
                style={styles.inputMedium}
                aria-label="Search products"
              />
              <button
                style={{ ...styles.button }}
                onClick={() => alert(`Load segment: ${segmentBy} contains \"${segmentQuery}\"`)}
                className="mobile-button"
              >
                Load
              </button>
              <button
                style={{ ...styles.button }}
                onClick={() => alert("Open bulk import modal (mock)")}
                className="mobile-button"
              >
                Bulk import
              </button>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.container} className="main-container">
        {/* Content area */}
        <div style={styles.contentArea} className="scroll-area">
          {/* --- Desktop table (hidden on mobile) --- */}
          <div className="desktop-table table-wrap" style={{ overflowX: 'auto' }}>
            <table className="fixed-table" style={styles.table}>
              {/* Colgroup to control column widths on large screens */}
              <colgroup>
                <col style={{ width: "36%" }} />
                <col style={{ width: "12%" }} />
                <col style={{ width: "16%" }} />
                <col style={{ width: "10%" }} />
                <col style={{ width: "13%" }} />
                <col style={{ width: "13%" }} />
              </colgroup>

              <thead>
                <tr>
                  <th style={styles.th}>Product</th>
                  <th style={styles.th}>SKU</th>
                  <th style={styles.th}>Category</th>
                  <th style={styles.th}>Stock</th>
                  <th style={styles.th}>Retail</th>
                  <th style={styles.th}>Cost</th>
                </tr>
              </thead>
              <tbody>
                {currentData.length === 0 ? (
                  <tr>
                    <td style={styles.td} colSpan={6}>No products found.</td>
                  </tr>
                ) : (
                  currentData.map((p) => (
                    <tr key={p.id} className="product-row" style={styles.rowHover}>
                      <td style={styles.td}>
                        <a href={`/products/${p.id}`} className="product-link" style={{ ...styles.productName }}>
                          {p.title}
                        </a>
                      </td>
                      <td style={styles.td}>{p.sku}</td>
                      <td style={styles.td}>{p.category}</td>
                      <td style={styles.td}>{p.stock}</td>
                      <td style={styles.td}>{p.retail}</td>
                      <td style={styles.td}>{p.cost}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* --- Mobile cards (shown only on small screens) --- */}
          <div className="mobile-cards">
            {currentData.length === 0 ? (
              <div style={{ color: '#cfe6ff' }}>No products found.</div>
            ) : (
              currentData.map((p) => (
                <div key={p.id} style={styles.cardBase} className="product-card" role="group" aria-label={`Product ${p.title}`}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <a href={`/products/${p.id}`} className="product-link" style={{ ...styles.productName, display: 'block', marginBottom: 6 }}>{p.title}</a>
                      <div style={{ fontSize: 13, opacity: 0.8 }}>{p.category} • SKU {p.sku}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{p.retail}</div>
                      <div style={{ fontSize: 12, opacity: 0.85 }}>{p.cost}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, gap: 8 }}>
                    <div style={{ fontSize: 13, opacity: 0.9 }}>Stock: {p.stock}</div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <a href={`/products/${p.id}`} style={{ textDecoration: 'none', fontSize: 13, padding: '8px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)', color: '#eaf4ff' }}>View</a>
                      <button onClick={() => alert(`Edit product ${p.id} (mock)`)} style={{ padding: '8px 12px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'linear-gradient(90deg,#1b6cff,#6f4dff)', color: 'white', fontWeight: 600 }}>Edit</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Footer fixed */}
      <div style={styles.footer} className="fixed-footer">
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: 'wrap' }}>
          <button style={{ ...styles.button }} onClick={handleSave}>Save changes</button>
          <div style={{ fontSize: 13, opacity: 0.85 }}>Showing {filtered.length} results</div>
        </div>

        <div style={styles.pager}>
          <button
            style={{ ...styles.button, padding: "8px 10px" , ...(currentPage === 1 ? { opacity: 0.6, cursor: 'not-allowed' } : {}) }}
            onClick={gotoPrev}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className={currentPage === 1 ? 'btn-disabled' : ''}
          >Prev</button>

          <div style={{ minWidth: 80, textAlign: "center" }}>{currentPage} / {pageCount}</div>

          <button
            style={{ ...styles.button, padding: "8px 10px", ...(currentPage === pageCount ? { opacity: 0.6, cursor: 'not-allowed' } : {}) }}
            onClick={gotoNext}
            disabled={currentPage === pageCount}
            aria-label="Next page"
            className={currentPage === pageCount ? 'btn-disabled' : ''}
          >Next</button>
        </div>
      </div>
    </div>
  );
}