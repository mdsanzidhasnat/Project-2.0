import React from "react";

export default function Transaction() {
  // Utility small components
  const Section = ({ title, meta, children }) => (
    <div className="section">
      <div className="sectionHeader">
        <h3 className="sectionTitle">{title}</h3>
        {meta && <span className="meta">{meta}</span>}
      </div>
      <div>{children}</div>
    </div>
  );

  return (
    <div className="txContainer">
      {/* Component-scoped styles for responsiveness, sticky header and full-bleed layout */}
      <style>{`
        /* Reset within component to avoid unexpected gaps when embedded */
        .txContainer { 
          min-height: 100vh;
          width: 100%;
          margin: 0; 
          padding: 40px 0; /* top/bottom spacing but full-bleed horizontally */
          box-sizing: border-box;
          font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
          -webkit-font-smoothing: antialiased;
          background: linear-gradient(180deg, #0b0d10 0%, #0f1117 60%);
          color: #e6eef8;
        }

        /* Full-bleed header that sticks to the top */
        .txHeader {
          position: sticky;
          top: 0;
          z-index: 60;
          width: 100%;
          box-sizing: border-box;
          padding: 18px 20px; /* internal padding so content doesn't touch edges */
          background: linear-gradient(90deg, rgba(124,92,255,0.12), rgba(56,189,248,0.06));
          border-radius: 0; /* full-bleed so no rounded corners on the header itself */
          border-bottom: 1px solid rgba(255,255,255,0.03);
          backdrop-filter: blur(6px);
          box-shadow: 0 6px 18px rgba(2,6,23,0.6);
        }

        /* A content wrapper to control the inner-width for readable lines while header/card are full-bleed. 
           If you truly want everything to touch the viewport edges, set this padding to 0. */
        .pageInner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px; /* small inner padding for content readability on large screens */
          box-sizing: border-box;
        }

        .titleWrap {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .pageTitle {
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.2px;
          color: #eaf0ff;
          margin: 0;
        }

        .subtitle {
          font-size: 13px;
          color: #9ea6b4;
          margin: 0;
        }

        .headerButtons {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        /* Card also full-bleed but content internally constrained by .pageInner */
        .card {
          margin-top: 24px;
          box-sizing: border-box;
          width: 100%;
          padding: 26px 20px;
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border-radius: 14px;
          box-shadow: 0 10px 30px rgba(2,6,23,0.6);
          border: 1px solid rgba(255,255,255,0.03);
        }

        .cardInner {
          max-width: 1200px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .cardTitle {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #eaf0ff;
        }

        .cardDesc {
          font-size: 14px;
          color: #a8b0bd;
          margin-bottom: 22px;
          line-height: 1.5;
        }

        .sectionsGrid { display: grid; gap: 14px; }

        /*
          UPDATED: give sections a subtle, slightly lighter surface so they read distinct
          from the page/card background. The opacity values are light so the effect remains subtle.
        */
        .section {
          padding: 16px;
          border-radius: 10px;
          /* subtle surface to lift from the card/bg without breaking the dark aesthetic */
          background: linear-gradient(180deg, rgba(255,255,255,0.028), rgba(255,255,255,0.016));
          border-left: 4px solid rgba(124,92,255,0.28);
          margin-bottom: 0;
        }

        .sectionHeader { display: flex; align-items: baseline; gap: 12px; margin-bottom: 10px; }
        .sectionTitle { font-size: 15px; font-weight: 700; margin: 0; color: #eaf0ff; }
        .meta { font-size: 13px; color: #9ea6b4; margin-left: 6px; font-weight: 500; }

        label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px; color: #cbd5e1; }

        input[type="text"], input[type="number"] {
          width: 100%;
          padding: 10px 12px;
          background-color: #0f141a;
          color: #e6eef8;
          border: 1px solid rgba(255,255,255,0.04);
          border-radius: 8px;
          outline: none;
          margin-bottom: 12px;
          font-size: 13px;
          box-sizing: border-box;
        }

        .backupRow { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .currency { font-size: 14px; font-weight: 700; color: #eaf0ff; min-width: 18px; }

        .backupInput { padding: 10px; width: 140px; min-width: 110px; background-color: #0f141a; color: #e6eef8; border: 1px solid rgba(255,255,255,0.04); border-radius: 8px; outline: none; font-size: 13px; box-sizing: border-box; }

        .percentInput { padding: 10px; width: 90px; min-width: 70px; background-color: #0f141a; color: #e6eef8; border: 1px solid rgba(255,255,255,0.04); border-radius: 8px; outline: none; font-size: 13px; box-sizing: border-box; }

        .helpText { font-size: 12px; color: #8590a0; margin-top: 8px; }

        .divider { height: 1px; background-color: rgba(255,255,255,0.02); margin: 18px 0; }

        .footerBar { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-top: 10px; }

        .primaryBtn { background: linear-gradient(90deg,#7c5cff,#38bdf8); border: none; color: #05202a; padding: 10px 16px; border-radius: 10px; font-weight: 700; cursor: pointer; box-shadow: 0 8px 20px rgba(60,40,120,0.12); }

        .subtleBtn { background: transparent; border: 1px solid rgba(255,255,255,0.04); color: #a8b0bd; padding: 10px 14px; border-radius: 10px; cursor: pointer; font-weight: 600; }

        /* Responsive tweaks */
        @media (max-width: 900px) {
          .pageInner { padding: 0 14px; }
          .card { padding: 20px 14px; }
          .primaryBtn, .subtleBtn { padding: 10px 12px; }
          .backupInput { width: 120px; }
        }

        @media (max-width: 640px) {
          .txContainer { padding: 20px 0; }
          .titleWrap { flex-direction: column; align-items: flex-start; gap: 8px; }
          .headerButtons { width: 100%; justify-content: flex-end; }
          .card { border-radius: 12px; padding: 18px 12px; }
          .cardInner { padding: 0; }
          .footerBar { flex-direction: column-reverse; align-items: stretch; gap: 10px; }
          .primaryBtn { width: 100%; }
          .subtleBtn { width: 100%; }
          .backupRow { gap: 8px; }
          .backupInput, .percentInput { width: 100%; min-width: 0; }
          input[type="text"], input[type="number"] { font-size: 15px; }
        }
      `}</style>

      {/* Header (sticky, full width) */}
      <header className="txHeader">
        <div className="pageInner titleWrap">
          <div>
            <h1 className="pageTitle">Transaction Costs</h1>
            <p className="subtitle">Configure fallback amounts and custom-field mappings for each payment method.</p>
          </div>

          <div className="headerButtons">
            <button className="subtleBtn" onClick={() => alert("Reset to defaults")}>Reset</button>
            <button className="primaryBtn" onClick={() => alert("Saved")}>Save changes</button>
          </div>
        </div>
      </header>

      {/* Main card body (full-bleed card with constrained inner width for content) */}
      <main className="card">
        <div className="cardInner">
          <h2 className="cardTitle">Transaction Costs</h2>
          <p className="cardDesc">
            We will match the transaction cost based on the <strong>payment method ID</strong>.
            <br />
            <br />
            For more accurate costs, you can set a custom field to get the cost from. You should still set the £ and % amounts as a backup to use if no custom field cost exists.
          </p>

          <div className="sectionsGrid">
            <Section title="PayPal, Amazon Pay and Wire Transfer" meta="(fastspring)">
              <label>Custom Field</label>
              <input type="text" placeholder="e.g. custom.field.transaction_fee" />

              <label>Backup Cost</label>
              <div className="backupRow">
                <span className="currency">£</span>
                <input className="backupInput" type="number" placeholder="0.00" />
                <span style={{ color: "#eaf0ff", fontWeight: 600 }}>+</span>
                <input className="percentInput" type="number" placeholder="0" />
                <span style={{ color: "#9ea6b4", fontSize: "13px" }}>% / order total</span>
              </div>
              <div className="helpText">Used when the custom field is empty or missing.</div>
            </Section>

            <div className="divider" />

            <Section title="Pay with" meta="(heleket)">
              <label>Custom Field</label>
              <input type="text" placeholder="" />

              <label>Backup Cost</label>
              <div className="backupRow">
                <span className="currency">£</span>
                <input className="backupInput" type="number" placeholder="0.00" />
                <span style={{ color: "#eaf0ff", fontWeight: 600 }}>+</span>
                <input className="percentInput" type="number" placeholder="0" />
                <span style={{ color: "#9ea6b4", fontSize: "13px" }}>% / order total</span>
              </div>
            </Section>

            <div className="divider" />

            <Section title="Afterpay" meta="(stripe_afterpay)">
              <label>Custom Field</label>
              <input type="text" placeholder="" />

              <label>Backup Cost</label>
              <div className="backupRow">
                <span className="currency">£</span>
                <input className="backupInput" type="number" placeholder="0.00" />
                <span style={{ color: "#eaf0ff", fontWeight: 600 }}>+</span>
                <input className="percentInput" type="number" placeholder="0" />
                <span style={{ color: "#9ea6b4", fontSize: "13px" }}>% / order total</span>
              </div>
            </Section>

            <div className="divider" />

            <Section title="Cash App" meta="(stripe_cashapp)">
              <label>Custom Field</label>
              <input type="text" placeholder="" />

              <label>Backup Cost</label>
              <div className="backupRow">
                <span className="currency">£</span>
                <input className="backupInput" type="number" placeholder="0.00" />
                <span style={{ color: "#eaf0ff", fontWeight: 600 }}>+</span>
                <input className="percentInput" type="number" placeholder="0" />
                <span style={{ color: "#9ea6b4", fontSize: "13px" }}>% / order total</span>
              </div>
            </Section>

            <div className="divider" />

            <Section title="Visa ending in 2583" meta="(stripe_cc)">
              <label>Custom Field</label>
              <input type="text" placeholder="" />

              <label>Backup Cost</label>
              <div className="backupRow">
                <span className="currency">£</span>
                <input className="backupInput" type="number" placeholder="0.00" />
                <span style={{ color: "#eaf0ff", fontWeight: 600 }}>+</span>
                <input className="percentInput" type="number" placeholder="0" />
                <span style={{ color: "#9ea6b4", fontSize: "13px" }}>% / order total</span>
              </div>
            </Section>

            <div className="divider" />

            <Section title="Klarna" meta="(stripe_klara)">
              <label>Custom Field</label>
              <input type="text" placeholder="" />

              <label>Backup Cost</label>
              <div className="backupRow">
                <span className="currency">£</span>
                <input className="backupInput" type="number" placeholder="0.00" />
                <span style={{ color: "#eaf0ff", fontWeight: 600 }}>+</span>
                <input className="percentInput" type="number" placeholder="0" />
                <span style={{ color: "#9ea6b4", fontSize: "13px" }}>% / order total</span>
              </div>
            </Section>
          </div>

          <div className="footerBar">
            <button className="subtleBtn" onClick={() => alert("Changes discarded")}>Discard</button>
            <button className="primaryBtn" onClick={() => alert("Saved")}>Save changes</button>
          </div>
        </div>
      </main>
    </div>
  );
}