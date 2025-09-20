import React from "react";

const salesData = [
  { amount: "$19.00", name: "Kirk Gregory", product: "a product", time: "a day ago" },
  { amount: "$9.99", name: "Sergio Holt", product: "Icegram", time: "a day ago" },
  { amount: "$19.00", name: "Ella Watkins", product: "Putler Starter-Monthly", time: "a day ago" },
  { amount: "$9.99", name: "Niklas Meyer", product: "a product", time: "a day ago" },
  { amount: "$19.00", name: "Andrea Juliao", product: "Putler Starter-Monthly", time: "2 days ago" },
];

export default function SalesCart() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 sm:p-6 w-full">
      <h4 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mb-4">
        Activity
      </h4>
      <ul className="space-y-3">
        {salesData.map((s, i) => (
          <li
            key={i}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-slate-50 dark:bg-slate-700/30 rounded-lg p-3 sm:p-4 text-sm sm:text-base"
          >
            <div className="flex items-start gap-2 flex-wrap">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
              <div className="text-slate-700 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-white">{s.amount}</strong>{" "}
                paid by <strong className="text-slate-900 dark:text-white">{s.name}</strong>{" "}
                for {s.product}
              </div>
            </div>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 sm:mt-0">
              {s.time}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}