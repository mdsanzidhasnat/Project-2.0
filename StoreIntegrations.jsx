import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Store } from 'lucide-react';

const StoreIntegrations = () => {
  const stores = [
    { name: 'Shopify', status: 'connected', sales: '$45,230', orders: 234 },
    { name: 'WooCommerce', status: 'connected', sales: '$32,150', orders: 187 },
    { name: 'Etsy', status: 'connected', sales: '$18,940', orders: 156 },
    { name: 'eBay', status: 'warning', sales: '$12,680', orders: 89 }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-sm border border-slate-200 dark:border-slate-700 w-full"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white font-inter mb-1 sm:mb-2">
            Store Integrations
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm font-roboto">
            Multi-platform performance overview
          </p>
        </div>
        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg self-start sm:self-auto">
          <Store className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
        </div>
      </div>

      {/* Store cards */}
      <div className="space-y-3 sm:space-y-4">
        {stores.map((store, index) => (
          <motion.div
            key={store.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 p-3 sm:p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            {/* Left: Store info */}
            <div className="flex items-center space-x-3">
              <div
                className={`p-2 rounded-lg ${
                  store.status === 'connected'
                    ? 'bg-green-100 dark:bg-green-900/30'
                    : 'bg-yellow-100 dark:bg-yellow-900/30'
                }`}
              >
                {store.status === 'connected' ? (
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-600 dark:text-yellow-400" />
                )}
              </div>
              <div>
                <h4 className="font-medium text-slate-900 dark:text-white font-roboto text-sm sm:text-base">
                  {store.name}
                </h4>
                <p
                  className={`text-xs sm:text-sm ${
                    store.status === 'connected'
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-yellow-600 dark:text-yellow-400'
                  } font-roboto`}
                >
                  {store.status === 'connected' ? 'Connected' : 'Needs attention'}
                </p>
              </div>
            </div>

            {/* Right: Sales & orders */}
            <div className="text-left sm:text-right">
              <p className="font-semibold text-slate-900 dark:text-white font-inter text-sm sm:text-base">
                {store.sales}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-roboto">
                {store.orders} orders
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default StoreIntegrations;