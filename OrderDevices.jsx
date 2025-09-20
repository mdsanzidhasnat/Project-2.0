import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
} from "recharts";

const mockData = [
  { os: "Windows", orders: 13, sales: 1683, avg: 129.4 },
  { os: "Linux", orders: 1, sales: 18, avg: 17.9 },
  { os: "iOS", orders: 1, sales: 14, avg: 14.2 },
];

const browsersData = [
  { browser: "Chrome", orders: 9, sales: 1200, avg: 133.3 },
  { browser: "Firefox", orders: 3, sales: 300, avg: 100.0 },
  { browser: "Brave", orders: 3, sales: 215, avg: 71.7 },
];

// Darkened color palette
const COLORS = ["#1e40af", "#2e3a8f", "#0f766e"]; // darker blues/teal
const BROWSER_COLORS = ["#0369a1", "#1e40af", "#5b21b6"]; // darker browser tones

export default function OrderDevices() {
  const [data, setData] = useState([]);
  const [totalOrders, setTotalOrders] = useState(0);

  useEffect(() => {
    setData(mockData);
    const total = mockData.reduce((sum, item) => sum + item.orders, 0);
    setTotalOrders(total);
  }, []);

  const desktop = data.find((d) => d.os === "Windows")?.orders || 0;
  const mobile =
    (data.find((d) => d.os === "iOS")?.orders || 0) +
    (data.find((d) => d.os === "Linux")?.orders || 0);

  const desktopPct = totalOrders ? ((desktop / totalOrders) * 100).toFixed(1) : "0.0";
  const mobilePct = totalOrders ? ((mobile / totalOrders) * 100).toFixed(1) : "0.0";

  const progressDesktopFlex = totalOrders ? desktop / totalOrders : 0.001;
  const progressMobileFlex = totalOrders ? mobile / totalOrders : 0.001;

  const formatCurrency = (v) =>
    `£${Number(v).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

  const totalSales = data.reduce((s, i) => s + (i.sales || 0), 0);

  // visual helpers
  const maxOrders = Math.max(...(data.map((d) => d.orders).concat([1])));
  const maxBrowserOrders = Math.max(...(browsersData.map((b) => b.orders).concat([1])));

  return (
    <div className="od-page">
      <style>{`
        :root{
          --bg:#05060a; /* darker page background */
          --card-grad-1:linear-gradient(180deg,#071025,#060b16);
          --card-grad-2:linear-gradient(180deg,#0b1220,#061018);
          --muted:#7f8ea6;
          --text:#dce8fb;
        }

        .od-page{
          background:var(--bg);
          color:var(--text);
          min-height:100vh;
          font-family:Inter, Arial, sans-serif;
          padding:20px;
          box-sizing:border-box;
        }

        /* Sticky header */
        .od-header{
          display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;gap:12px;flex-wrap:wrap;
          position:sticky; top:12px; z-index:50; padding:10px 14px; backdrop-filter: blur(6px);
          background:linear-gradient(180deg, rgba(5,6,10,0.88), rgba(5,6,10,0.6)); border-radius:10px; border:1px solid rgba(255,255,255,0.03);
        }
        .od-header-left{display:flex;align-items:center;gap:12px}
        .od-title{margin:0;font-size:22px;font-weight:700}

        .od-date-chips{display:flex;gap:10px}
        .od-chip{background:#07080b;border:1px solid #151820;padding:8px 12px;border-radius:10px;font-size:13px;color:var(--muted)}

        /* Cards grid: responsive using auto-fit */
        .od-cards-grid{
          display:grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap:20px;
          margin-bottom:22px;
        }
        .od-card{border-radius:12px;padding:18px;box-shadow:0 8px 30px rgba(2,6,23,0.75);border:1px solid rgba(255,255,255,0.02);background:var(--card-grad-1)}

        .od-progress{display:flex;height:40px;border-radius:12px;overflow:hidden;margin-bottom:26px;background:#041022;border:1px solid rgba(255,255,255,0.02)}
        .od-progress .segment{display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;min-width:80px}
        .od-progress .desktop{background:linear-gradient(90deg,#1e40af,#155e75)}
        .od-progress .mobile{background:linear-gradient(90deg,#2e3a8f,#0f766e)}

        .od-section{display:flex;gap:20px;align-items:stretch;margin-bottom:26px;flex-wrap:wrap}
        .od-table-container{flex:1 1 420px;min-width:280px;background:linear-gradient(180deg,#06132a,#08182f);border-radius:12px;padding:18px;border:1px solid rgba(255,255,255,0.02);overflow:hidden}
        .od-pie-container{flex: 0 0 520px; max-width:520px; min-width:260px;background:linear-gradient(180deg,#071026,#081426);border-radius:12px;padding:18px;display:flex;align-items:center;justify-content:center}

        table{width:100%;border-collapse:separate;border-spacing:0 12px;font-size:15px}
        thead th{padding:10px 12px;text-align:left;font-size:15px;color:#bfcff0;font-weight:700;opacity:0.95}
        td{padding:8px 12px;font-size:15px;color:var(--text);vertical-align:top}

        .row-card{display:flex;align-items:center;justify-content:space-between;gap:12px;background:linear-gradient(90deg, rgba(255,255,255,0.01), rgba(255,255,255,0.005));border-radius:10px;padding:12px;border-left:4px solid transparent;transition:transform 160ms ease,box-shadow 160ms ease,background 160ms ease}
        .row-card:hover{transform:translateY(-6px);box-shadow:0 10px 30px rgba(2,6,23,0.7);background:linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))}

        .avatar{min-width:44px;min-height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;color:#fff;background:linear-gradient(135deg,#1e40af,rgba(255,255,255,0.04));box-shadow:0 4px 14px rgba(2,6,23,0.5)}

        .mini-bar-wrapper{width:140px;height:8px;background:rgba(255,255,255,0.03);border-radius:6px;overflow:hidden;margin-left:12px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.02)}
        .mini-bar-inner{height:100%;transition: width 280ms ease}

        /* Browsers section re-use */
        .browsers-grid{display:flex;gap:20px;align-items:stretch;flex-wrap:wrap}

        /* Responsive breakpoints */
        @media (max-width: 980px){
          .od-pie-container{flex-basis:420px; max-width:420px}
          .od-table-container{flex-basis:1 1 360px}
        }

        @media (max-width: 720px){
          .od-header{align-items:flex-start}
          .od-date-chips{width:100%;justify-content:flex-start}
          .od-pie-container{width:100%;min-width:unset;flex:1 1 auto;max-width:none}
          .od-table-container{min-width:unset;flex:1 1 auto}
          .od-section, .browsers-grid{flex-direction:column}
          .od-progress{flex-direction:column;height:auto}
          .od-progress .segment{padding:12px 10px;min-width:unset}
          .od-cards-grid{grid-template-columns:repeat(auto-fit, minmax(180px, 1fr))}
        }

        @media (max-width:420px){
          .mini-bar-wrapper{width:100px}
          .avatar{min-width:40px;min-height:40px}
          .od-title{font-size:18px}
          thead th{font-size:13px}
          td{font-size:13px}
        }
      `}</style>

      {/* Header (sticky) */}
      <div className="od-header">
        <div className="od-header-left">
          <h2 className="od-title">Order Devices</h2>
          <button
            style={{
              background: "linear-gradient(90deg,#18206b,#2e3a8f)",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "8px 14px",
              cursor: "pointer",
              fontSize: 13,
              boxShadow: "0 6px 18px rgba(30,58,175,0.12)",
            }}
          >
            Segment
          </button>
        </div>

        <div className="od-date-chips">
          <div className="od-chip">Jul 1, 2025 - Aug 1, 2025</div>
          <div className="od-chip">Aug 2, 2025 - Sep 2, 2025</div>
        </div>
      </div>

      {/* Cards */}
      <div className="od-cards-grid">
        {/* Desktop Card */}
        <div className="od-card" style={{ background: "var(--card-grad-1)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
            <div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 6 }}>Desktop</div>
              <div style={{ fontSize: 20, fontWeight: 800 }}>{desktop} orders</div>
              <div style={{ fontSize: 14, color: "#8ef0a3", marginTop: 6 }}>↑ {desktopPct}%</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 15, color: "#cbd6ea" }}>{formatCurrency(totalSales)}</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Gross sales</div>
            </div>
          </div>
        </div>

        {/* Mobile Card */}
        <div className="od-card" style={{ background: "linear-gradient(180deg,#061025,#071427)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
            <div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 6 }}>Mobile</div>
              <div style={{ fontSize: 20, fontWeight: 800 }}>{mobile} orders</div>
              <div style={{ fontSize: 14, color: "#8ef0a3", marginTop: 6 }}>↑ {mobilePct}%</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 15, color: "#cbd6ea" }}>{formatCurrency(data.find((d) => d.os === "iOS")?.sales || 0)}</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Gross sales (iOS)</div>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="od-card" style={{ background: "var(--card-grad-2)" }}>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 6 }}>Summary</div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>{totalOrders} total orders</div>
          <div style={{ marginTop: 8, fontSize: 14, color: "var(--muted)" }}>
            Average order value: {formatCurrency((totalSales / Math.max(totalOrders, 1)).toFixed(2))}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="od-progress" role="progressbar" aria-valuenow={totalOrders}>
        <div className="segment desktop" style={{ flex: progressDesktopFlex }}>
          Desktop ({desktopPct}%)
        </div>
        <div className="segment mobile" style={{ flex: progressMobileFlex }}>
          Mobile ({mobilePct}%)
        </div>
      </div>

      {/* OS Table + Pie */}
      <div className="od-section">
        <div className="od-table-container">
          <h3 style={{ marginTop: 0, marginBottom: 12, fontSize: 18 }}>Operating systems of matching orders</h3>

          <table>
            <thead>
              <tr>
                <th>Operating System</th>
                <th style={{ width: 90, textAlign: "right" }}>Orders</th>
                <th style={{ width: 120, textAlign: "right" }}>Gross Sales</th>
                <th style={{ width: 110, textAlign: "right" }}>Average Order</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, idx) => {
                const accent = COLORS[idx % COLORS.length];
                const barPct = Math.round((item.orders / maxOrders) * 100);
                const initials = item.os.split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();

                return (
                  <tr key={item.os}>
                    <td>
                      <div className="row-card" style={{ borderLeft: `4px solid ${accent}` }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div className="avatar" style={{ background: `linear-gradient(135deg, ${accent}, rgba(255,255,255,0.04))` }}>{initials}</div>
                          <div>
                            <div style={{ fontSize: 15, fontWeight: 700, color: "#eaf3ff" }}>{item.os}</div>
                            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>OS — {item.orders} orders</div>
                          </div>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ textAlign: "right", minWidth: 120 }}>
                            <div style={{ fontSize: 15, fontWeight: 700 }}>{item.orders}</div>
                            <div style={{ fontSize: 12, color: "var(--muted)" }}>{formatCurrency(item.sales)}</div>
                          </div>

                          <div className="mini-bar-wrapper" aria-hidden>
                            <div className="mini-bar-inner" style={{ width: `${barPct}%`, background: `linear-gradient(90deg, ${accent}, #7cc3ff)` }} />
                          </div>
                        </div>
                      </div>
                    </td>

                    <td style={{ textAlign: "right", verticalAlign: "middle" }}>{item.orders}</td>
                    <td style={{ textAlign: "right", verticalAlign: "middle" }}>{formatCurrency(item.sales)}</td>
                    <td style={{ textAlign: "right", verticalAlign: "middle" }}>{formatCurrency(item.avg)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="od-pie-container">
          <ResponsiveContainer width="100%" height={380}>
            <PieChart>
              <Tooltip wrapperStyle={{ background: "#061020", border: "none", color: "#e6eef8" }} />
              <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ color: "#cbd6ea", fontSize: 13 }} />
              <Pie
                data={data}
                dataKey="orders"
                nameKey="os"
                cx="50%"
                cy="45%"
                innerRadius={80}
                outerRadius={140}
                paddingAngle={6}
                label={({ name, percent }) => `${name} ${ (percent * 100).toFixed(0) }%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Browsers Table + Pie */}
      <div style={{ marginTop: 8 }}>
        <h3 style={{ margin: "0 0 12px 0", fontSize: 18 }}>Browsers of matching orders</h3>
        <div className="browsers-grid">
          <div className="od-table-container" style={{ minWidth: 300 }}>
            <table>
              <thead>
                <tr>
                  <th>Browser</th>
                  <th style={{ width: 90, textAlign: "right" }}>Orders</th>
                  <th style={{ width: 120, textAlign: "right" }}>Gross Sales</th>
                  <th style={{ width: 110, textAlign: "right" }}>Average Order</th>
                </tr>
              </thead>

              <tbody>
                {browsersData.map((b, idx) => {
                  const accent = BROWSER_COLORS[idx % BROWSER_COLORS.length];
                  const barPct = Math.round((b.orders / maxBrowserOrders) * 100);
                  const initials = b.browser.split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();

                  return (
                    <tr key={b.browser}>
                      <td>
                        <div className="row-card" style={{ borderLeft: `4px solid ${accent}` }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div className="avatar" style={{ background: `linear-gradient(135deg, ${accent}, rgba(255,255,255,0.04))` }}>{initials}</div>
                            <div>
                              <div style={{ fontSize: 15, fontWeight: 700, color: "#eaf3ff" }}>{b.browser}</div>
                              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>{b.orders} orders</div>
                            </div>
                          </div>

                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{ textAlign: "right", minWidth: 120 }}>
                              <div style={{ fontSize: 15, fontWeight: 700 }}>{b.orders}</div>
                              <div style={{ fontSize: 12, color: "var(--muted)" }}>{formatCurrency(b.sales)}</div>
                            </div>

                            <div className="mini-bar-wrapper" aria-hidden>
                              <div className="mini-bar-inner" style={{ width: `${barPct}%`, background: `linear-gradient(90deg, ${accent}, #a3bffa)` }} />
                            </div>
                          </div>
                        </div>
                      </td>

                      <td style={{ textAlign: "right", verticalAlign: "middle" }}>{b.orders}</td>
                      <td style={{ textAlign: "right", verticalAlign: "middle" }}>{formatCurrency(b.sales)}</td>
                      <td style={{ textAlign: "right", verticalAlign: "middle" }}>{formatCurrency(b.avg)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="od-pie-container" style={{ minWidth: 300 }}>
            <ResponsiveContainer width="100%" height={420}>
              <PieChart>
                <Tooltip wrapperStyle={{ background: "#061020", border: "none", color: "#e6eef8" }} />
                <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ color: "#cbd6ea", fontSize: 13 }} />
                <Pie
                  data={browsersData}
                  dataKey="orders"
                  nameKey="browser"
                  cx="50%"
                  cy="45%"
                  innerRadius={90}
                  outerRadius={160}
                  paddingAngle={6}
                  label={({ name, percent }) => `${name} ${ (percent * 100).toFixed(0) }%`}
                >
                  {browsersData.map((entry, index) => (
                    <Cell key={`cell-br-${index}`} fill={BROWSER_COLORS[index % BROWSER_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}