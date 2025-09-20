// File: App.jsx
import React, { useState, useEffect } from "react";
import "@radix-ui/themes/styles.css";
import { Theme } from "@radix-ui/themes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Layout & Dashboard
import A2KeySidebarLayout from "./src/components/Sidebar.jsx";
import ProfileMenu from "./src/components/ProfileMenu.jsx";
import Topbar from "./src/components/Topbar.jsx";
import Dashboard from "./src/pages/Dashboard.jsx";

// Analyze pages
import OrdersAnalyze from "./src/pages/analyze/OrdersAnalyze.jsx";
import Revenue from "./src/pages/analyze/Revenue.jsx";
import Refunds from "./src/pages/analyze/Refunds.jsx";
import Sources from "./src/pages/analyze/Sources.jsx";
import OrderDevices from "./src/pages/analyze/OrderDevices.jsx";
import Forecast from "./src/pages/analyze/Forecast.jsx";
import CartSettings from "./src/pages/analyze/CartSettings.jsx";
import CustomersAnalyze from "./src/pages/analyze/Customers.jsx";
import CustomerSources from "./src/pages/analyze/CustomerSources.jsx";
import CustomersGroup from "./src/pages/analyze/CustomersGroup.jsx";
import CustomerRetention from "./src/pages/analyze/CustomerRetention.jsx";
import Reports from "./src/pages/analyze/Reports.jsx";
import Cohorts from "./src/pages/analyze/Cohorts.jsx";
import ReturningCustomers from "./src/pages/analyze/ReturningCustomers.jsx";
import CustomerCohorts from "./src/pages/analyze/CustomerCohorts.jsx";
import OrderPerCustomers from "./src/pages/analyze/OrderPerCustomers.jsx";
import AverageOrderValue from "./src/pages/analyze/AverageOrderValue.jsx";
import LifetimeValue from "./src/pages/analyze/LifetimeValue.jsx";
import OrdersOverTime from "./src/pages/analyze/OrdersOverTime.jsx";
import SalesOverTime from "./src/pages/analyze/SalesOverTime.jsx";
import List from "./src/pages/analyze/List.jsx";
import SubscribedEmpty from "./src/pages/analyze/SubscribedEmpty.jsx";
import ProductCosts from "./src/pages/analyze/ProductCosts.jsx";
import Variation from "./src/pages/analyze/Variation.jsx";
import Shipping from "./src/pages/analyze/Shipping.jsx";
import Transaction from "./src/pages/analyze/Transaction.jsx";
import Extra from "./src/pages/analyze/Extra.jsx";
import Saved from "./src/pages/analyze/Saved.jsx";
import Recent from "./src/pages/analyze/Recent.jsx";

// Other main pages
import Orders from "./src/pages/Order.jsx";
import Customers from "./src/pages/Customers.jsx";
import Coupons from "./src/pages/Coupons.jsx";
import Products from "./src/pages/Products.jsx";
import Carts from "./src/pages/Carts.jsx";
import NotFound from "./src/pages/NotFound.jsx";

// Theme Context
import { ThemeProvider, useTheme } from "./src/context/ThemeContext.jsx";

// ---------------- AppContent (uses ThemeContext) ----------------
function AppContent() {
  const { theme } = useTheme();

  // ✅ Responsive Hook
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Remove background from appStyles
  const appStyles = {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    // background: undefined, // <-- commented out
    // color: undefined,      // <-- commented out
  };

  return (
    <Theme
      appearance={theme === "dark" ? "dark" : "light"}
      radius="large"
      scaling="100%"
    >
      {/* Main App Wrapper */}
      <div style={appStyles}>
        <Router>
          {/* Topbar + Profile Menu */}
          <Topbar />
          <ProfileMenu />

          {/* Sidebar + Main Content */}
          <A2KeySidebarLayout isMobile={isMobile} theme={theme}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/coupons" element={<Coupons />} />
              <Route path="/products" element={<Products />} />
              <Route path="/carts" element={<Carts />} />

              {/* Analyze Pages */}
              <Route path="/analyze/orders" element={<OrdersAnalyze />} />
              <Route path="/analyze/revenue" element={<Revenue />} />
              <Route path="/analyze/refunds" element={<Refunds />} />
              <Route path="/analyze/sources" element={<Sources />} />
              <Route path="/analyze/orderdevices" element={<OrderDevices />} />
              <Route path="/analyze/forecast" element={<Forecast />} />
              <Route path="/analyze/cartsettings" element={<CartSettings />} />
              <Route path="/analyze/customers" element={<CustomersAnalyze />} />
              <Route path="/analyze/customersources" element={<CustomerSources />} />
              <Route path="/analyze/customersgroup" element={<CustomersGroup />} />
              <Route path="/analyze/customerretention" element={<CustomerRetention />} />
              <Route path="/analyze/reports" element={<Reports />} />
              <Route path="/analyze/cohorts" element={<Cohorts />} />
              <Route path="/analyze/returningcustomers" element={<ReturningCustomers />} />
              <Route path="/analyze/customerscohorts" element={<CustomerCohorts />} />
              <Route path="/analyze/orderpercustomers" element={<OrderPerCustomers />} />
              <Route path="/analyze/averageordervalue" element={<AverageOrderValue />} />
              <Route path="/analyze/lifetimevalue" element={<LifetimeValue />} />
              <Route path="/analyze/ordersovertime" element={<OrdersOverTime />} />
              <Route path="/analyze/salesovertime" element={<SalesOverTime />} />
              <Route path="/analyze/list" element={<List />} />
              <Route path="/analyze/subscribed" element={<SubscribedEmpty />} />
              <Route path="/analyze/productcosts" element={<ProductCosts />} />
              <Route path="/analyze/variation" element={<Variation />} />
              <Route path="/analyze/shipping" element={<Shipping />} />
              <Route path="/analyze/transaction" element={<Transaction />} />
              <Route path="/analyze/extra" element={<Extra />} />
              <Route path="/analyze/saved" element={<Saved />} />
              <Route path="/analyze/recent" element={<Recent />} />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </A2KeySidebarLayout>

          {/* Toast Notifications */}
          <ToastContainer
            position="top-right"
            autoClose={3000}
            newestOnTop
            closeOnClick
            pauseOnHover
            theme={theme === "dark" ? "dark" : "light"}
          />
        </Router>
      </div>
    </Theme>
  );
}

// ---------------- Wrap with ThemeProvider ----------------
export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}