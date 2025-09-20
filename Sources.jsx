import React, { useMemo, useState, useEffect } from "react";

export default function Sources() {
  const sampleData = {
    referer: [
      { site: "www.google.com", orders: 8, ordersChange: "↑ 167%", gross: 112.67, grossChange: "↑ 35.8%", avg: 14.08, avgChange: "↓ 49.1%", netSales: 95.5, netAvg: 11.94 },
      { site: "Unknown", orders: 3, ordersChange: "↑ 50.0%", gross: 1532.49, grossChange: "↑ 3739%", avg: 510.83, avgChange: "↑ 2459%", netSales: 1400, netAvg: 466.67 },
      { site: "www.bing.com", orders: 1, ordersChange: "0%", gross: 12.04, grossChange: "0%", avg: 12.04, avgChange: "0%", netSales: 12.04, netAvg: 12.04 },
      { site: "mskeydeals.com", orders: 1, ordersChange: "0%", gross: 14.2, grossChange: "↓ 20.8%", avg: 14.2, avgChange: "↓ 20.8%", netSales: 12.8, netAvg: 12.8 },
      { site: "statics.teams.cdn.office.net", orders: 1, ordersChange: "0%", gross: 14.99, grossChange: "0%", avg: 14.99, avgChange: "0%", netSales: 14.99, netAvg: 14.99 },
      { site: "duckduckgo.com", orders: 1, ordersChange: "0%", gross: 28.29, grossChange: "0%", avg: 28.29, avgChange: "0%", netSales: 25.0, netAvg: 25.0 },

      // Added items to bring total referer rows to ~50
      { site: "facebook.com", orders: 6, ordersChange: "↑ 40%", gross: 360.0, grossChange: "↑ 30%", avg: 60.0, avgChange: "↑ 10%", netSales: 330, netAvg: 55 },
      { site: "reddit.com", orders: 4, ordersChange: "↑ 12%", gross: 220.0, grossChange: "↑ 8%", avg: 55.0, avgChange: "↑ 2%", netSales: 200, netAvg: 50 },
      { site: "twitter.com", orders: 2, ordersChange: "↓ 10%", gross: 90.0, grossChange: "↓ 5%", avg: 45.0, avgChange: "↓ 2%", netSales: 80, netAvg: 40 },
      { site: "linkedin.com", orders: 3, ordersChange: "↑ 5%", gross: 150.0, grossChange: "↑ 6%", avg: 50.0, avgChange: "↑ 3%", netSales: 140, netAvg: 46.67 },
      { site: "techcrunch.com", orders: 1, ordersChange: "0%", gross: 24.5, grossChange: "0%", avg: 24.5, avgChange: "0%", netSales: 22, netAvg: 22.0 },
      { site: "medium.com", orders: 2, ordersChange: "↑ 20%", gross: 70.0, grossChange: "↑ 15%", avg: 35.0, avgChange: "↑ 10%", netSales: 62, netAvg: 31.0 },
      { site: "example-blog.com", orders: 1, ordersChange: "0%", gross: 12.0, grossChange: "0%", avg: 12.0, avgChange: "0%", netSales: 10, netAvg: 10.0 },
      { site: "affiliate.partner1.com", orders: 5, ordersChange: "↑ 25%", gross: 450.0, grossChange: "↑ 20%", avg: 90.0, avgChange: "↑ 5%", netSales: 420, netAvg: 84.0 },
      { site: "affiliate.partner2.com", orders: 2, ordersChange: "↓ 5%", gross: 120.0, grossChange: "↓ 2%", avg: 60.0, avgChange: "↓ 1%", netSales: 110, netAvg: 55.0 },
      { site: "newsletter.example", orders: 3, ordersChange: "↑ 15%", gross: 210.0, grossChange: "↑ 12%", avg: 70.0, avgChange: "↑ 8%", netSales: 195, netAvg: 65.0 },
      { site: "partner-site.org", orders: 2, ordersChange: "0%", gross: 95.0, grossChange: "0%", avg: 47.5, avgChange: "0%", netSales: 88, netAvg: 44.0 },
      { site: "forum.example", orders: 1, ordersChange: "0%", gross: 15.0, grossChange: "0%", avg: 15.0, avgChange: "0%", netSales: 13, netAvg: 13.0 },
      { site: "coupon-site.com", orders: 4, ordersChange: "↑ 40%", gross: 320.0, grossChange: "↑ 30%", avg: 80.0, avgChange: "↑ 15%", netSales: 300, netAvg: 75.0 },
      { site: "producthunt.com", orders: 1, ordersChange: "0%", gross: 45.0, grossChange: "0%", avg: 45.0, avgChange: "0%", netSales: 40, netAvg: 40.0 },
      { site: "youtube.com", orders: 3, ordersChange: "↑ 10%", gross: 210.0, grossChange: "↑ 10%", avg: 70.0, avgChange: "↑ 3%", netSales: 190, netAvg: 63.33 },
      { site: "instagram.com", orders: 4, ordersChange: "↑ 25%", gross: 260.0, grossChange: "↑ 20%", avg: 65.0, avgChange: "↑ 12%", netSales: 240, netAvg: 60.0 },
      { site: "pinterest.com", orders: 2, ordersChange: "↓ 8%", gross: 90.0, grossChange: "↓ 5%", avg: 45.0, avgChange: "↓ 3%", netSales: 82, netAvg: 41.0 },
      { site: "blog.partner.com", orders: 2, ordersChange: "↑ 5%", gross: 110.0, grossChange: "↑ 4%", avg: 55.0, avgChange: "↑ 2%", netSales: 100, netAvg: 50.0 },
      { site: "search.example", orders: 1, ordersChange: "0%", gross: 19.99, grossChange: "0%", avg: 19.99, avgChange: "0%", netSales: 18, netAvg: 18.0 },
      { site: "referral-site.net", orders: 3, ordersChange: "↑ 30%", gross: 195.0, grossChange: "↑ 20%", avg: 65.0, avgChange: "↑ 10%", netSales: 180, netAvg: 60.0 },
      { site: "adnetwork.com", orders: 5, ordersChange: "↑ 60%", gross: 575.0, grossChange: "↑ 40%", avg: 115.0, avgChange: "↑ 30%", netSales: 530, netAvg: 106.0 },
      { site: "direct.visit", orders: 10, ordersChange: "↑ 5%", gross: 900.0, grossChange: "↑ 8%", avg: 90.0, avgChange: "↑ 3%", netSales: 820, netAvg: 82.0 },
      { site: "referral-campaign.com", orders: 3, ordersChange: "↑ 10%", gross: 210.0, grossChange: "↑ 9%", avg: 70.0, avgChange: "↑ 4%", netSales: 190, netAvg: 63.33 },
      { site: "guestpost.site", orders: 1, ordersChange: "0%", gross: 29.0, grossChange: "0%", avg: 29.0, avgChange: "0%", netSales: 26, netAvg: 26.0 },
      { site: "comparison-site.com", orders: 2, ordersChange: "↑ 2%", gross: 130.0, grossChange: "↑ 1%", avg: 65.0, avgChange: "↑ 1%", netSales: 120, netAvg: 60.0 },
      { site: "dealsite.com", orders: 6, ordersChange: "↑ 70%", gross: 540.0, grossChange: "↑ 50%", avg: 90.0, avgChange: "↑ 25%", netSales: 500, netAvg: 83.33 },
      { site: "rss.example", orders: 1, ordersChange: "0%", gross: 10.0, grossChange: "0%", avg: 10.0, avgChange: "0%", netSales: 9, netAvg: 9.0 },
      { site: "local.news", orders: 2, ordersChange: "↓ 3%", gross: 85.0, grossChange: "↓ 1%", avg: 42.5, avgChange: "↓ 1%", netSales: 78, netAvg: 39.0 },
      { site: "coupon-aggregator.org", orders: 3, ordersChange: "↑ 12%", gross: 195.0, grossChange: "↑ 10%", avg: 65.0, avgChange: "↑ 6%", netSales: 180, netAvg: 60.0 },
      { site: "influencer.example", orders: 2, ordersChange: "↑ 30%", gross: 140.0, grossChange: "↑ 28%", avg: 70.0, avgChange: "↑ 20%", netSales: 128, netAvg: 64.0 },
      { site: "affiliate-blog.com", orders: 4, ordersChange: "↑ 18%", gross: 320.0, grossChange: "↑ 15%", avg: 80.0, avgChange: "↑ 10%", netSales: 300, netAvg: 75.0 },
      { site: "search-partner.org", orders: 1, ordersChange: "0%", gross: 8.99, grossChange: "0%", avg: 8.99, avgChange: "0%", netSales: 8, netAvg: 8.0 },
      { site: "promo.example", orders: 2, ordersChange: "↑ 45%", gross: 160.0, grossChange: "↑ 37%", avg: 80.0, avgChange: "↑ 30%", netSales: 150, netAvg: 75.0 },
      { site: "news-outlet.com", orders: 3, ordersChange: "↑ 7%", gross: 225.0, grossChange: "↑ 5%", avg: 75.0, avgChange: "↑ 3%", netSales: 210, netAvg: 70.0 },
      { site: "community.example", orders: 1, ordersChange: "0%", gross: 49.99, grossChange: "0%", avg: 49.99, avgChange: "0%", netSales: 45, netAvg: 45.0 },
      { site: "forum2.example", orders: 2, ordersChange: "↓ 12%", gross: 90.0, grossChange: "↓ 10%", avg: 45.0, avgChange: "↓ 6%", netSales: 82, netAvg: 41.0 },
      { site: "webinar.example", orders: 1, ordersChange: "↑ 100%", gross: 120.0, grossChange: "↑ 100%", avg: 120.0, avgChange: "↑ 100%", netSales: 110, netAvg: 110.0 },
      { site: "referral2.com", orders: 2, ordersChange: "↑ 9%", gross: 130.0, grossChange: "↑ 8%", avg: 65.0, avgChange: "↑ 4%", netSales: 120, netAvg: 60.0 },
      { site: "search-engine.xyz", orders: 1, ordersChange: "0%", gross: 11.5, grossChange: "0%", avg: 11.5, avgChange: "0%", netSales: 10.5, netAvg: 10.5 },
      { site: "media-partner.net", orders: 3, ordersChange: "↑ 3%", gross: 210.0, grossChange: "↑ 2%", avg: 70.0, avgChange: "↑ 1%", netSales: 195, netAvg: 65.0 },
      { site: "guest-post-site.co", orders: 1, ordersChange: "0%", gross: 34.99, grossChange: "0%", avg: 34.99, avgChange: "0%", netSales: 32, netAvg: 32.0 },
      { site: "external-widget.com", orders: 2, ordersChange: "↑ 11%", gross: 150.0, grossChange: "↑ 9%", avg: 75.0, avgChange: "↑ 5%", netSales: 140, netAvg: 70.0 },
      { site: "viral-post.example", orders: 7, ordersChange: "↑ 300%", gross: 700.0, grossChange: "↑ 250%", avg: 100.0, avgChange: "↑ 200%", netSales: 650, netAvg: 92.86 }
    ],
    landing: [
      { site: "Homepage", orders: 12, ordersChange: "↑ 10%", gross: 800.0, grossChange: "↑ 20%", avg: 66.67, avgChange: "↑ 5%", netSales: 720, netAvg: 60 },
      { site: "Promo Landing", orders: 4, ordersChange: "↑ 300%", gross: 240.0, grossChange: "↑ 400%", avg: 60.0, avgChange: "↑ 200%", netSales: 200, netAvg: 50 },
    ],
    utms: [
      { site: "utm_source=facebook", orders: 6, ordersChange: "↑ 40%", gross: 360.0, grossChange: "↑ 30%", avg: 60.0, avgChange: "↑ 10%", netSales: 330, netAvg: 55 },
      { site: "utm_source=newsletter", orders: 2, ordersChange: "↓ 20%", gross: 80.0, grossChange: "↓ 10%", avg: 40.0, avgChange: "↓ 5%", netSales: 70, netAvg: 35 },
    ],
  };

  const [mode, setMode] = useState("referer");
  const [query, setQuery] = useState("");
  const [compareOpen, setCompareOpen] = useState(false);
  const [dateA, setDateA] = useState("");
  const [dateB, setDateB] = useState("");
  const [data, setData] = useState(sampleData[mode]);

  useEffect(() => {
    setData(sampleData[mode]);
  }, [mode]);

  const filtered = useMemo(() => {
    if (!query) return data;
    return data.filter((r) => r.site.toLowerCase().includes(query.toLowerCase()));
  }, [data, query]);

  const totals = useMemo(() => {
    const tOrders = filtered.reduce((s, r) => s + (r.orders || 0), 0);
    const tGross = filtered.reduce((s, r) => s + (r.gross || 0), 0);
    const tNet = filtered.reduce((s, r) => s + (r.netSales || 0), 0);
    const avg = filtered.length ? tGross / filtered.length : 0;
    const netAvg = filtered.length ? tNet / filtered.length : 0;
    return { tOrders, tGross, avg, tNet, netAvg };
  }, [filtered]);

  function formatCurrency(v) {
    return `£${(v || 0).toFixed(2)}`;
  }

  function exportCSV() {
    const headers = ["Referring Site", "Orders", "Gross Sales", "Average Order", "Net Sales", "Net Avg"];
    const rows = filtered.map((r) => [r.site, r.orders, r.gross, r.avg, r.netSales, r.netAvg]);
    const csvContent = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sources_${mode}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function aiAction() {
    alert("AI Prompt executed (placeholder)");
  }

  function makeSiteUrl(site) {
    if (!site) return null;
    const s = site.trim();
    const noExternal = ["unknown", "homepage", "promo landing"];
    if (noExternal.includes(s.toLowerCase())) return null;
    if (s.toLowerCase().startsWith("utm_") || s.includes("utm_source=")) return null;
    if (/^https?:\/\//i.test(s)) return s;
    if (s.includes(".") && !s.includes(" ")) {
      return `https://${s}`;
    }
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0b1220] text-slate-200 p-4 sm:p-6 md:p-8 font-sans text-base sm:text-lg">
      <style>{`
        /* hide scrollbar but keep scroll functionality */
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        /* ensure table footer row (totals) sticks to bottom inside scroll container */
        .table-container table tfoot tr {
          position: sticky;
          bottom: 0;
          z-index: 10;
        }
      `}</style>

      <div className="w-full mx-auto">
        {/* Top row - sticky header */}
        <div className="sticky top-0 z-30 bg-[#0b1220] pt-4 pb-2 -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 border-b border-slate-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 md:mb-0 gap-4 md:gap-0">
            <div className="flex items-center gap-4 md:gap-6 flex-wrap">
              <h2 className="text-white text-2xl sm:text-3xl font-semibold">Order Sources</h2>
              <button className="text-sm sm:text-base px-3 sm:px-4 py-2 bg-slate-800 rounded-md border border-slate-700">Segment</button>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
              <div className="flex items-center bg-[#0f1724] p-1 sm:p-2 rounded-full shadow-sm gap-1 sm:gap-2 flex-wrap">
                {[
                  { key: "referer", label: "Referer" },
                  { key: "landing", label: "Landing" },
                  { key: "utms", label: "UTMs" },
                ].map((m) => (
                  <button
                    key={m.key}
                    onClick={() => setMode(m.key)}
                    className={`px-3 sm:px-4 py-1 sm:py-2 rounded-full text-sm sm:text-base font-medium transition ${
                      mode === m.key
                        ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md"
                        : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCompareOpen((v) => !v)}
                className="px-3 sm:px-4 py-1 sm:py-2 bg-[#0f1724] rounded-md border border-slate-700 text-sm sm:text-base hover:scale-[1.01] transition-shadow"
              >
                Compare
              </button>

              <div className="text-sm sm:text-base text-slate-400">{dateA && dateB ? `${dateA} — ${dateB}` : "No range"}</div>
            </div>
          </div>

          {/* Compare date pickers (kept inside sticky header so they scroll with it) */}
          {compareOpen && (
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-2 sm:mb-0">
              <input
                type="date"
                value={dateA}
                onChange={(e) => setDateA(e.target.value)}
                className="bg-[#081125] border border-slate-700 p-2 sm:p-3 rounded-md text-sm sm:text-base"
                aria-label="Compare date A"
              />
              <input
                type="date"
                value={dateB}
                onChange={(e) => setDateB(e.target.value)}
                className="bg-[#081125] border border-slate-700 p-2 sm:p-3 rounded-md text-sm sm:text-base"
                aria-label="Compare date B"
              />
            </div>
          )}
        </div>

        <div className="bg-[#0f1724] p-3 sm:p-4 rounded-md mb-4 sm:mb-6 text-sm sm:text-base text-slate-300">
          Note: We only have source data available from when you started using Metorik or when you enabled WooCommerce source tracking.
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-4 sm:mb-6">
          <div className="flex-1 w-full sm:w-auto">
            <input
              placeholder="Filter results"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-[#07102a] border border-slate-700 p-2 sm:p-3 rounded-md text-sm sm:text-base placeholder:text-slate-400"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-2 sm:mt-0">
            <button onClick={aiAction} className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-md text-white text-sm sm:text-base shadow-md">
              Run AI Prompt
            </button>
            <button onClick={exportCSV} className="px-4 sm:px-6 py-2 sm:py-3 bg-transparent border border-slate-700 rounded-md text-sm sm:text-base">
              Export
            </button>
          </div>
        </div>

        {/* Table - make this container scrollable with hidden scrollbar, and allow tfoot sticky */}
        <div className="table-container no-scrollbar overflow-auto max-h-[60vh] rounded-lg shadow-lg bg-[#081025] border border-slate-800">
          <table className="min-w-full table-auto text-sm sm:text-base">
            <thead>
              <tr className="text-left text-slate-300 bg-[#071425]">
                <th className="px-4 sm:px-6 py-2 sm:py-4">Referring Site</th>
                <th className="px-4 sm:px-6 py-2 sm:py-4">Orders</th>
                <th className="px-4 sm:px-6 py-2 sm:py-4">Gross Sales</th>
                <th className="px-4 sm:px-6 py-2 sm:py-4">Average Order</th>
                <th className="px-4 sm:px-6 py-2 sm:py-4">Net Sales</th>
                <th className="px-4 sm:px-6 py-2 sm:py-4">Net Avg</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((r, i) => {
                const url = makeSiteUrl(r.site);
                return (
                  <tr key={i} className={`${i % 2 === 0 ? "bg-[#071224]" : "bg-[#06121a]"} border-b border-slate-800`}>
                    <td className="px-4 sm:px-6 py-2 sm:py-4 font-medium break-words">
                      {url ? (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-300 hover:underline break-words"
                          title={r.site}
                        >
                          {r.site}
                        </a>
                      ) : (
                        <span className="text-indigo-300 cursor-default break-words">{r.site}</span>
                      )}
                    </td>
                    <td className="px-4 sm:px-6 py-2 sm:py-4">
                      {r.orders}{" "}
                      <span className={`ml-2 text-xs sm:text-sm ${String(r.ordersChange).includes("↑") ? "text-emerald-400" : String(r.ordersChange).includes("↓") ? "text-rose-500" : "text-slate-400"}`}>
                        {r.ordersChange}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-2 sm:py-4">
                      {formatCurrency(r.gross)}{" "}
                      <span className={`ml-2 text-xs sm:text-sm ${String(r.grossChange).includes("↑") ? "text-emerald-400" : String(r.grossChange).includes("↓") ? "text-rose-500" : "text-slate-400"}`}>
                        {r.grossChange}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-2 sm:py-4">
                      {formatCurrency(r.avg)}{" "}
                      <span className={`ml-2 text-xs sm:text-sm ${String(r.avgChange).includes("↑") ? "text-emerald-400" : String(r.avgChange).includes("↓") ? "text-rose-500" : "text-slate-400"}`}>
                        {r.avgChange}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-2 sm:py-4">{formatCurrency(r.netSales)}</td>
                    <td className="px-4 sm:px-6 py-2 sm:py-4">{formatCurrency(r.netAvg)}</td>
                  </tr>
                );
              })}
            </tbody>

            {/* Totals in tfoot so it can be sticky to the bottom of the scroll container */}
            <tfoot>
              <tr className="bg-[#0b1624] font-semibold">
                <td className="px-4 sm:px-6 py-2 sm:py-4">Totals</td>
                <td className="px-4 sm:px-6 py-2 sm:py-4">{totals.tOrders}</td>
                <td className="px-4 sm:px-6 py-2 sm:py-4">{formatCurrency(totals.tGross)}</td>
                <td className="px-4 sm:px-6 py-2 sm:py-4">{formatCurrency(totals.avg)}</td>
                <td className="px-4 sm:px-6 py-2 sm:py-4">{formatCurrency(totals.tNet)}</td>
                <td className="px-4 sm:px-6 py-2 sm:py-4">{formatCurrency(totals.netAvg)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-4 sm:mt-6 text-sm sm:text-base text-slate-400">
          Showing <span className="text-slate-200">{filtered.length}</span> sources for <span className="text-slate-200">{mode}</span>.
        </div>
      </div>
    </div>
  );
}