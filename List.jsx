import React, { useState, useRef, useEffect } from "react";

// List.jsx — Professional dark theme, mobile-first responsive single-file React component
// Fully inline styles (no external CSS). Copy this file to your React project as List.jsx

export default function List() {
  const MOBILE_BP = 720;

  const [rows, setRows] = useState([
    {
      id: 1,
      name: "Quickly Sales Update",
      ti: "Whole Store",
      frequency: "Weekly — Monday at 10:00 AM",
      status: "idle",
    },
    {
      id: 2,
      name: "Top Products — Weekly",
      ti: "Marketing Team",
      frequency: "Weekly — Friday at 09:00 AM",
      status: "paused",
    },
    {
      id: 3,
      name: "New Users Digest",
      ti: "Growth Team",
      frequency: "Daily — 07:00 AM",
      status: "idle",
    },
    {
      id: 4,
      name: "Churn Alert Summary",
      ti: "Customer Success",
      frequency: "Weekly — Wednesday at 03:00 PM",
      status: "idle",
    },
    {
      id: 5,
      name: "Revenue Snapshot",
      ti: "Finance",
      frequency: "Monthly — 1st at 08:00 AM",
      status: "idle",
    },
    {
      id: 6,
      name: "Campaign Performance",
      ti: "Marketing Team",
      frequency: "Weekly — Monday at 11:30 AM",
      status: "paused",
    },
    {
      id: 7,
      name: "Inventory Low Alerts",
      ti: "Ops",
      frequency: "Hourly",
      status: "idle",
    },
    {
      id: 8,
      name: "Executive Summary",
      ti: "Leadership",
      frequency: "Weekly — Friday at 05:00 PM",
      status: "idle",
    },
  ]);

  const [openMenuId, setOpenMenuId] = useState(null);
  // store both button and panel refs per row for robust outside-click detection
  const menuRefs = useRef({});
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < MOBILE_BP : false);

  useEffect(() => {
    function onResize() {
      setIsMobile(window.innerWidth < MOBILE_BP);
      // close any open menu when breakpoint changes
      setOpenMenuId(null);
    }
    window.addEventListener('resize', onResize);
    onResize();
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    function handleDoc(e) {
      if (!openMenuId) return;
      const refs = menuRefs.current[openMenuId] || {};
      const { button, panel } = refs;
      if ((button && button.contains(e.target)) || (panel && panel.contains(e.target))) return;
      setOpenMenuId(null);
    }

    function handleEsc(e) {
      if (e.key === 'Escape') setOpenMenuId(null);
    }

    document.addEventListener('mousedown', handleDoc);
    document.addEventListener('touchstart', handleDoc);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleDoc);
      document.removeEventListener('touchstart', handleDoc);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [openMenuId]);

  function handleSendNow(rowId) {
    setRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, status: 'sent' } : r)));
    // nicer feedback
    window.alert('Digest sent ✅');
  }

  function handleMenuAction(action, rowId) {
    setOpenMenuId(null);
    if (action === 'edit') {
      window.alert(`Edit action for row ${rowId}`);
      return;
    }
    if (action === 'pause') {
      setRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, status: r.status === 'paused' ? 'idle' : 'paused' } : r)));
      return;
    }
    if (action === 'duplicate') {
      setRows((prev) => {
        const toDup = prev.find((r) => r.id === rowId);
        const newRow = { ...toDup, id: Date.now(), name: toDup.name + ' (copy)' };
        return [newRow, ...prev];
      });
      return;
    }
    if (action === 'delete') {
      if (!window.confirm('Are you sure you want to delete this digest?')) return;
      setRows((prev) => prev.filter((r) => r.id !== rowId));
      return;
    }
  }

  // icons
  const PlusIcon = ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const DotIcon = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="5" cy="12" r="1.6" fill="#9fbce8" />
      <circle cx="12" cy="12" r="1.6" fill="#9fbce8" />
      <circle cx="19" cy="12" r="1.6" fill="#9fbce8" />
    </svg>
  );

  const DuplicateIcon = ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="9" y="9" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.2" />
      <rect x="6" y="6" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    </svg>
  );

  const EditIcon = ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 21l3-1 11-11 1-3-3 1L4 19z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const PauseIcon = ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 5v14M18 5v14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const TrashIcon = ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 6h18M8 6v12m8-12v12M10 6l1-2h2l1 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  function handleActiveClick(e, rowId) {
    e.preventDefault();
    window.alert(`Open digest ${rowId} — Active`);
  }

  // theme colors (darker)
  const colors = {
    bgTop: '#00070a',
    bgMid: '#001022',
    panel: '#061426',
    accent: '#2db7ff',
    white: '#e6f0fb',
    muted: '#8ea7c7',
    subtle: 'rgba(255,255,255,0.03)'
  };

  // global container - make full-bleed (no left/right gap)
  const containerStyle = {
    fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    color: colors.white,
    padding: 0, // removed outer page padding to make full width
    minHeight: '100vh',
    background: `linear-gradient(180deg, ${colors.bgTop} 0%, ${colors.bgMid} 55%, #000814 100%)`,
    display: 'block',
  };

  // card now spans full width of viewport; internal padding keeps content readable
  const cardStyle = {
    width: '100%',
    maxWidth: '100%',
    borderRadius: 0, // full width look
    padding: isMobile ? 12 : 28,
    background: `linear-gradient(180deg, rgba(8,18,30,0.95), rgba(6,16,26,0.9))`,
    borderTop: '1px solid rgba(255,255,255,0.02)',
    borderBottom: '1px solid rgba(255,255,255,0.02)',
    boxShadow: 'none',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    boxSizing: 'border-box',
  };

  const headerTop = {
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    justifyContent: 'space-between',
    alignItems: isMobile ? 'flex-start' : 'center',
    gap: 12,
  };

  const titleText = {
    fontSize: isMobile ? 20 : 28,
    fontWeight: 700,
    letterSpacing: 0.2,
    color: colors.white,
  };

  const controlsRow = {
    display: 'flex',
    gap: 10,
    alignItems: 'center',
    marginTop: isMobile ? 8 : 0,
  };

  const pillButton = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: isMobile ? '6px 10px' : '8px 12px',
    borderRadius: 999,
    background: 'transparent',
    border: `1px solid ${colors.subtle}`,
    color: colors.white,
    fontSize: isMobile ? 13 : 15,
    cursor: 'pointer',
    transition: 'transform .12s ease, box-shadow .12s ease',
  };

  const pillHover = { transform: 'translateY(-2px)', boxShadow: '0 6px 18px rgba(0,0,0,0.45)' };

  const newButton = {
    ...pillButton,
    padding: isMobile ? '8px 12px' : '10px 14px',
    background: 'linear-gradient(90deg,#052a42,#044b6e)',
    color: colors.accent,
    border: '1px solid rgba(45,183,255,0.12)',
    fontWeight: 700,
  };

  const tableWrap = {
    borderRadius: 12,
    overflow: 'hidden',
    background: 'linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.005))',
    marginTop: 14,
    width: '100%',
  };

  // make table horizontally scrollable to avoid wrapping into ugly layout
  const tableScroll = {
    overflowX: 'auto',
    WebkitOverflowScrolling: 'touch',
  };

  // NOTE: minWidth respects mobile breakpoint so table doesn't force horizontal scrolling on small screens
  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: isMobile ? '100%' : 720,
    whiteSpace: 'nowrap',
  };

  const thStyle = {
    textAlign: 'left',
    padding: isMobile ? '10px 12px' : '14px 18px',
    fontSize: isMobile ? 13 : 15,
    color: colors.muted,
    borderBottom: `1px solid ${colors.subtle}`,
    fontWeight: 600,
    letterSpacing: 0.4,
    background: 'rgba(255,255,255,0.01)',
    position: 'sticky',
    top: 0,
    zIndex: 2,
  };

  const tdStyle = {
    padding: isMobile ? '10px 12px' : '12px 16px',
    fontSize: isMobile ? 14 : 16,
    color: colors.white,
    borderBottom: `1px solid ${colors.subtle}`,
    verticalAlign: 'middle',
  };

  const rowName = { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' };
  const nameMain = { fontWeight: 700, fontSize: isMobile ? 15 : 16, display: 'inline-flex', alignItems: 'center', gap: 10 };
  const nameMeta = { fontSize: isMobile ? 12 : 13, color: colors.muted };

  const actionCell = { display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'flex-end' };

  const sendNowButton = {
    padding: isMobile ? '10px 12px' : '8px 14px',
    borderRadius: 10,
    border: 'none',
    background: 'linear-gradient(90deg,#003b66,#005f94)',
    color: colors.white,
    cursor: 'pointer',
    fontWeight: 700,
    fontSize: isMobile ? 14 : 15,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    minWidth: isMobile ? 100 : 110,
    justifyContent: 'center',
    transition: 'transform .12s ease',
    touchAction: 'manipulation', // friendly for mobile
  };

  const smallMuted = { fontSize: isMobile ? 12 : 13, color: colors.muted };

  const dotMenuButton = {
    padding: isMobile ? 8 : 10,
    borderRadius: 10,
    cursor: 'pointer',
    border: '1px solid rgba(255,255,255,0.02)',
    background: 'transparent',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    touchAction: 'manipulation',
  };

  const menuStyle = (isMobileMode) => ({
    position: isMobileMode ? 'relative' : 'absolute',
    right: isMobileMode ? 0 : 12,
    top: isMobileMode ? 8 : '100%',
    transform: isMobileMode ? 'none' : 'translateY(6px)',
    background: colors.panel,
    borderRadius: 10,
    boxShadow: '0 14px 40px rgba(0,6,18,0.6)',
    border: '1px solid rgba(255,255,255,0.03)',
    overflow: 'hidden',
    minWidth: 180,
    zIndex: 1000,
    marginTop: isMobileMode ? 8 : 0,
  });

  const menuItemStyle = {
    padding: '12px 14px',
    fontSize: 14,
    color: colors.white,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  };

  const menuItemHover = { background: 'rgba(255,255,255,0.02)' };

  // render mobile card
  function renderMobileRow(row) {
    return (
      <div
        key={row.id}
        style={{
          padding: 14,
          borderBottom: `1px solid ${colors.subtle}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          background: 'transparent',
        }}
        // store a container ref for this row so outside clicks can be detected more reliably
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={nameMain}>
              <span style={{ fontSize: isMobile ? 16 : 18 }}>{row.name}</span>

              <a
                href="#"
                onClick={(e) => handleActiveClick(e, row.id)}
                style={{
                  fontSize: 12,
                  padding: '6px 10px',
                  borderRadius: 10,
                  textDecoration: 'none',
                  border: `1px solid rgba(255,255,255,0.04)`,
                  background: 'rgba(255,255,255,0.02)',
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

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button
              style={{ ...sendNowButton, minWidth: 84 }}
              onClick={() => handleSendNow(row.id)}
              aria-label={`Send now for ${row.name}`}
              onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(1px)'}
              onMouseUp={(e) => e.currentTarget.style.transform = ''}
            >
              Send now
            </button>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <button
                ref={(el) => {
                  const cur = (menuRefs.current[row.id] = menuRefs.current[row.id] || {});
                  cur.button = el;
                }}
                style={dotMenuButton}
                onClick={() => setOpenMenuId(openMenuId === row.id ? null : row.id)}
                aria-haspopup="true"
                aria-expanded={openMenuId === row.id}
                title="More actions"
              >
                <DotIcon />
              </button>

              {openMenuId === row.id && (
                <div ref={(el) => { const cur = (menuRefs.current[row.id] = menuRefs.current[row.id] || {}); cur.panel = el; }} style={menuStyle(true)}>
                  <div style={{ ...menuItemStyle, ...menuItemHover }} onClick={() => handleMenuAction('edit', row.id)}>
                    <EditIcon />
                    Edit
                  </div>

                  <div style={menuItemStyle} onClick={() => handleMenuAction('pause', row.id)}>
                    <PauseIcon />
                    {row.status === 'paused' ? 'Resume' : 'Pause'}
                  </div>

                  <div style={menuItemStyle} onClick={() => handleMenuAction('duplicate', row.id)}>
                    <DuplicateIcon />
                    Duplicate
                  </div>

                  <div style={{ ...menuItemStyle, borderTop: `1px solid ${colors.subtle}` }} onClick={() => handleMenuAction('delete', row.id)}>
                    <TrashIcon />
                    Delete
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 600 }}>{row.frequency}</div>
            <div style={{ ...smallMuted, marginTop: 6 }}></div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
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
            
          </div>

          <div style={controlsRow}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button
                style={pillButton}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, pillHover)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: '', boxShadow: '' })}
                onClick={() => window.alert('Subscribed digests clicked')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M15 17H9l-1-4V9a4 4 0 118 0v4l-1 4z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 21a2 2 0 002-2H10a2 2 0 002 2z" fill="currentColor" opacity="0.06" />
                </svg>
                Subscribed
              </button>

              <button style={pillButton} onClick={() => window.alert('Digest clicked')}>Digest</button>
            </div>

            <div>
              <button
                style={newButton}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, pillHover)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: '', boxShadow: '' })}
                onClick={() => window.alert('Create new digest')}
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
                    <th style={{ ...thStyle, width: '40%' }}>Name</th>
                    <th style={{ ...thStyle, width: '20%' }}>TO</th>
                    <th style={{ ...thStyle, width: '30%' }}>Frequency</th>
                    <th style={{ ...thStyle, width: '10%', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={{ ...tdStyle, textAlign: 'center', padding: 40 }}>
                        <div style={{ color: colors.muted }}>
                          No digests yet — create your first digest with the "New Digest" button.
                        </div>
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
                                  padding: '6px 10px',
                                  borderRadius: 10,
                                  textDecoration: 'none',
                                  border: `1px solid rgba(255,255,255,0.04)`,
                                  background: 'rgba(255,255,255,0.02)',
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
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ fontWeight: 600 }}>{row.frequency}</div>
                            <div style={{ ...smallMuted, marginTop: 6 }}></div>
                          </div>
                        </td>

                        <td style={{ ...tdStyle, ...actionCell }}>
                          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                            <button style={sendNowButton} onClick={() => handleSendNow(row.id)} aria-label={`Send now for ${row.name}`}>
                              Send now
                            </button>

                            <div style={{ position: 'relative' }}>
                              <button
                                ref={(el) => {
                                  const cur = (menuRefs.current[row.id] = menuRefs.current[row.id] || {});
                                  cur.button = el;
                                }}
                                style={dotMenuButton}
                                onClick={() => setOpenMenuId(openMenuId === row.id ? null : row.id)}
                                aria-haspopup="true"
                                aria-expanded={openMenuId === row.id}
                                title="More actions"
                              >
                                <DotIcon />
                              </button>

                              {openMenuId === row.id && (
                                <div ref={(el) => { const cur = (menuRefs.current[row.id] = menuRefs.current[row.id] || {}); cur.panel = el; }} style={menuStyle(false)}>
                                  <div style={{ ...menuItemStyle, ...(menuItemHover) }} onClick={() => handleMenuAction('edit', row.id)}>
                                    <EditIcon />
                                    Edit
                                  </div>

                                  <div style={menuItemStyle} onClick={() => handleMenuAction('pause', row.id)}>
                                    <PauseIcon />
                                    {row.status === 'paused' ? 'Resume' : 'Pause'}
                                  </div>

                                  <div style={menuItemStyle} onClick={() => handleMenuAction('duplicate', row.id)}>
                                    <DuplicateIcon />
                                    Duplicate
                                  </div>

                                  <div style={{ ...menuItemStyle, borderTop: `1px solid ${colors.subtle}` }} onClick={() => handleMenuAction('delete', row.id)}>
                                    <TrashIcon />
                                    Delete
                                  </div>
                                </div>
                              )}
                            </div>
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
                <div style={{ textAlign: 'center', padding: 24, color: colors.muted }}>
                  No digests yet — create your first digest with the "New Digest" button.
                </div>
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