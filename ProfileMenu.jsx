// File: src/components/ProfileMenu.jsx
import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";
import { Sun, Moon, User } from "lucide-react";

/**
 * ProfileMenu
 * - Renders dropdown into document.body via a portal so it's never clipped by sticky headers
 * - Positions itself with fixed coordinates based on the button's bounding rect (handles scroll/resize)
 * - Accessible: ARIA attributes, Escape closes, keyboard-focusable items
 * - Modern styles + smooth show/hide animation
 */
export const ProfileMenu = () => {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0, alignRight: false });

  const MENU_MIN_WIDTH = 200;
  const MENU_GAP = 8; // gap between button bottom and menu

  // compute menu position when opening or on resize/scroll
  const updateMenuPosition = () => {
    const btn = buttonRef.current;
    const menu = menuRef.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const viewportW = window.innerWidth;
    const estimatedMenuWidth = menu ? menu.offsetWidth : MENU_MIN_WIDTH;

    // Prefer aligning the right edge of menu with button's right edge if it'll overflow
    const wouldOverflowRight = rect.left + estimatedMenuWidth > viewportW - 12;
    const alignRight = wouldOverflowRight;

    const left = alignRight ? Math.max(12, rect.right - estimatedMenuWidth) : Math.max(12, rect.left);
    const top = rect.bottom + MENU_GAP + window.scrollY;

    setMenuPos({ top, left, alignRight });
  };

  // update position when menu opens
  useLayoutEffect(() => {
    if (open) {
      updateMenuPosition();
      // small timeout to allow menu DOM to mount then re-check for perfect alignment
      requestAnimationFrame(() => {
        updateMenuPosition();
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // close on Escape and recompute on resize/scroll
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onScrollResize = () => {
      if (open) updateMenuPosition();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onScrollResize);
    window.addEventListener("scroll", onScrollResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onScrollResize);
      window.removeEventListener("scroll", onScrollResize);
    };
  }, [open]);

  // click outside handler (works with portal)
  useEffect(() => {
    const handleOutside = (e) => {
      if (
        open &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(e.target) &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [open]);

  // accessible focus management: focus first menu item when menu opens
  useEffect(() => {
    if (open && menuRef.current) {
      const first = menuRef.current.querySelector('[role="menuitem"]');
      if (first) first.focus();
    }
  }, [open]);

  // styling helpers based on theme
  const isLight = theme === "light";
  const menuStyleBase = {
    position: "absolute",
    top: menuPos.top,
    left: menuPos.left,
    minWidth: MENU_MIN_WIDTH,
    borderRadius: 12,
    boxShadow: "0 10px 30px rgba(2,6,23,0.35)",
    zIndex: 9999,
    display: open ? "block" : "none",
    transformOrigin: "top right",
    transition: "transform 160ms cubic-bezier(.2,.9,.2,1), opacity 160ms",
    opacity: open ? 1 : 0,
    transform: open ? "translateY(0) scale(1)" : "translateY(-6px) scale(.98)",
    overflow: "hidden",
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
  };

  const menuThemeStyles = isLight
    ? {
        background: "#ffffff",
        color: "#0f172a",
        border: "1px solid rgba(15, 23, 42, 0.06)",
      }
    : {
        background: "linear-gradient(180deg, rgba(6,10,22,0.92), rgba(6,10,22,0.86))",
        color: "#e6eef8",
        border: "1px solid rgba(255,255,255,0.04)",
      };

  const buttonStyle = {
    width: 42,
    height: 42,
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    border: "1px solid rgba(255,255,255,0.06)",
    background: isLight ? "linear-gradient(180deg,#f8fafc,#ffffff)" : "rgba(255,255,255,0.02)",
    transition: "transform 150ms ease, box-shadow 150ms ease",
    boxShadow: open ? "0 6px 18px rgba(2,6,23,0.12)" : "none",
    color: isLight ? "#0f172a" : "#dbeafe",
  };

  const itemBase = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 14px",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: 14,
    border: "none",
    background: "transparent",
    width: "100%",
    textAlign: "left",
    cursor: "pointer",
    outline: "none",
  };

  const itemHover = {
    background: isLight ? "rgba(15,23,42,0.04)" : "rgba(255,255,255,0.02)",
  };

  // menu DOM to portal
  const menuNode = (
    <div
      ref={menuRef}
      role="menu"
      aria-hidden={!open}
      style={{ ...menuStyleBase, ...menuThemeStyles }}
    >
      <nav style={{ display: "flex", flexDirection: "column" }}>
        <Link
          to="/profile"
          role="menuitem"
          tabIndex={0}
          onClick={() => setOpen(false)}
          style={{ ...itemBase, color: menuThemeStyles.color }}
          onKeyDown={(e) => e.key === "Enter" && setOpen(false)}
          onMouseOver={(e) => (e.currentTarget.style.background = itemHover.background)}
          onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <User size={16} />
          <span>My Profile</span>
        </Link>

        <Link
          to="/help"
          role="menuitem"
          tabIndex={0}
          onClick={() => setOpen(false)}
          style={{ ...itemBase, color: menuThemeStyles.color }}
          onKeyDown={(e) => e.key === "Enter" && setOpen(false)}
          onMouseOver={(e) => (e.currentTarget.style.background = itemHover.background)}
          onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <span>Help & Docs</span>
        </Link>

        <Link
          to="/settings"
          role="menuitem"
          tabIndex={0}
          onClick={() => setOpen(false)}
          style={{ ...itemBase, color: menuThemeStyles.color }}
          onKeyDown={(e) => e.key === "Enter" && setOpen(false)}
          onMouseOver={(e) => (e.currentTarget.style.background = itemHover.background)}
          onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <span>Settings</span>
        </Link>

        <div
          role="menuitem"
          tabIndex={0}
          onClick={() => {
            toggleTheme();
            setOpen(false);
          }}
          onKeyDown={(e) => e.key === "Enter" && (toggleTheme(), setOpen(false))}
          style={{
            ...itemBase,
            ...{ borderTop: `1px solid ${isLight ? "rgba(15,23,42,0.04)" : "rgba(255,255,255,0.03)"}` },
            color: menuThemeStyles.color,
            justifyContent: "flex-start",
            gap: 12,
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = itemHover.background)}
          onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
        >
          {isLight ? <Moon size={16} /> : <Sun size={16} />}
          <span>{isLight ? "Light Mode" : "Dark Mode"}</span>
        </div>

        <Link
          to="/logout"
          role="menuitem"
          tabIndex={0}
          onClick={() => setOpen(false)}
          style={{ ...itemBase, color: menuThemeStyles.color, borderTop: `1px solid transparent` }}
          onKeyDown={(e) => e.key === "Enter" && setOpen(false)}
          onMouseOver={(e) => (e.currentTarget.style.background = itemHover.background)}
          onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <span>Log Out</span>
        </Link>
      </nav>
    </div>
  );

  return (
    <>
      <div style={{ position: "relative", display: "inline-block" }}>
        <button
          ref={buttonRef}
          aria-haspopup="true"
          aria-expanded={open}
          aria-controls="profile-menu"
          title="Profile"
          onClick={() => setOpen((v) => !v)}
          style={buttonStyle}
        >
          <User size={18} />
        </button>
      </div>

      {createPortal(menuNode, document.body)}
    </>
  );
};

export default ProfileMenu;