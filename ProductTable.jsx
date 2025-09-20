import React from "react";

export default function ProductTable() {
  const products = [
    { name: "Ergonomic Rubber Pants", pct: "30.5%", revenue: "$2,549.16" },
    { name: "Putler Starter-Monthly", pct: "15.03%", revenue: "$1,255.98" },
    { name: "Generic Granite Salad", pct: "13.02%", revenue: "$1,088.44" },
    { name: "Ergonomic Metal Shoes", pct: "10.5%", revenue: "$877.50" },
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 sm:p-6">
      <h4 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mb-4">
        Top products
      </h4>

      {/* Responsive wrapper */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-sm sm:text-base">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
              <th className="text-left p-2 sm:p-3">Product</th>
              <th className="text-left p-2 sm:p-3">% of sales</th>
              <th className="text-left p-2 sm:p-3">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr
                key={i}
                className="border-b border-slate-200 dark:border-slate-700 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
              >
                <td className="p-2 sm:p-3 text-slate-900 dark:text-slate-100">
                  {p.name}
                </td>
                <td className="p-2 sm:p-3 text-slate-600 dark:text-slate-400">
                  {p.pct}
                </td>
                <td className="p-2 sm:p-3 font-medium text-slate-900 dark:text-white">
                  {p.revenue}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}