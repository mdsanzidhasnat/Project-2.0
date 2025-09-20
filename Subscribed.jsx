import React, { useState, useEffect } from "react";

export default function Subscribed() {
  const MOBILE_BP = 720;

  const [rows, setRows] = useState([
    { id: 1, name: "Quickly Sales Update", ti: "Whole Store", frequency: "Weekly — Monday at 10:00 AM", status: "idle", subscribed: true },
    { id: 2, name: "Top Products — Weekly", ti: "Marketing Team", frequency: "Weekly — Friday at 09:00 AM", status: "paused", subscribed: true },
    { id: 3, name: "Daily Revenue Snapshot", ti: "Finance", frequency: "Daily — 07:00 AM", status: "active", subscribed: true },
    { id: 4, name: "New Signups — Digest", ti: "Growth", frequency: "Weekly — Wednesday at 11:00 AM", status: "idle", subscribed: false },
    { id: 5, name: "Abandoned Carts Alert", ti: "Retention", frequency: "Hourly — every hour", status: "active", subscribed: true },
    { id: 6, name: "Monthly Executive Summary", ti: "Execs", frequency: "Monthly — 1st at 09:00 AM", status: "scheduled", subscribed: false },
  ]);

  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < MOBILE_BP : false);

  useEffect(() => {
    function onResize() {
      setIsMobile(window.innerWidth < MOBILE_BP);
    }
    window.addEventListener("resize", onResize);
    onResize();
    return () => window.removeEventListener("resize", onResize);
  }, []);

  function handleToggleSubscribed(rowId) {
    setRows((prev) => {
      const updated = prev.map((r) => (r.id === rowId ? { ...r, subscribed: !r.subscribed } : r));
      const toggled = updated.find((r) => r.id === rowId);
      // quick feedback (keeps behavior similar to original alerts)
      window.alert(`${toggled.subscribed ? "Subscribed" : "Unsubscribed"} ✅`);
      return updated;
    });
  }

  function handleActiveClick(e, rowId) {
    e.preventDefault();
    window.alert(`Open digest ${rowId} — Active`);
  }

  // icons
  const PlusIcon = ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  // theme colors (darker)
  const colors = {
    bgTop: "#00070a",
    bgMid: "#001022",
    panel: "#061426",
    accent: "#2db7ff",
    white: "#e6f0fb",
    muted: "#8ea7c7",
    subtle: "rgba(255,255,255,0.03)",
  };

  // layout tweaks to make card full-width and responsive
  const containerStyle = {
    fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    color: colors.white,
    padding: isMobile ? 12 : 16,
    minHeight: "100vh",
    background: `linear-gradient(180deg, ${colors.bgTop} 0%, ${colors.bgMid} 55%, #000814 100%)`,
    display: "block",
    boxSizing: "border-box",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "100%",
    borderRadius: isMobile ? 10 : 14,
    padding: isMobile ? 12 : 18,
    background: `linear-gradient(180deg, rgba(8,18,30,0.95), rgba(6,16,26,0.95))`,
    border: "1px solid rgba(255,255,255,0.02)",
    boxShadow: "0 20px 70px rgba(2,8,20,0.6)",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    margin: isMobile ? "0" : "18px auto",
    maxHeight: "calc(100vh - 32px)",
    overflowY: "auto",
  };

  const headerTop = {
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    justifyContent: "space-between",
    alignItems: isMobile ? "flex-start" : "center",
    gap: 12,
    position: "sticky",
    top: 0,
    zIndex: 6,
    background: "linear-gradient(180deg, rgba(8,18,30,0.98), rgba(6,16,26,0.98))",
    paddingTop: 6,
    paddingBottom: 10,
    marginBottom: 8,
    borderBottom: `1px solid ${colors.subtle}`,
  };

  const titleText = {
    fontSize: isMobile ? 20 : 28,
    fontWeight: 700,
    letterSpacing: 0.2,
    color: colors.white,
  };

  const controlsRow = {
    display: "flex",
    gap: 10,
    alignItems: "center",
    marginTop: isMobile ? 10 : 0,
  };

  const pillButton = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: isMobile ? "6px 10px" : "8px 12px",
    borderRadius: 999,
    background: "transparent",
    border: `1px solid ${colors.subtle}`,
    color: colors.white,
    fontSize: isMobile ? 13 : 15,
    cursor: "pointer",
    transition: "transform .12s ease, box-shadow .12s ease",
  };

  const pillHover = { transform: "translateY(-2px)", boxShadow: "0 6px 18px rgba(0,0,0,0.45)" };

  const newButton = {
    ...pillButton,
    padding: isMobile ? "8px 12px" : "10px 14px",
    background: "linear-gradient(90deg,#052a42,#044b6e)",
    color: colors.accent,
    border: "1px solid rgba(45,183,255,0.12)",
    fontWeight: 700,
  };

  const tableWrap = {
    borderRadius: 12,
    overflow: "hidden",
    background: "linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.005))",
    marginTop: 6,
    boxSizing: "border-box",
  };

  // table scroll container — gives a viewport for thead sticky to work
  const tableScroll = {
    overflowX: "auto",
    WebkitOverflowScrolling: "touch",
    maxHeight: isMobile ? "none" : "calc(100vh - 260px)",
    overflowY: isMobile ? "visible" : "auto",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: 680,
    whiteSpace: "nowrap",
    boxSizing: "border-box",
  };

  const thStyle = {
    textAlign: "left",
    padding: isMobile ? "10px 12px" : "14px 18px",
    fontSize: isMobile ? 13 : 15,
    color: colors.muted,
    borderBottom: `1px solid ${colors.subtle}`,
    fontWeight: 600,
    letterSpacing: 0.4,
    background: "rgba(255,255,255,0.01)",
    position: "sticky",
    top: 0,
    zIndex: 3,
  };

  const tdStyle = {
    padding: isMobile ? "10px 12px" : "12px 16px",
    fontSize: isMobile ? 14 : 16,
    color: colors.white,
    borderBottom: `1px solid ${colors.subtle}`,
    verticalAlign: "middle",
  };

  const rowName = { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" };
  const nameMain = { fontWeight: 700, fontSize: isMobile ? 15 : 16, display: "inline-flex", alignItems: "center", gap: 10 };
  const nameMeta = { fontSize: isMobile ? 12 : 13, color: colors.muted };

  const actionCell = { display: "flex", gap: 10, alignItems: "center", justifyContent: "flex-end" };

  const sendNowButton = {
    padding: isMobile ? "10px 12px" : "8px 14px",
    borderRadius: 10,
    border: "none",
    background: "linear-gradient(90deg,#003b66,#005f94)",
    color: colors.white,
    cursor: "pointer",
    fontWeight: 700,
    fontSize: isMobile ? 14 : 15,
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    minWidth: isMobile ? 100 : 110,
    justifyContent: "center",
    transition: "transform .12s ease",
  };

  const smallMuted = { fontSize: isMobile ? 12 : 13, color: colors.muted };

  const dotMenuButton = {
    padding: isMobile ? 8 : 10,
    borderRadius: 10,
    cursor: "pointer",
    border: "1px solid rgba(255,255,255,0.02)",
    background: "transparent",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  };

  // render mobile card
  function renderMobileRow(row) {
    return (
      <div
        key={row.id}
        style={{
          padding: 14,
          borderBottom: `1px solid ${colors.subtle}`,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          background: "transparent",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={nameMain}>
              <span style={{ fontSize: isMobile ? 16 : 18 }}>{row.name}</span>

              <a
                href="#"
                onClick={(e) => handleActiveClick(e, row.id)}
                style={{
                  fontSize: 12,
                  padding: "6px 10px",
                  borderRadius: 10,
                  textDecoration: "none",
                  border: `1px solid rgba(255,255,255,0.04)`,
                  background: "rgba(255,255,255,0.02)",
                  color: colors.accent,
                  fontWeight: 700,
                  marginLeft: 8,
                }}
              >
                Active
              </a>
            </div>
            <div style={nameMeta}>{row.ti}</div>
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button
              style={{
                ...sendNowButton,
                minWidth: 84,
                background: row.subscribed ? sendNowButton.background : "transparent",
                border: row.subscribed ? "none" : `1px solid ${colors.subtle}`,
                color: row.subscribed ? colors.white : colors.muted,
                paddingLeft: 12,
                paddingRight: 12,
              }}
              onClick={() => handleToggleSubscribed(row.id)}
              aria-label={`Toggle subscribed for ${row.name}`}
              onMouseDown={(e) => (e.currentTarget.style.transform = "translateY(1px)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "")}
            >
              {row.subscribed ? "Subscribed" : "Subscribe"}
            </button>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontWeight: 600 }}>{row.frequency}</div>
            <div style={{ ...smallMuted, marginTop: 6 }}>{row.status}</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={smallMuted}>{row.ti}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerTop}>
          <div>
            <div style={titleText}>Digests</div>
            <div style={{ marginTop: 6, color: colors.muted, fontSize: isMobile ? 13 : 14 }}>Manage scheduled digests and subscriptions for your teams.</div>
          </div>

          <div style={controlsRow}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button
                style={pillButton}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, pillHover)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: "", boxShadow: "" })}
                onClick={() => window.alert("Subscribed digests clicked")}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M15 17H9l-1-4V9a4 4 0 118 0v4l-1 4z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 21a2 2 0 002-2H10a2 2 0 002 2z" fill="currentColor" opacity="0.06" />
                </svg>
                Subscribed
              </button>

              <button style={pillButton} onClick={() => window.alert("Digest clicked")}>Digest</button>
            </div>

            <div>
              <button
                style={newButton}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, pillHover)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: "", boxShadow: "" })}
                onClick={() => window.alert("Create new digest")}
              >
                <PlusIcon />
                New Digest
              </button>
            </div>
          </div>
        </div>

        <div style={tableWrap}>
          {!isMobile ? (
            <div style={tableScroll}>
              <table style={tableStyle} aria-label="Digests table">
                <thead>
                  <tr>
                    <th style={{ ...thStyle, width: "44%" }}>Name</th>
                    <th style={{ ...thStyle, width: "22%" }}>TO</th>
                    <th style={{ ...thStyle, width: "24%" }}>Frequency</th>
                    <th style={{ ...thStyle, width: "10%", textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={{ ...tdStyle, textAlign: "center", padding: 40 }}>
                        <div style={{ color: colors.muted }}>No digests yet — create your first digest with the "New Digest" button.</div>
                      </td>
                    </tr>
                  ) : (
                    rows.map((row) => (
                      <tr key={row.id}>
                        <td style={tdStyle}>
                          <div style={rowName}>
                            <div style={nameMain}>
                              <span>{row.name}</span>

                              <a
                                href="#"
                                onClick={(e) => handleActiveClick(e, row.id)}
                                style={{
                                  fontSize: 12,
                                  padding: "6px 10px",
                                  borderRadius: 10,
                                  textDecoration: "none",
                                  border: `1px solid rgba(255,255,255,0.04)`,
                                  background: "rgba(255,255,255,0.02)",
                                  color: colors.accent,
                                  fontWeight: 700,
                                  marginLeft: 8,
                                }}
                              >
                                Active
                              </a>
                            </div>

                            <div style={nameMeta}>{row.ti}</div>
                          </div>
                        </td>

                        <td style={tdStyle}>
                          <div style={{ ...smallMuted }}>{row.ti}</div>
                        </td>

                        <td style={tdStyle}>
                          <div style={{ display: "flex", flexDirection: "column" }}>
                            <div style={{ fontWeight: 600 }}>{row.frequency}</div>
                            <div style={{ ...smallMuted, marginTop: 6 }}>{row.status}</div>
                          </div>
                        </td>

                        <td style={{ ...tdStyle, ...actionCell }}>
                          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                            <button
                              style={{
                                ...sendNowButton,
                                background: row.subscribed ? sendNowButton.background : "transparent",
                                border: row.subscribed ? "none" : `1px solid ${colors.subtle}`,
                                color: row.subscribed ? colors.white : colors.muted,
                                minWidth: 110,
                              }}
                              onClick={() => handleToggleSubscribed(row.id)}
                              aria-label={`Toggle subscribed for ${row.name}`}
                            >
                              {row.subscribed ? "Subscribed" : "Subscribe"}
                            </button>

                            {/* 3-dot menu removed as requested — nothing else here */}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div>
              {rows.length === 0 ? (
                <div style={{ textAlign: "center", padding: 24, color: colors.muted }}>No digests yet — create your first digest with the "New Digest" button.</div>
              ) : (
                rows.map(renderMobileRow)
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}