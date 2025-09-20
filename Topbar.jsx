// File: src/components/Topbar.jsx
import React from "react";
import ProfileMenu from "./ProfileMenu.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const Topbar = () => {
  const { theme } = useTheme();

  const styles = {
    container: {
      width: "100%",
      height: 60,
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "center",
      padding: "0 16px",
      background: "transparent", // main page background show korbe
      borderBottom:
        theme === "dark"
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid rgba(0,0,0,0.1)", // light mode subtle border
      position: "relative", // fixed/sticky remove korlam
      zIndex: 10, // sidebar er niche thakbe
    },
  };

  return (
    <div style={styles.container}>
      <ProfileMenu />
    </div>
  );
};

export default Topbar; 