import React, { useState } from "react";

export default function Extra() {
  const [customField, setCustomField] = useState("");
  const [backupValue, setBackupValue] = useState("");
  const [backupType, setBackupType] = useState("fixed"); // fixed | percent | total
  const [perItem, setPerItem] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // Simple validation
    const errors = [];
    if (backupValue !== "" && isNaN(Number(backupValue))) {
      errors.push("Backup cost must be a number or empty.");
    }

    if (errors.length) {
      alert(errors.join("\n"));
      return;
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 1600);

    // Show current values (replace with API call in real app)
    alert(
      `Saved!\nExtra enabled: ${enabled}\nCustom Field: ${customField || "(empty)"}\nBackup: ${backupValue || "(empty)"} ${backupType} ${perItem ? "(per item)" : ""}`
    );
  };

  // Inline style objects
  const styles = {
    page: {
      minHeight: "100vh",
      padding: "40px 20px",
      fontFamily: "Inter, Roboto, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif",
      background: "linear-gradient(135deg, #020617 0%, #071233 50%, #0b2347 100%)",
      color: "#e6eef8",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
    },
    container: {
      width: "100%",
      maxWidth: 920,
      background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
      borderRadius: 14,
      padding: 28,
      boxShadow: "0 8px 30px rgba(2,6,23,0.7)",
      border: "1px solid rgba(255,255,255,0.04)",
    },
    headerRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 18,
    },
    title: { fontSize: 22, fontWeight: 700, letterSpacing: 0.2 },
    small: { fontSize: 13, color: "#b9d3ff" },

    card: {
      background: "linear-gradient(180deg, rgba(7,18,45,0.6), rgba(2,6,23,0.5))",
      padding: 18,
      borderRadius: 12,
      marginBottom: 16,
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02), 0 6px 18px rgba(2,6,23,0.6)",
      border: "1px solid rgba(255,255,255,0.03)",
    },

    sectionHeader: { fontSize: 16, fontWeight: 700, marginBottom: 8 },
    description: { fontSize: 13, color: "#acc8ff", marginBottom: 14 },

    row: {
      display: "flex",
      gap: 12,
      alignItems: "center",
      flexWrap: "wrap",
    },

    label: { minWidth: 120, fontSize: 13, color: "#cfe2ff" },

    input: {
      padding: "10px 12px",
      borderRadius: 10,
      border: "1px solid rgba(255,255,255,0.06)",
      outline: "none",
      fontSize: 14,
      background: "transparent",
      color: "#eaf4ff",
      minWidth: 260,
      boxShadow: "0 6px 14px rgba(2,6,23,0.5)",
    },

    blackInput: {
      padding: "10px 12px",
      borderRadius: 10,
      border: "1px solid rgba(255,255,255,0.06)",
      outline: "none",
      fontSize: 14,
      background: "#04050a",
      color: "#fff",
      minWidth: 160,
      boxShadow: "0 8px 20px rgba(2,6,23,0.6)",
    },

    select: {
      padding: "10px 12px",
      borderRadius: 10,
      border: "1px solid rgba(255,255,255,0.06)",
      background: "rgba(255,255,255,0.02)",
      color: "#eaf4ff",
      minWidth: 180,
    },

    toggle: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      cursor: "pointer",
      userSelect: "none",
    },

    switch: (on) => ({
      width: 44,
      height: 26,
      borderRadius: 20,
      background: on ? "linear-gradient(90deg,#00c6ff,#0077ff)" : "rgba(255,255,255,0.08)",
      padding: 3,
      display: "flex",
      alignItems: "center",
      transition: "all 140ms ease",
    }),

    knob: (on) => ({
      width: 18,
      height: 18,
      borderRadius: 99,
      background: "#fff",
      transform: on ? "translateX(18px)" : "translateX(0)",
      transition: "transform 160ms ease",
      boxShadow: "0 3px 8px rgba(2,6,23,0.6)",
    }),

    actions: { display: "flex", gap: 12, marginTop: 14 },

    button: (primary) => ({
      padding: "10px 14px",
      borderRadius: 10,
      border: "none",
      cursor: "pointer",
      fontWeight: 600,
      fontSize: 14,
      boxShadow: "0 8px 18px rgba(2,6,23,0.6)",
      background: primary ? "linear-gradient(90deg,#00b4ff,#3459ff)" : "transparent",
      color: primary ? "#fff" : "#cfe2ff",
      border: primary ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(255,255,255,0.03)",
    }),
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.headerRow}>
          <div>
            <div style={styles.title}>Costs</div>
            <div style={styles.small}>Manage extra and backup costs for orders</div>
          </div>

          <div
            style={styles.toggle}
            onClick={() => setEnabled((s) => !s)}
            role="button"
            aria-pressed={enabled}
          >
            <div style={{ textAlign: "right", minWidth: 80 }}>
              <div style={{ fontSize: 12, color: "#bcd4ff" }}>{enabled ? "Enabled" : "Disabled"}</div>
            </div>
            <div style={styles.switch(enabled)}>
              <div style={styles.knob(enabled)} />
            </div>
          </div>
        </div>

        <div style={styles.card}>
          <div style={styles.sectionHeader}>Extra Cost</div>
          <div style={styles.description}>Optionally set a cost that will be applied to all orders.</div>

          <div style={{ ...styles.row, marginBottom: 12 }}>
            <label style={styles.label} htmlFor="custom">Custom Field</label>
            <input
              id="custom"
              style={styles.input}
              placeholder="Enter extra cost description or name"
              value={customField}
              onChange={(e) => setCustomField(e.target.value)}
            />
          </div>

          <div style={{ height: 1, background: "rgba(255,255,255,0.02)", margin: "10px 0 16px" }} />

          <div style={styles.sectionHeader}>Backup Cost</div>
          <div style={{ ...styles.description, marginBottom: 8 }}>Set a backup cost: price + % / total order option.</div>

          <div style={{ ...styles.row, alignItems: "center" }}>
            <label style={styles.label} htmlFor="backup">Backup Cost</label>

            <input
              id="backup"
              style={styles.blackInput}
              placeholder="0.00"
              value={backupValue}
              onChange={(e) => setBackupValue(e.target.value)}
            />

            <select
              aria-label="Backup type"
              value={backupType}
              onChange={(e) => setBackupType(e.target.value)}
              style={styles.select}
            >
              <option value="fixed">Fixed price</option>
              <option value="percent">Percentage (%)</option>
              <option value="total">Of total order</option>
            </select>

            <label style={{ display: "inline-flex", alignItems: "center", gap: 8, marginLeft: 8 }}>
              <input type="checkbox" checked={perItem} onChange={(e) => setPerItem(e.target.checked)} />
              <span style={{ fontSize: 13 }}>per item</span>
            </label>
          </div>

          <div style={styles.actions}>
            <button style={styles.button(true)} onClick={handleSave}>
              Save
            </button>
            <button
              style={styles.button(false)}
              onClick={() => {
                setCustomField("");
                setBackupValue("");
                setBackupType("fixed");
                setPerItem(false);
                setSaved(false);
              }}
            >
              Reset
            </button>
            {saved && <div style={{ color: "#baf1c8", alignSelf: "center" }}>Saved ✓</div>}
          </div>

          <div style={{ marginTop: 12, fontSize: 12, color: "#9fbbee" }}>
            Tip: Click the <strong>Save</strong> button to apply values. Inputs are interactive and styled for a modern, professional look.
          </div>
        </div>

        <div style={{ marginTop: 10, fontSize: 12, color: "#93b6ff" }}>
          Need a different layout, or want this as a form connected to your backend? Tell me and I’ll update it.
        </div>
      </div>
    </div>
  );
}