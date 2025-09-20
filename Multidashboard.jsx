import React, { useMemo, useState } from "react";

const storeData = [
  {
    name: "Affordablekey.com",
    revenue: 66,
    orders: 3,
    items: 4,
    newCustomers: 1,
    avgOrderNet: 22.0,
    avgOrderItems: 1.3,
    changes: {
      revenue: 34.2,
      orders: -25,
      items: 0,
      newCustomers: -75,
      avgOrderNet: 78.9,
      avgOrderItems: 33.3,
    },
  },
  {
    name: "MsKeyDeals LTD",
    revenue: 1336,
    orders: 19,
    items: 97,
    newCustomers: 17,
    avgOrderNet: 70.3,
    avgOrderItems: 5.1,
    changes: {
      revenue: 118,
      orders: 90,
      items: 439,
      newCustomers: 88.9,
      avgOrderNet: 14.6,
      avgOrderItems: 184,
    },
  },
];

export default function Multidashboard() {
  const [search, setSearch] = useState("");
  const [showNet, setShowNet] = useState(true);
  const [selectedDate, setSelectedDate] = useState({
    start: "2025-07-12",
    mid: "2025-08-12",
    end: "2025-09-13",
  });

  const filteredStores = useMemo(
    () =>
      storeData.filter((store) => store.name.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const totals = useMemo(() => {
    const len = filteredStores.length || 1; // avoid divide by zero
    const revenue = filteredStores.reduce((acc, s) => acc + s.revenue, 0);
    const orders = filteredStores.reduce((acc, s) => acc + s.orders, 0);
    const items = filteredStores.reduce((acc, s) => acc + s.items, 0);
    const avgOrderNet = filteredStores.reduce((acc, s) => acc + s.avgOrderNet, 0) / len;
    const newCustomers = filteredStores.reduce((acc, s) => acc + s.newCustomers, 0) / len;
    const avgOrderItems = filteredStores.reduce((acc, s) => acc + s.avgOrderItems, 0) / len;
    return { revenue, orders, items, avgOrderNet, newCustomers, avgOrderItems };
  }, [filteredStores]);

  function exportCSV() {
    const rows = [
      [
        "Store Name",
        "Revenue",
        "Orders",
        "Items",
        "New Customers",
        "Avg Order Net",
        "Avg Order Items",
      ],
      ...filteredStores.map((s) => [s.name, s.revenue, s.orders, s.items, s.newCustomers, s.avgOrderNet, s.avgOrderItems]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `multistore_export_${new Date().toISOString()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-[#05060a] to-[#0b1020] text-slate-100 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Multistore Dashboard</h2>
          <p className="text-sm text-slate-400">Overview • {filteredStores.length} store(s) • {selectedDate.start} → {selectedDate.end}</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search stores or customers..."
              className="w-full md:w-72 rounded-lg px-4 py-2 bg-[#0f1724] border border-slate-800 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <svg className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 21l-4.35-4.35" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="11" cy="11" r="6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <button
            onClick={() => setShowNet(!showNet)}
            className="rounded-lg px-3 py-2 bg-gradient-to-r from-indigo-600 to-pink-500 shadow-md hover:scale-[1.02] transition-transform">
            {showNet ? "Net" : "Gross"}
          </button>

          <div className="flex items-center gap-2 bg-[#071025] rounded-lg px-3 py-2 border border-slate-800">
            <input
              type="date"
              value={selectedDate.start}
              onChange={(e) => setSelectedDate({ ...selectedDate, start: e.target.value })}
              className="bg-transparent text-sm outline-none"
            />
            <span className="text-slate-500">—</span>
            <input
              type="date"
              value={selectedDate.mid}
              onChange={(e) => setSelectedDate({ ...selectedDate, mid: e.target.value })}
              className="bg-transparent text-sm outline-none"
            />
            <input
              type="date"
              value={selectedDate.end}
              onChange={(e) => setSelectedDate({ ...selectedDate, end: e.target.value })}
              className="bg-transparent text-sm outline-none"
            />
          </div>
        </div>
      </div>

      {/* Totals */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-gradient-to-tr from-[#071224] to-[#0b1320] border border-slate-800 shadow-sm">
          <div className="text-sm text-slate-400">Net Revenue</div>
          <div className="text-xl font-semibold">£{totals.revenue.toFixed(0)}</div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-tr from-[#071224] to-[#0b1320] border border-slate-800 shadow-sm">
          <div className="text-sm text-slate-400">Orders</div>
          <div className="text-xl font-semibold">{totals.orders}</div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-tr from-[#071224] to-[#0b1320] border border-slate-800 shadow-sm">
          <div className="text-sm text-slate-400">Items</div>
          <div className="text-xl font-semibold">{totals.items}</div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-tr from-[#071224] to-[#0b1320] border border-slate-800 shadow-sm">
          <div className="text-sm text-slate-400">Average Order Net</div>
          <div className="text-xl font-semibold">£{totals.avgOrderNet.toFixed(1)}</div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-tr from-[#071224] to-[#0b1320] border border-slate-800 shadow-sm">
          <div className="text-sm text-slate-400">New Customers</div>
          <div className="text-xl font-semibold">{Math.round(totals.newCustomers)}</div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-tr from-[#071224] to-[#0b1320] border border-slate-800 shadow-sm">
          <div className="text-sm text-slate-400">Average Items</div>
          <div className="text-xl font-semibold">{totals.avgOrderItems.toFixed(1)}</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mb-4 gap-3">
        <div className="text-sm text-slate-400">Showing {filteredStores.length} store(s)</div>
        <div className="flex items-center gap-2">
          <button
            onClick={exportCSV}
            className="rounded-lg px-4 py-2 bg-[#0f1724] border border-slate-800 hover:bg-[#0b1220] transition">Export</button>
          <button className="rounded-lg px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-400 text-black font-medium">Quick Insights</button>
        </div>
      </div>

      {/* Store Cards */}
      <div className="space-y-4">
        {filteredStores.map((store, i) => {
          const positive = (v) => v >= 0;
          const fmtChange = (v) => (v >= 0 ? `+${v}` : `${v}`);

          return (
            <div key={i} className="p-4 rounded-2xl bg-gradient-to-r from-[#071124] via-[#071428] to-[#081020] border border-slate-800 shadow hover:scale-[1.01] transition">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{store.name}</h3>
                  <p className="text-sm text-slate-400 mt-1">{store.orders} orders • {store.items} items • {store.newCustomers} new</p>
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                  <div className="text-right">
                    <div className="text-sm text-slate-400">Revenue</div>
                    <div className="text-lg font-semibold">£{store.revenue}</div>
                    <div className={`text-sm ${positive(store.changes.revenue) ? "text-green-400" : "text-rose-400"}`}>{fmtChange(store.changes.revenue)}%</div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm text-slate-400">Orders</div>
                    <div className="text-lg font-semibold">{store.orders}</div>
                    <div className={`text-sm ${positive(store.changes.orders) ? "text-green-400" : "text-rose-400"}`}>{fmtChange(store.changes.orders)}%</div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm text-slate-400">Items</div>
                    <div className="text-lg font-semibold">{store.items}</div>
                    <div className={`text-sm ${positive(store.changes.items) ? "text-green-400" : "text-rose-400"}`}>{fmtChange(store.changes.items)}%</div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm text-slate-400">Avg Order Net</div>
                    <div className="text-lg font-semibold">£{store.avgOrderNet}</div>
                    <div className={`text-sm ${positive(store.changes.avgOrderNet) ? "text-green-400" : "text-rose-400"}`}>{fmtChange(store.changes.avgOrderNet)}%</div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm text-slate-400">Avg Items</div>
                    <div className="text-lg font-semibold">{store.avgOrderItems}</div>
                    <div className={`text-sm ${positive(store.changes.avgOrderItems) ? "text-green-400" : "text-rose-400"}`}>{fmtChange(store.changes.avgOrderItems)}%</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1 rounded-md bg-[#0b1a2b] border border-slate-800 hover:bg-[#07202f]">View</button>
                    <button className="px-3 py-1 rounded-md bg-[#112827] border border-slate-800 hover:bg-[#0b2b23]">Manage</button>
                  </div>
                </div>
              </div>

              {/* small footer with sparkline-like placeholder */}
              <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
                <div>Period: {selectedDate.start} → {selectedDate.end}</div>
                <div className="flex items-center gap-2">
                  <div className="text-xs">Change:</div>
                  <div className={`px-2 py-1 rounded-md text-xs ${positive(store.changes.revenue) ? "bg-green-900/20 text-green-300" : "bg-rose-900/20 text-rose-300"}`}>{fmtChange(store.changes.revenue)}%</div>
                </div>
              </div>
            </div>
          );
        })}

        {filteredStores.length === 0 && (
          <div className="p-6 rounded-xl bg-[#061226] border border-slate-800 text-center text-slate-400">No stores match your search.</div>
        )}
      </div>
    </div>
  );
}