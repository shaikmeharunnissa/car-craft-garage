
import React, { useState } from "react";

function FinancialAnalysisPage() {
  const [selectedYear, setSelectedYear] = useState("2025-2026");

  // =====================================
  // 1. FINANCIAL DATA
  // =====================================

  const financialData = {
    annualNetProfits: {
      "2023-2024": 1500000,
      "2024-2025": 3050000,
      "2025-2026": 2640000,
    },

    annualRevenue: {
      "2023-2024": 5500000,
      "2024-2025": 12000000,
      "2025-2026": 7000000,
    },

    monthlyProfitData: {
      "2023-2024": [
        90000, 110000, 100000, 145000, 130000, 105000,
        120000, 110500, 120500, 150000, 130000, 190000,
      ],

      "2024-2025": [
        180000, 240000, 280000, 275000, 220000, 240000,
        220000, 240000, 300000, 255000, 280000, 320000,
      ],

      "2025-2026": [
        160000, 180000, 190000, 240000, 210000, 195000,
        220000, 205000, 215000, 230000, 225000, 370000,
      ],
    },
  };

  // =====================================
  // 2. MONTHS
  // =====================================

  const months = [
    "Apr", "May", "Jun", "Jul", "Aug", "Sep",
    "Oct", "Nov", "Dec", "Jan", "Feb", "Mar",
  ];

  // =====================================
  // 3. SELECTED YEAR CALCULATIONS
  // =====================================

  const annualProfit = financialData.annualNetProfits[selectedYear];

  const annualRevenue = financialData.annualRevenue[selectedYear];

  const totalExpenses = annualRevenue - annualProfit;

  const monthlyProfits = months.map((month, index) => ({
    month,
    profit: financialData.monthlyProfitData[selectedYear][index],
  }));

  const maxMonthlyProfit = Math.max(
    ...monthlyProfits.map((item) => item.profit)
  );

  const bestMonth = monthlyProfits.reduce((best, current) =>
    current.profit > best.profit ? current : best
  );

  // =====================================
  // 4. FORMAT CURRENCY
  // =====================================

  const formatCurrency = (amount) =>
    "₹" + amount.toLocaleString("en-IN");

  const formatShortCurrency = (amount) => {
    if (amount >= 100000) {
      return "₹" + (amount / 100000).toFixed(1) + "L";
    }

    if (amount >= 1000) {
      return "₹" + (amount / 1000).toFixed(0) + "K";
    }

    return "₹" + amount;
  };

  return (
    <div className="financial-page">

      {/* HERO SECTION */}

      <section className="financial-hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="eyebrow">
            BUSINESS INTELLIGENCE & PERFORMANCE
          </span>

          <h1>
            Financial <span>Analysis</span>
          </h1>

          <p>
            Monitor revenue, understand expenses and track
            the financial performance of Car Craft.
          </p>

          <a href="#financial-dashboard" className="hero-button">
            Explore Dashboard →
          </a>

          <div className="hero-highlights">
            <div>
              <strong>Revenue</strong>
              <small>Income tracking</small>
            </div>

            <div>
              <strong>Expenses</strong>
              <small>Cost monitoring</small>
            </div>

            <div>
              <strong>Profit</strong>
              <small>Growth insights</small>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="financial-intro">
        <div>
          <span className="section-label">FINANCIAL OVERVIEW</span>

          <h2>
            Track Your Business <span>Performance</span>
          </h2>

          <p>
            View annual profits, revenue and monthly performance
            through one simple financial dashboard.
          </p>
        </div>

        <div className="intro-icon">📊</div>
      </section>

      {/* FINANCIAL DASHBOARD */}

      <section className="financial-dashboard" id="financial-dashboard">

        <div className="dashboard-heading">
          <div>
            <span className="section-label">BUSINESS OVERVIEW</span>
            <h2>Financial Dashboard</h2>
            <p>Select a financial year to view its performance.</p>
          </div>

          <div className="year-filter">
            <label htmlFor="financial-year">Financial Year</label>

            <select
              id="financial-year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="2023-2024">2023 - 2024</option>
              <option value="2024-2025">2024 - 2025</option>
              <option value="2025-2026">2025 - 2026</option>
            </select>
          </div>
        </div>

        {/* SELECTED YEAR */}

        <div className="selected-year-heading">
          <span>FINANCIAL PERFORMANCE</span>
          <h3>{selectedYear}</h3>
        </div>

        {/* SUMMARY CARDS */}

        <div className="summary-grid">

          {/* ANNUAL REVENUE */}

          <div className="summary-card revenue-summary">
            <div className="summary-top">
              <span>ANNUAL REVENUE</span>
              <div className="summary-icon">↗</div>
            </div>

            <h3>{formatCurrency(annualRevenue)}</h3>
            <p>Total revenue for {selectedYear}</p>
          </div>

          {/* ANNUAL EXPENSES */}

          <div className="summary-card expense-summary">
            <div className="summary-top">
              <span>ANNUAL EXPENSES</span>
              <div className="summary-icon">↘</div>
            </div>

            <h3>{formatCurrency(totalExpenses)}</h3>
            <p>Total expenses for {selectedYear}</p>
          </div>

          {/* ANNUAL NET PROFIT */}

          <div className="summary-card profit-summary">
            <div className="summary-top">
              <span>ANNUAL NET PROFIT</span>
              <div className="summary-icon">₹</div>
            </div>

            <h3>{formatCurrency(annualProfit)}</h3>
            <p>Net profit for {selectedYear}</p>
          </div>

        </div>

        {/* FINANCIAL DETAILS */}

        <div className="financial-details-grid">

          {/* MONTHLY PROFITS */}

          <div className="detail-card monthly-card">

            <div className="detail-heading">
              <div>
                <span className="section-label">PROFIT TRACKING</span>
                <h3>Monthly Profits</h3>
              </div>

              <span className="detail-icon">📊</span>
            </div>

            <div className="monthly-chart">

              {monthlyProfits.map((item) => {
                const height =
                  (item.profit / maxMonthlyProfit) * 100;

                return (
                  <div className="monthly-bar-column" key={item.month}>

                    <span className="monthly-bar-value">
                      {formatShortCurrency(item.profit)}
                    </span>

                    <div className="monthly-bar-area">
                      <div
                        className="monthly-bar"
                        style={{ height: `${height}%` }}
                        title={`${item.month}: ${formatCurrency(item.profit)}`}
                      ></div>
                    </div>

                    <span className="monthly-bar-label">
                      {item.month}
                    </span>

                  </div>
                );
              })}

            </div>

            <div className="best-month-box">
              <span>Best Performing Month</span>
              <strong>
                {bestMonth.month} · {formatCurrency(bestMonth.profit)}
              </strong>
            </div>

          </div>

          {/* REVENUE BY SERVICES */}

          <div className="detail-card total-card revenue-total-card">

            <div className="detail-heading">
              <div>
                <span className="section-label">INCOME OVERVIEW</span>
                <h3>Revenue by Services</h3>
              </div>

              <span className="detail-icon">💰</span>
            </div>

            <div className="total-display">
              <div className="total-circle revenue-circle">
                <span>₹</span>
              </div>

              <p>Total Service Revenue</p>

              <h2>{formatCurrency(annualRevenue)}</h2>

              <span className="total-year">{selectedYear}</span>
            </div>

            <div className="total-info">
              <span>Annual Revenue</span>
              <strong>{formatCurrency(annualRevenue)}</strong>
            </div>

            <div className="total-description">
              Total income generated from all Car Craft services.
            </div>

          </div>

          {/* EXPENSES */}

          <div className="detail-card total-card expenses-total-card">

            <div className="detail-heading">
              <div>
                <span className="section-label">COST OVERVIEW</span>
                <h3>Expenses</h3>
              </div>

              <span className="detail-icon">📉</span>
            </div>

            <div className="total-display">
              <div className="total-circle expense-circle">
                <span>₹</span>
              </div>

              <p>Total Operating Expenses</p>

              <h2>{formatCurrency(totalExpenses)}</h2>

              <span className="total-year">{selectedYear}</span>
            </div>

            <div className="total-info">
              <span>Annual Expenses</span>
              <strong>{formatCurrency(totalExpenses)}</strong>
            </div>

            <div className="total-description">
              Total expenses calculated after deducting net profit
              from annual revenue.
            </div>

          </div>

        </div>

        <p className="financial-note">
          Note: Annual expenses are calculated as annual revenue
          minus annual net profit. Monthly profit figures are
          demonstration values and may not add up to annual net profit.
        </p>

      </section>

      {/* FINANCIAL INSIGHTS */}

      <section className="insights-section">

        <div className="section-heading">
          <span className="section-label">SMART BUSINESS INSIGHTS</span>

          <h2>
            Understand Your <span>Financial Health</span>
          </h2>

          <p>
            Use financial information to make smarter business decisions.
          </p>
        </div>

        <div className="insights-grid">

          <div className="insight-card">
            <div className="insight-icon">📊</div>
            <span className="insight-number">01</span>

            <h3>Revenue Monitoring</h3>

            <p>
              Track the total income generated by Car Craft services.
            </p>
          </div>

          <div className="insight-card">
            <div className="insight-icon">💸</div>
            <span className="insight-number">02</span>

            <h3>Expense Management</h3>

            <p>
              Monitor total operating expenses and manage business costs.
            </p>
          </div>

          <div className="insight-card">
            <div className="insight-icon">📈</div>
            <span className="insight-number">03</span>

            <h3>Profitability</h3>

            <p>
              Understand annual profit and monthly business performance.
            </p>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="financial-cta">
        <span className="section-label">PLAN SMARTER. GROW STRONGER.</span>

        <h2>
          Make Better <span>Business Decisions</span>
        </h2>

        <p>
          Use financial insights to plan business growth,
          manage resources and improve operational efficiency.
        </p>
      </section>

      {/* INLINE CSS */}

      <style>{`

        .financial-page {
          font-family: Arial, sans-serif;
          color: #151b2b;
          background: #fff;
          overflow: hidden;
        }

        .financial-page * {
          box-sizing: border-box;
        }

        .section-label {
          color: #ea652c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        /* HERO */

        .financial-hero {
          min-height: 370px;
          position: relative;
          display: flex;
          align-items: center;
          padding: 55px 8%;
          background:
            url("https://media.istockphoto.com/id/2198585632/vector/abstract-financial-graph-with-uptrend-in-stock-market-on-blue-colour-background-abstract.jpg?s=612x612&w=0&k=20&c=fFS7s7swl0p6hc9s4SQS9keROKjuRsBuEyq7GeqPOho=")
            center/cover no-repeat;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(10,16,30,.97),
            rgba(10,16,30,.85) 60%,
            rgba(10,16,30,.35)
          );
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 650px;
          color: white;
          animation: fadeUp .7s ease;
        }

        .eyebrow {
          color: #ff986c;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .financial-hero h1 {
          font-size: clamp(20px, 3vw, 40px);
          margin: 19px 0 12px;
        }

        .financial-hero h1 span {
          color: #ea652c;
        }

        .financial-hero p {
          max-width: 520px;
          color: #d1d5de;
          font-size: 13px;
          line-height: 1.8;
        }

        .hero-button {
          display: inline-block;
          margin-top: 12px;
          padding: 12px 20px;
          background: #ea652c;
          color: white;
          text-decoration: none;
          font-size: 11px;
          font-weight: bold;
          border-radius: 5px;
          transition: .3s;
        }

        .hero-button:hover {
          background: white;
          color: #ea652c;
          transform: translateY(-3px);
        }

        .hero-highlights {
          display: flex;
          gap: 35px;
          margin-top: 30px;
          padding-top: 18px;
          border-top: 1px solid rgba(255,255,255,.2);
        }

        .hero-highlights div {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .hero-highlights strong {
          color: #ff986c;
          font-size: 12px;
        }

        .hero-highlights small {
          color: #c4c9d3;
          font-size: 10px;
        }

        /* INTRO */

        .financial-intro {
          max-width: 1150px;
          margin: auto;
          padding: 36px 7%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .financial-intro h2 {
          font-size: 26px;
          margin: 9px 0;
        }

        .financial-intro h2 span {
          color: #ea652c;
        }

        .financial-intro p {
          color: #7d8490;
          font-size: 12px;
          line-height: 1.7;
          margin: 0;
        }

        .intro-icon {
          width: 62px;
          height: 62px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          background: #fff0e9;
          border-radius: 15px;
          font-size: 28px;
        }

        /* DASHBOARD */

        .financial-dashboard {
          padding: 40px 7%;
          background: #f5f6f8;
          scroll-margin-top: 80px;
        }

        .dashboard-heading {
          max-width: 1150px;
          margin: 0 auto 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .dashboard-heading h2 {
          font-size: 25px;
          margin: 8px 0 5px;
        }

        .dashboard-heading p {
          color: #858b96;
          font-size: 11px;
          margin: 0;
        }

        .year-filter {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .year-filter label {
          color: #777e8a;
          font-size: 10px;
          font-weight: bold;
        }

        .year-filter select {
          min-width: 175px;
          padding: 11px 13px;
          border: 1px solid #e0e3e9;
          border-radius: 7px;
          outline: none;
          background: white;
          color: #151b2b;
          font-size: 12px;
          cursor: pointer;
        }

        .year-filter select:focus {
          border-color: #ea652c;
        }

        .selected-year-heading {
          max-width: 1150px;
          margin: 0 auto 15px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .selected-year-heading span {
          color: #858b96;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 1px;
        }

        .selected-year-heading h3 {
          margin: 0;
          font-size: 16px;
          color: #ea652c;
        }

        /* SUMMARY CARDS */

        .summary-grid {
          max-width: 1150px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 17px;
        }

        .summary-card {
          padding: 23px;
          border: 1px solid #eceef2;
          border-radius: 12px;
          background: white;
          box-shadow: 0 5px 18px rgba(20,28,45,.04);
          transition: .3s;
          min-width: 0;
        }

        .summary-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 25px rgba(20,28,45,.09);
        }

        .summary-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .summary-top > span {
          color: #858b96;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .summary-icon {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: #fff0e9;
          color: #ea652c;
          font-size: 21px;
          font-weight: bold;
        }

        .summary-card h3 {
          margin: 20px 0 7px;
          font-size: clamp(20px, 2.5vw, 27px);
          overflow-wrap: anywhere;
        }

        .summary-card p {
          color: #ea652c;
          font-size: 15px;
          margin: 0;
        }

        .profit-summary {
          border-top: 3px solid #ea652c;
        }

        .revenue-summary {
          border-top: 3px solid #299b72;
        }

        .expense-summary {
          border-top: 3px solid #527fc4;
        }

        /* FINANCIAL DETAILS */

        .financial-details-grid {
          max-width: 1150px;
          margin: 23px auto 0;
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr;
          gap: 17px;
          align-items: stretch;
        }

        .detail-card {
          min-width: 0;
          padding: 21px;
          background: white;
          border: 1px solid #e9ebef;
          border-radius: 12px;
          box-shadow: 0 5px 18px rgba(20,28,45,.04);
          transition: .3s;
        }

        .detail-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(20,28,45,.08);
        }

        .detail-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 25px;
        }

        .detail-heading h3 {
          margin: 8px 0 0;
          font-size: 16px;
        }

        .detail-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          background: #fff0e9;
          border-radius: 10px;
          font-size: 19px;
        }

        /* MONTHLY PROFIT BARS */

        .monthly-chart {
          height: 210px;
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          align-items: end;
          gap: 5px;
        }

        .monthly-bar-column {
          height: 100%;
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
        }

        .monthly-bar-value {
          min-height: 17px;
          margin-bottom: 5px;
          color: #777e8a;
          font-size: 7px;
          white-space: nowrap;
        }

        .monthly-bar-area {
          width: 100%;
          height: calc(100% - 22px);
          display: flex;
          justify-content: center;
          align-items: flex-end;
          background: linear-gradient(to top, #f7f8fa, #fff);
          border-radius: 4px 4px 0 0;
        }

        .monthly-bar {
          width: 75%;
          max-width: 24px;
          min-height: 3px;
          background: linear-gradient(180deg, #ff986c, #ea652c);
          border-radius: 4px 4px 0 0;
          transition: height .5s ease;
          cursor: pointer;
        }

        .monthly-bar:hover {
          filter: brightness(.85);
        }

        .monthly-bar-label {
          height: 20px;
          display: flex;
          align-items: center;
          color: #777e8a;
          font-size: 8px;
        }

        .best-month-box {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-top: 20px;
          padding: 12px;
          background: #fff5ef;
          border-radius: 7px;
        }

        .best-month-box span {
          color: #858b96;
          font-size: 9px;
        }

        .best-month-box strong {
          color: #ea652c;
          font-size: 12px;
        }

        /* TOTAL REVENUE AND EXPENSE CARDS */

        .total-card {
          display: flex;
          flex-direction: column;
        }

        .total-display {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 12px 0 20px;
        }

        .total-circle {
          width: 65px;
          height: 65px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          font-size: 27px;
          font-weight: bold;
          margin-bottom: 15px;
        }

        .revenue-circle {
          color: #23996c;
          background: #e7f7ef;
          border: 1px solid #c7ecd9;
        }

        .expense-circle {
          color: #4777bd;
          background: #edf3fc;
          border: 1px solid #d5e3f8;
        }

        .total-display p {
          margin: 0 0 10px;
          color: #858b96;
          font-size: 10px;
        }

        .total-display h2 {
          margin: 0;
          font-size: clamp(19px, 2vw, 25px);
          overflow-wrap: anywhere;
          color: #23996c;
        }

        .expenses-total-card .total-display h2 {
          color: #4777bd;
        }

        .total-year {
          margin-top: 9px;
          padding: 5px 11px;
          background: #f5f6f8;
          border-radius: 20px;
          color: #777e8a;
          font-size: 9px;
        }

        .total-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          padding: 13px 0;
          border-top: 1px solid #edf0f3;
          border-bottom: 1px solid #edf0f3;
        }

        .total-info span {
          color: #858b96;
          font-size: 10px;
        }

        .total-info strong {
          font-size: 12px;
          color: #23996c;
          text-align: right;
          overflow-wrap: anywhere;
        }

        .expenses-total-card .total-info strong {
          color: #4777bd;
        }

        .total-description {
          margin-top: 12px;
          color: #9298a2;
          font-size: 9px;
          line-height: 1.6;
        }

        .financial-note {
          max-width: 1150px;
          margin: 15px auto 0;
          color: #858b96;
          font-size: 10px;
          line-height: 1.6;
        }

        /* INSIGHTS */

        .insights-section {
          padding: 45px 7%;
          background: #f5f6f8;
          text-align: center;
        }

        .section-heading {
          max-width: 650px;
          margin: 0 auto 30px;
        }

        .section-heading h2 {
          font-size: 27px;
          margin: 10px 0;
        }

        .section-heading h2 span {
          color: #ea652c;
        }

        .section-heading p {
          color: #858b96;
          font-size: 11px;
          line-height: 1.7;
        }

        .insights-grid {
          max-width: 1050px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 17px;
          text-align: left;
        }

        .insight-card {
          position: relative;
          padding: 23px 19px;
          background: white;
          border: 1px solid #eceef2;
          border-radius: 11px;
          transition: .3s;
        }

        .insight-card:hover {
          transform: translateY(-5px);
          border-color: rgba(234,101,44,.35);
          box-shadow: 0 12px 24px rgba(20,28,45,.07);
        }

        .insight-icon {
          width: 44px;
          height: 44px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: #fff0e9;
          font-size: 22px;
          margin-bottom: 16px;
        }

        .insight-number {
          position: absolute;
          top: 18px;
          right: 18px;
          color: #d9dce2;
          font-size: 12px;
          font-weight: bold;
        }

        .insight-card h3 {
          font-size: 14px;
          margin: 0 0 8px;
        }

        .insight-card p {
          color: #858b96;
          font-size: 10px;
          line-height: 1.7;
          margin: 0;
        }

        /* CTA */

        .financial-cta {
          padding: 43px 20px;
          text-align: center;
          color: white;
          background: linear-gradient(120deg, #111827, #202c43);
        }

        .financial-cta h2 {
          font-size: 27px;
          margin: 12px 0;
        }

        .financial-cta h2 span {
          color: #ff986c;
        }

        .financial-cta p {
          max-width: 600px;
          margin: auto;
          color: #c7cdd7;
          font-size: 11px;
          line-height: 1.8;
        }

        /* ANIMATION */

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* TABLET */

        @media(max-width: 1050px) {
          .financial-details-grid {
            grid-template-columns: 1fr 1fr;
          }

          .monthly-card {
            grid-column: 1 / -1;
          }

          .monthly-chart {
            height: 230px;
          }
        }

        @media(max-width: 800px) {
          .summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .profit-summary {
            grid-column: 1 / -1;
          }

          .insights-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 12px;
          }

          .insight-card {
            min-width: 0;
            padding: 16px 13px;
          }

          .insight-card h3 {
            font-size: 12px;
            overflow-wrap: anywhere;
          }

          .insight-card p {
            font-size: 9px;
          }
        }

        /* MOBILE */

        @media(max-width: 600px) {
          .financial-hero {
            min-height: 350px;
            padding: 40px 6%;
            background-position: 60% center;
          }

          .hero-overlay {
            background: rgba(10,16,30,.88);
          }

          .financial-hero h1 {
            font-size: 35px;
          }

          .financial-hero p {
            font-size: 11px;
          }

          .hero-highlights {
            gap: 17px;
            margin-top: 23px;
          }

          .hero-highlights strong {
            font-size: 10px;
          }

          .hero-highlights small {
            font-size: 8px;
          }

          .financial-intro {
            padding: 28px 6%;
          }

          .financial-intro h2 {
            font-size: 22px;
          }

          .financial-intro p {
            font-size: 10px;
          }

          .intro-icon {
            width: 48px;
            height: 48px;
            font-size: 21px;
          }

          .financial-dashboard,
          .insights-section {
            padding: 30px 5%;
          }

          .dashboard-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .dashboard-heading h2 {
            font-size: 21px;
          }

          .year-filter,
          .year-filter select {
            width: 100%;
          }

          /* Annual revenue and expenses side by side. */

          .summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .summary-card {
            min-width: 0;
            padding: 13px 11px;
          }

          .summary-top > span {
            font-size: 8px;
            letter-spacing: .5px;
          }

          .summary-icon {
            width: 30px;
            height: 30px;
            font-size: 16px;
          }

          .summary-card h3 {
            margin: 14px 0 6px;
            font-size: clamp(15px, 4vw, 20px);
          }

          .summary-card p {
            font-size: 10px;
            line-height: 1.4;
          }

          /* Annual net profit full width. */

          .profit-summary {
            grid-column: 1 / -1;
          }

          /* Monthly profits full width.
             Revenue and expenses side by side. */

          .financial-details-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .monthly-card {
            grid-column: 1 / -1;
          }

          .detail-card {
            min-width: 0;
            padding: 13px 10px;
          }

          .detail-heading {
            gap: 5px;
            margin-bottom: 16px;
          }

          .detail-heading h3 {
            font-size: 13px;
            overflow-wrap: anywhere;
          }

          .detail-heading .section-label {
            font-size: 8px;
            letter-spacing: .7px;
          }

          .detail-icon {
            width: 30px;
            height: 30px;
            font-size: 15px;
          }

          .monthly-chart {
            height: 220px;
            gap: 3px;
          }

          .monthly-bar-value {
            font-size: 6px;
          }

          .monthly-bar-label {
            font-size: 7px;
          }

          .total-display {
            padding: 8px 0 13px;
          }

          .total-circle {
            width: 43px;
            height: 43px;
            font-size: 20px;
            margin-bottom: 10px;
          }

          .total-display p {
            font-size: 9px;
            line-height: 1.4;
          }

          .total-display h2 {
            font-size: clamp(13px, 3.5vw, 18px);
          }

          .total-info {
            align-items: flex-start;
            flex-direction: column;
            gap: 5px;
            padding: 9px 0;
          }

          .total-info strong {
            font-size: 10px;
            text-align: left;
          }

          .total-description {
            font-size: 8px;
            line-height: 1.45;
          }

          .section-heading h2 {
            font-size: 22px;
          }

          /* All three insight cards side by side. */

          .insights-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 8px;
          }

          .insight-card {
            min-width: 0;
            padding: 13px 9px;
          }

          .insight-icon {
            width: 32px;
            height: 32px;
            font-size: 17px;
            margin-bottom: 11px;
          }

          .insight-number {
            top: 10px;
            right: 9px;
            font-size: 9px;
          }

          .insight-card h3 {
            font-size: 10px;
            line-height: 1.35;
            overflow-wrap: anywhere;
          }

          .insight-card p {
            font-size: 8px;
            line-height: 1.45;
            overflow-wrap: anywhere;
          }

          .financial-cta {
            padding: 35px 18px;
          }

          .financial-cta h2 {
            font-size: 22px;
          }
        }

        @media(max-width: 340px) {
          .financial-hero h1 {
            font-size: 30px;
          }

          .hero-highlights {
            gap: 11px;
          }

          .monthly-chart {
            gap: 1px;
          }

          .monthly-bar-value {
            font-size: 5px;
          }

          .monthly-bar-label {
            font-size: 6px;
          }

          .summary-card {
            padding: 11px 8px;
          }

          .summary-top > span {
            font-size: 7px;
          }

          .summary-card h3 {
            font-size: 14px;
          }

          .detail-card {
            padding: 11px 8px;
          }

          .detail-heading h3 {
            font-size: 11px;
          }

          .total-display h2 {
            font-size: 12px;
          }

          .insights-grid {
            gap: 5px;
          }

          .insight-card {
            padding: 11px 7px;
          }

          .insight-card h3 {
            font-size: 9px;
          }

          .insight-card p {
            font-size: 7px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .financial-page *,
          .financial-page *::before,
          .financial-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

    </div>
  );
}

export default FinancialAnalysisPage;
