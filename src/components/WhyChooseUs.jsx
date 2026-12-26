import React from "react";
import { Link } from "react-router-dom";

function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: "🔧",
      title: "Expert Technicians",
      description:
        "Our skilled automotive specialists provide professional care and reliable solutions for your vehicle.",
      color: "#ff784e",
    },
    {
      id: 2,
      icon: "💰",
      title: "Transparent Pricing",
      description:
        "Get clear service estimates with no hidden charges or unexpected expenses.",
      color: "#f5b942",
    },
    {
      id: 3,
      icon: "⚡",
      title: "Quick Service",
      description:
        "We value your time and work efficiently to get your vehicle back on the road.",
      color: "#38bdf8",
    },
    {
      id: 4,
      icon: "🛡️",
      title: "Quality Assurance",
      description:
        "We focus on quality workmanship and dependable automotive service.",
      color: "#4ade80",
    },
    {
      id: 5,
      icon: "📱",
      title: "Easy Online Booking",
      description:
        "Book your vehicle service conveniently through our simple online platform.",
      color: "#c084fc",
    },
    {
      id: 6,
      icon: "🤝",
      title: "Customer Support",
      description:
        "Our support team is here to help you throughout your service journey.",
      color: "#fb82b5",
    },
  ];

  return (
    <section className="why-section">
      <div className="why-glow why-glow-one"></div>
      <div className="why-glow why-glow-two"></div>

      <div className="why-container">
        {/* HEADING */}
        <div className="why-heading">
          <div className="why-subtitle">
            <span></span>
            WHY CHOOSE CAR CRAFT
            <span></span>
          </div>

          <h2>
            Why Drivers <span>Trust Us</span>
          </h2>

          <p>
            More than just car servicing. We deliver convenience,
            quality, and complete peace of mind for every journey.
          </p>
        </div>

        {/* FEATURE CARDS */}
        <div className="why-grid">
          {features.map((feature) => (
            <div
              className="why-card"
              key={feature.id}
              style={{ "--feature-color": feature.color }}
            >
              <div className="why-card-top">
                <div className="why-icon-box">
                  <span>{feature.icon}</span>
                </div>

                <span className="why-card-number">
                  0{feature.id}
                </span>
              </div>

              <div className="why-card-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>

              <div className="why-card-bottom">
                <span>CAR CRAFT ADVANTAGE</span>
                <div className="why-card-arrow">↗</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA BANNER */}
        <div className="why-banner">
          <div className="why-banner-glow"></div>

          <div className="why-banner-content">
            <div className="why-banner-tag">
              <span></span>
              YOUR CAR DESERVES THE BEST
            </div>

            <h3>
              Give Your Car the Care <span>It Deserves.</span>
            </h3>

            <p>
              Experience professional automotive care with Car Craft.
              Your journey starts with us.
            </p>
          </div>

          <Link to="/services" className="why-banner-button">
            Explore Our Services
            <span>→</span>
          </Link>

          <div className="why-banner-decoration">
            CAR CRAFT
          </div>
        </div>
      </div>

      <style>{`
        .why-section {
          position: relative;
          width: 100%;
          padding: 55px 5%;
          overflow: hidden;
          background: linear-gradient(
            125deg,
            #111827 0%,
            #151b2b 50%,
            #202438 100%
          );
          font-family: Arial, sans-serif;
        }

        .why-container {
          max-width: 1450px;
          margin: auto;
          position: relative;
          z-index: 2;
        }

        /* BACKGROUND GLOW */

        .why-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(95px);
          pointer-events: none;
          opacity: 0.2;
        }

        .why-glow-one {
          width: 320px;
          height: 320px;
          background: #ea652c;
          top: -130px;
          left: -100px;
        }

        .why-glow-two {
          width: 350px;
          height: 350px;
          background: #7137bd;
          bottom: -170px;
          right: -100px;
        }

        /* HEADING */

        .why-heading {
          max-width: 680px;
          margin: 0 auto 38px;
          text-align: center;
        }

        .why-subtitle {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: #ff956c;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 12px;
        }

        .why-subtitle span {
          width: 25px;
          height: 2px;
          background: #ea652c;
          box-shadow: 0 0 10px #ea652c;
        }

        .why-heading h2 {
          color: #ffffff;
          font-size: clamp(18px, 3vw, 29px);
          font-weight: 900;
          margin: 0 0 12px;
        }

        .why-heading h2 span {
          color: #ff7945;
        }

        .why-heading > p {
          color: #b7bdcb;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        /* FEATURE GRID */

        .why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 19px;
        }

        /* FEATURE CARD */

        .why-card {
          position: relative;
          overflow: hidden;
          min-width: 0;
          min-height: 235px;
          padding: 21px 19px 17px;
          display: flex;
          flex-direction: column;
          background: linear-gradient(
            145deg,
            rgba(255,255,255,0.12),
            rgba(255,255,255,0.045)
          );
          border: 1px solid rgba(255,255,255,0.13);
          border-radius: 17px;
          backdrop-filter: blur(12px);
          transition: 0.35s ease;
        }

        .why-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: var(--feature-color);
          box-shadow: 0 0 15px var(--feature-color);
          transform: scaleX(0);
          transform-origin: left;
          transition: 0.35s ease;
        }

        .why-card::after {
          content: "";
          position: absolute;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: var(--feature-color);
          opacity: 0.07;
          filter: blur(40px);
          right: -45px;
          top: 35px;
          transition: 0.35s ease;
          pointer-events: none;
        }

        .why-card:hover {
          transform: translateY(-9px);
          border-color: var(--feature-color);
          box-shadow: 0 15px 35px rgba(0,0,0,0.25);
          background: linear-gradient(
            145deg,
            rgba(255,255,255,0.17),
            rgba(255,255,255,0.07)
          );
        }

        .why-card:hover::before {
          transform: scaleX(1);
        }

        .why-card:hover::after {
          opacity: 0.22;
          transform: scale(1.4);
        }

        /* CARD TOP */

        .why-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 21px;
          position: relative;
          z-index: 1;
        }

        .why-icon-box {
          width: 54px;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: color-mix(
            in srgb,
            var(--feature-color) 16%,
            transparent
          );
          border: 1px solid color-mix(
            in srgb,
            var(--feature-color) 35%,
            transparent
          );
          transition: 0.35s ease;
        }

        .why-icon-box span {
          font-size: 26px;
          transition: 0.35s ease;
        }

        .why-card:hover .why-icon-box {
          background: var(--feature-color);
          transform: rotate(-6deg) scale(1.05);
          box-shadow: 0 0 22px color-mix(
            in srgb,
            var(--feature-color) 40%,
            transparent
          );
        }

        .why-card:hover .why-icon-box span {
          transform: scale(1.12);
        }

        .why-card-number {
          color: rgba(255,255,255,0.3);
          font-size: 34px;
          font-weight: 900;
          transition: 0.3s;
        }

        .why-card:hover .why-card-number {
          color: var(--feature-color);
        }

        /* CARD CONTENT */

        .why-card-content {
          flex: 1;
          position: relative;
          z-index: 1;
        }

        .why-card h3 {
          color: #ffffff;
          font-size: 15px;
          font-weight: 800;
          margin: 0 0 10px;
          transition: 0.3s;
        }

        .why-card:hover h3 {
          color: var(--feature-color);
        }

        .why-card p {
          color: #b7bdcb;
          font-size: 12px;
          line-height: 1.75;
          margin: 0;
        }

        /* CARD BOTTOM */

        .why-card-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(255,255,255,0.12);
          padding-top: 13px;
          margin-top: 17px;
          position: relative;
          z-index: 1;
        }

        .why-card-bottom > span {
          color: #9ca3af;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .why-card-arrow {
          width: 27px;
          height: 27px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: color-mix(
            in srgb,
            var(--feature-color) 16%,
            transparent
          );
          color: var(--feature-color);
          border-radius: 50%;
          font-size: 16px;
          transition: 0.3s;
        }

        .why-card:hover .why-card-arrow {
          background: var(--feature-color);
          color: #151b2b;
          transform: rotate(45deg);
        }

        /* CTA BANNER */

        .why-banner {
          position: relative;
          margin-top: 32px;
          padding: 28px 35px;
          background: linear-gradient(
            110deg,
            #252b3e,
            #151b2b 65%,
            #292337
          );
          border: 1px solid rgba(255,255,255,0.13);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          overflow: hidden;
        }

        .why-banner-glow {
          position: absolute;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          background: #ea652c;
          opacity: 0.14;
          filter: blur(65px);
          right: 25%;
          top: -130px;
          pointer-events: none;
        }

        .why-banner-content {
          position: relative;
          z-index: 2;
        }

        .why-banner-tag {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #ffad85;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin-bottom: 10px;
        }

        .why-banner-tag span {
          width: 7px;
          height: 7px;
          background: #ea652c;
          border-radius: 50%;
          box-shadow: 0 0 10px #ea652c;
        }

        .why-banner h3 {
          color: white;
          font-size: 22px;
          font-weight: 800;
          margin: 0 0 8px;
        }

        .why-banner h3 span {
          color: #ff7945;
        }

        .why-banner p {
          color: #c2c4cb;
          font-size: 12px;
          line-height: 1.6;
          margin: 0;
        }

        .why-banner-button {
          position: relative;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 15px;
          padding: 13px 20px;
          background: linear-gradient(135deg, #ea652c, #ff8a4c);
          color: white;
          text-decoration: none;
          border-radius: 7px;
          font-size: 12px;
          font-weight: 800;
          white-space: nowrap;
          box-shadow: 0 7px 22px rgba(234,101,44,0.25);
          transition: 0.3s;
        }

        .why-banner-button:hover {
          background: white;
          color: #ea652c;
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(234,101,44,0.35);
        }

        .why-banner-button span {
          font-size: 18px;
        }

        .why-banner-decoration {
          position: absolute;
          right: 15%;
          bottom: -25px;
          color: rgba(255,255,255,0.035);
          font-size: 75px;
          font-weight: 900;
          pointer-events: none;
        }

        /* TABLET */

        @media (max-width: 1050px) {
          .why-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* MOBILE - TWO CARDS PER ROW */

        @media (max-width: 600px) {
          .why-section {
            padding: 35px 4%;
          }

          .why-heading {
            margin-bottom: 24px;
          }

          .why-subtitle {
            font-size: 9px;
            gap: 7px;
            letter-spacing: 1.3px;
          }

          .why-subtitle span {
            width: 18px;
          }

          .why-heading h2 {
            font-size: 23px;
          }

          .why-heading > p {
            font-size: 11px;
            line-height: 1.6;
          }

          .why-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .why-card {
            min-height: 0;
            padding: 14px 11px 12px;
            border-radius: 12px;
          }

          .why-card-top {
            margin-bottom: 13px;
          }

          .why-icon-box {
            width: 38px;
            height: 38px;
            border-radius: 10px;
          }

          .why-icon-box span {
            font-size: 19px;
          }

          .why-card-number {
            font-size: 23px;
          }

          .why-card h3 {
            font-size: 12px;
            line-height: 1.4;
            margin-bottom: 7px;
          }

          .why-card p {
            font-size: 10px;
            line-height: 1.55;
          }

          .why-card-bottom {
            padding-top: 9px;
            margin-top: 12px;
          }

          .why-card-bottom > span {
            font-size: 7px;
            letter-spacing: 0.5px;
          }

          .why-card-arrow {
            width: 21px;
            height: 21px;
            font-size: 13px;
            flex-shrink: 0;
          }

          .why-banner {
            flex-direction: column;
            align-items: flex-start;
            padding: 20px 16px;
            margin-top: 22px;
            gap: 16px;
          }

          .why-banner-tag {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .why-banner h3 {
            font-size: 17px;
            line-height: 1.4;
          }

          .why-banner p {
            font-size: 10px;
          }

          .why-banner-button {
            width: 100%;
            justify-content: center;
            padding: 11px 14px;
            font-size: 11px;
          }

          .why-banner-decoration {
            font-size: 40px;
            right: 5%;
          }
        }

        /* VERY SMALL MOBILE */

        @media (max-width: 360px) {
          .why-grid {
            gap: 9px;
          }

          .why-card {
            padding: 12px 9px 10px;
          }

          .why-card h3 {
            font-size: 11px;
          }

          .why-card p {
            font-size: 9px;
          }

          .why-card-bottom > span {
            font-size: 6px;
          }

          .why-heading h2 {
            font-size: 21px;
          }
        }

        /* MOBILE LANDSCAPE */

        @media (max-width: 950px) and (orientation: landscape) {
          .why-section {
            padding: 30px 4%;
          }

          .why-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .why-card {
            min-height: 0;
            padding: 15px;
          }

          .why-card h3 {
            font-size: 13px;
          }

          .why-card p {
            font-size: 10px;
          }

          .why-banner {
            padding: 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .why-card,
          .why-card::before,
          .why-card::after,
          .why-icon-box,
          .why-icon-box span,
          .why-banner-button {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

export default WhyChooseUs;