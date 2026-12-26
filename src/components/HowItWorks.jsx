import React from "react";
import { Link } from "react-router-dom";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "📅",
      title: "Book Your Service",
      description: "Choose your vehicle and schedule your service."
    },
    {
      number: "02",
      icon: "🚪",
      title: "Doorstep Pickup",
      description: "Doorstep pickup available right from your location."
    },
    {
      number: "03",
      icon: "🔍",
      title: "Vehicle Inspection",
      description: "Our experts inspect your vehicle carefully."
    },
    {
      number: "04",
      icon: "🔧",
      title: "Expert Servicing",
      description: "Get professional service from skilled technicians."
    },
    {
      number: "05",
      icon: "🚘",
      title: "Ready to Drive",
      description: "Collect your vehicle and enjoy a smooth drive."
    }
  ];

  return (
    <section className="how-section">
      <style>{`
        .how-section {
          padding: 35px 6%;
          background: linear-gradient(135deg, #1A2131, #171D2D);
          font-family: Arial, sans-serif;
          overflow: hidden;
        }

        .how-container {
          max-width: 1280px;
          margin: auto;
        }

        .how-heading {
          text-align: center;
          margin-bottom: 35px;
        }

        .how-heading span {
          color: #ea652c;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .how-heading h2 {
          color: #ffffff;
          font-size: 30px;
          margin: 7px 0;
        }

        .how-heading h2 strong {
          color: #ea652c;
        }

        .how-heading p {
          color: #c0c4ce;
          font-size: 14px;
          margin: 0;
        }

        /* DESKTOP PROCESS */

        .how-process {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          position: relative;
        }

        .how-process::before {
          content: "";
          position: absolute;
          top: 50px;
          left: 10%;
          width: 80%;
          height: 3px;
          background: linear-gradient(
            to right,
            #71351e,
            #ea652c,
            #71351e
          );
        }

        .how-item {
          width: 19%;
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .how-circle {
          width: 100px;
          height: 100px;
          margin: 0 auto 17px;
          border-radius: 50%;
          background: #232B3D;
          border: 3px solid #ea652c;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          box-shadow: 0 5px 18px rgba(234,101,44,0.15);
          transition: 0.35s ease;
        }

        .how-circle::before {
          content: "";
          position: absolute;
          inset: 6px;
          border: 1px dashed #a94d2a;
          border-radius: 50%;
        }

        .how-item:hover .how-circle {
          background: #ea652c;
          transform: translateY(-7px) rotate(5deg);
          box-shadow: 0 10px 25px rgba(234,101,44,0.3);
        }

        .how-icon {
          font-size: 32px;
          transition: 0.3s;
        }

        .how-item:hover .how-icon {
          transform: scale(1.15);
        }

        .how-number {
          position: absolute;
          top: -5px;
          right: -4px;
          width: 29px;
          height: 29px;
          background: #ea652c;
          color: white;
          border: 3px solid #1A2131;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 10px;
          font-weight: bold;
        }

        .how-item h3 {
          font-size: 15px;
          color: #ffffff;
          margin: 0 0 8px;
        }

        .how-item p {
          color: #c0c4ce;
          font-size: 12px;
          line-height: 1.7;
          max-width: 210px;
          margin: auto;
        }

        /* BOTTOM CTA */

        .how-bottom {
          text-align: center;
          margin-top: 28px;
        }

        .how-bottom p {
          display: inline-block;
          color: #d0d3dc;
          font-size: 13px;
          margin: 0 12px 0 0;
        }

        .how-btn {
          display: inline-block;
          background: #ea652c;
          color: white;
          padding: 10px 19px;
          border-radius: 6px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          transition: 0.3s;
        }

        .how-btn:hover {
          background: #ffffff;
          color: #151b2b;
          transform: translateY(-2px);
        }

        /* TABLET */

        @media(max-width: 960px) {
          .how-process {
            flex-wrap: wrap;
            justify-content: center;
            gap: 24px 16px;
          }

          .how-process::before {
            display: none;
          }

          .how-item {
            width: 31%;
          }
        }

        /* MOBILE DESIGN */

        @media(max-width: 620px) {
          .how-section {
            padding: 38px 5%;
          }

          .how-heading {
            margin-bottom: 25px;
          }

          .how-heading > span {
            font-size: 10px;
            letter-spacing: 1.5px;
          }

          .how-heading h2 {
            font-size: 25px;
          }

          .how-heading p {
            font-size: 11px;
            line-height: 1.6;
            max-width: 300px;
            margin: auto;
          }

          /* TWO CARDS PER ROW */

          .how-process {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 13px;
            align-items: stretch;
          }

          .how-process::before {
            display: none;
          }

          .how-item {
            width: 100%;
            min-width: 0;
            padding: 17px 10px 15px;
            background: linear-gradient(
              145deg,
              rgba(255,255,255,0.09),
              rgba(255,255,255,0.035)
            );
            border: 1px solid rgba(255,255,255,0.12);
            border-radius: 13px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            transition: 0.3s ease;
          }

          .how-item:active {
            border-color: #ea652c;
            transform: translateY(-2px);
          }

          /* LAST CARD CENTERED */

          .how-item:last-child {
            grid-column: 1 / -1;
            width: calc(50% - 7px);
            justify-self: center;
          }

          .how-circle {
            width: 65px;
            height: 65px;
            margin: 0 auto 13px;
            border-width: 2px;
            flex-shrink: 0;
          }

          .how-circle::before {
            inset: 4px;
          }

          .how-icon {
            font-size: 23px;
          }

          .how-number {
            width: 23px;
            height: 23px;
            top: -5px;
            right: -5px;
            font-size: 9px;
            border-width: 2px;
          }

          .how-item h3 {
            font-size: 12px;
            line-height: 1.4;
            margin: 0 0 6px;
          }

          .how-item p {
            font-size: 10px;
            line-height: 1.55;
            padding: 0;
            max-width: 180px;
          }

          /* BOTTOM CTA */

          .how-bottom {
            margin-top: 24px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 13px;
          }

          .how-bottom p {
            font-size: 11px;
            line-height: 1.5;
            margin: 0;
          }

          .how-btn {
            width: 100%;
            max-width: 280px;
            box-sizing: border-box;
            text-align: center;
            padding: 12px 18px;
            font-size: 12px;
          }
        }

        /* SMALL MOBILE */

        @media(max-width: 380px) {
          .how-section {
            padding: 30px 4%;
          }

          .how-process {
            gap: 10px;
          }

          .how-item {
            padding: 14px 8px 12px;
          }

          .how-circle {
            width: 56px;
            height: 56px;
          }

          .how-icon {
            font-size: 20px;
          }

          .how-item h3 {
            font-size: 11px;
          }

          .how-item p {
            font-size: 9px;
          }

          .how-heading h2 {
            font-size: 23px;
          }
        }

        /* MOBILE LANDSCAPE */

        @media(max-width: 950px) and (orientation: landscape) {
          .how-section {
            padding: 28px 5%;
          }

          .how-heading {
            margin-bottom: 22px;
          }

          .how-heading h2 {
            font-size: 25px;
          }

          .how-process {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
          }

          .how-process::before {
            display: none;
          }

          .how-item {
            width: 100%;
          }

          .how-item:last-child {
            grid-column: auto;
            width: 100%;
          }

          .how-circle {
            width: 65px;
            height: 65px;
          }

          .how-icon {
            font-size: 23px;
          }

          .how-item h3 {
            font-size: 12px;
          }

          .how-item p {
            font-size: 10px;
          }

          .how-bottom {
            margin-top: 20px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .how-circle,
          .how-icon,
          .how-item {
            transition: none;
          }
        }
      `}</style>

      <div className="how-container">
        <div className="how-heading">
          <span>OUR PROCESS</span>
          <h2>How It <strong>Works</strong></h2>
          <p>
            Five simple steps to keep your vehicle in perfect condition.
          </p>
        </div>

        <div className="how-process">
          {steps.map((step) => (
            <div className="how-item" key={step.number}>
              <div className="how-circle">
                <span className="how-icon">{step.icon}</span>
                <span className="how-number">{step.number}</span>
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>

        <div className="how-bottom">
          <p>
            Experience hassle-free car servicing with Car Craft.
          </p>

          <Link to="/get-started" className="how-btn">
            Get Started →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;