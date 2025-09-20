import React, { useState } from "react";

export default function Cohorts() {
  const [hovered, setHovered] = useState(null);

  const cards = [
    {
      key: "returning",
      title: "Returning customers",
      desc:
        "Shows the number/percent of customers that returned to make another order in each following month after their first order.",
      imageLabel: "📊 cohort screenshot",
    },
    {
      key: "ltv",
      title: "Customer lifetime value over time",
      desc:
        "Shows the cumulative average customer lifetime value (total spent less refunds) per cohort in each following month after their first order.",
      imageLabel: "📈 cohort screenshot",
    },
    {
      key: "byOrderCount",
      title: "Customers by order count",
      desc:
        "This report shows the number/percentage of customers grouped by their total order count for each cohort.",
      imageLabel: "📊 cohort screenshot",
    },
    {
      key: "salesOverTime",
      title: "Sales over time",
      desc:
        "This report shows the total sales (total spent less refunds) per cohort in each following month after they first ordered.",
      imageLabel: "📈 cohort screenshot",
    },
    {
      key: "ordersPerCustomer",
      title: "Orders per customer",
      desc:
        "This report shows the average number of orders per customer in each following month after they first ordered.",
      imageLabel: "📊 cohort screenshot",
    },
    {
      key: "ordersOverTime",
      title: "Orders over time",
      desc:
        "This report shows the number of orders per cohort in each following month after they first ordered.",
      imageLabel: "📈 cohort screenshot",
    },
    {
      key: "avgOrderValue",
      title: "Average order value over time",
      desc:
        "This report shows the average order value of the orders a cohort has made in each following month after they first ordered.",
      imageLabel: "💹 cohort screenshot",
    },
  ];

  // CSS is inlined here so you can paste this single file into your project.
  const css = `
    :root{
      --bg1: #0f172a;
      --bg2: #1e293b;
      --bg3: #334155;
      --card-grad-a: #1e293b;
      --card-grad-b: #0f172a;
      --text: #f1f5f9;
      --muted: #cbd5e1;
      --accent-1: #3b82f6;
      --accent-2: #06b6d4;
    }

    .cohorts-container{
      min-height: 100vh;
      background: linear-gradient(135deg, var(--bg1), var(--bg2), var(--bg3));
      color: var(--text);
      font-family: Arial, sans-serif;
      padding: 40px;
      box-sizing: border-box;
    }

    .cohorts-title{
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 30px;
      text-shadow: 0px 2px 6px rgba(0,0,0,0.4);
    }

    .card-grid{
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
      align-items: stretch;
    }

    .card{
      background: linear-gradient(145deg, var(--card-grad-a), var(--card-grad-b));
      border-radius: 16px;
      padding: 24px;
      box-shadow: 0px 6px 20px rgba(0,0,0,0.6);
      border: 1px solid rgba(255,255,255,0.06);
      transition: transform 0.25s ease, box-shadow 0.25s ease;
      cursor: default;
      outline: none;
      display: flex;
      flex-direction: column;
      min-height: 220px;
    }

    /* Hover / focus visual */
    .card.is-hovered,
    .card:hover,
    .card:focus{
      transform: translateY(-6px);
      box-shadow: 0px 12px 36px rgba(0,0,0,0.75);
    }

    .card:focus{
      /* accessible focus ring */
      box-shadow: 0 0 0 4px rgba(99,102,241,0.08), 0px 12px 36px rgba(0,0,0,0.75);
    }

    .card-title{
      font-size: 20px;
      font-weight: 600;
      margin-bottom: 12px;
    }

    .card-desc{
      font-size: 15px;
      line-height: 1.6;
      margin-bottom: 16px;
      color: var(--muted);
      flex: 0 0 auto;
    }

    .card-image{
      width: 100%;
      height: 160px;
      border-radius: 10px;
      background: linear-gradient(135deg, var(--accent-1), var(--accent-2));
      display: flex;
      align-items: center;
      justify-content: center;
      color: #f8fafc;
      font-weight: 700;
      font-size: 14px;
      box-shadow: inset 0 0 10px rgba(0,0,0,0.5);
      margin-top: auto;
    }

    /* Small devices — stack cards, tighter spacing */
    @media (max-width: 640px) {
      .cohorts-container{
        padding: 20px;
      }
      .cohorts-title{
        font-size: 20px;
        margin-bottom: 18px;
      }
      .card-grid{
        grid-template-columns: 1fr;
        gap: 16px;
      }
      .card{
        padding: 16px;
        border-radius: 12px;
        min-height: 180px;
      }
      .card-title{
        font-size: 18px;
      }
      .card-desc{
        font-size: 14px;
        margin-bottom: 10px;
      }
      .card-image{
        height: 120px;
        font-size: 13px;
      }
    }

    /* Larger displays — allow 3 columns on wide screens */
    @media (min-width: 1200px) {
      .card-grid{
        grid-template-columns: repeat(3, 1fr);
        gap: 28px;
      }
    }

    /* Reduce hover transform on touch devices to avoid jumpiness */
    @media (hover: none) {
      .card:hover, .card.is-hovered {
        transform: none;
        box-shadow: 0px 6px 20px rgba(0,0,0,0.6);
      }
    }
  `;

  return (
    <div className="cohorts-container">
      {/* Inject component-specific CSS so this single file is portable */}
      <style>{css}</style>

      <h1 className="cohorts-title">Customer Cohorts Report</h1>

      <div className="card-grid">
        {cards.map((c, idx) => (
          <div
            key={c.key}
            className={`card ${hovered === idx ? "is-hovered" : ""}`}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(idx)}
            onBlur={() => setHovered(null)}
            tabIndex={0}
            aria-label={c.title}
            role="group"
          >
            <h2 className="card-title">{c.title}</h2>
            <p className="card-desc">{c.desc}</p>
            <div className="card-image" role="img" aria-label={c.imageLabel}>
              {c.imageLabel}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}