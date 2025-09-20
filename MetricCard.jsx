import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart } from "lucide-react";

const MetricCard = ({ title, value, change, changeType, iconType = "dollar", delay = 0 }) => {
  const isPositive = changeType === "positive";

  const Icon = (() => {
    switch (iconType) {
      case "users":
        return Users;
      case "cart":
        return ShoppingCart;
      case "dollar":
      default:
        return DollarSign;
    }
  })();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow cursor-pointer w-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4 gap-2 sm:gap-0">
        {/* Icon */}
        <div className="p-2 bg-violet-100 dark:bg-violet-900/30 rounded-lg self-start sm:self-auto">
          <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-violet-600 dark:text-violet-400" />
        </div>
        {/* Change % */}
        <div
          className={`flex items-center space-x-1 text-xs sm:text-sm font-medium ${
            isPositive
              ? "text-green-600 dark:text-green-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {isPositive ? (
            <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4" />
          ) : (
            <TrendingDown className="h-3 w-3 sm:h-4 sm:w-4" />
          )}
          <span>{change}</span>
        </div>
      </div>
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-1">
          {value}
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">{title}</p>
      </div>
    </motion.div>
  );
};

export default MetricCard;