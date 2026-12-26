import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <section className="about-section">
        <div className="about-glow about-glow-one"></div>
        <div className="about-glow about-glow-two"></div>

        <div className="about-container">
          {/* LEFT IMAGE SECTION */}
          <div className="about-image-wrapper">
            <div className="about-image-border">
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/074/237/251/small/mechanic-inspecting-car-engine-with-digital-icons-for-maintenance-service-health-check-and-protection-future-automotive-technology-photo.jpg"
                alt="Professional automobile servicing"
                className="about-main-image"
              />
            </div>

            {/* EXPERIENCE BADGE */}
            <div className="about-experience">
              <h2>10+</h2>
              <p>Years of Excellence</p>
            </div>

            {/* IMAGE INFORMATION */}
            <div className="about-image-label">
              <span>CAR CRAFT</span>
              <p>Professional Care for Every Journey</p>
            </div>

            <div className="about-image-decoration"></div>
          </div>

          {/* RIGHT CONTENT SECTION */}
          <div className="about-content">
            <p className="about-subtitle">
              <span></span> ABOUT CAR CRAFT
            </p>

            <h2>
              Driving Excellence Through
              <span> Expert Car Care.</span>
            </h2>

            <p className="about-description">
              Welcome to Car Craft, your trusted destination for
              professional automobile services. We make vehicle
              maintenance simple, reliable, and convenient.
            </p>

            <p className="about-description">
              From routine maintenance to complex repairs, our platform
              connects customers with skilled specialists and quality
              automotive services. Our goal is to keep every journey
              safe, smooth, and stress-free.
            </p>

            {/* FEATURES */}
            <div className="about-features">
              <div className="about-feature">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Expert Specialists</h4>
                  <p>Skilled professionals for your vehicle.</p>
                </div>
              </div>

              <div className="about-feature">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Quality Services</h4>
                  <p>Reliable care with quality standards.</p>
                </div>
              </div>

              <div className="about-feature">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Customer Satisfaction</h4>
                  <p>Your convenience is our priority.</p>
                </div>
              </div>

              <div className="about-feature">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Smart Booking</h4>
                  <p>Book your vehicle service easily.</p>
                </div>
              </div>
            </div>

            <Link to="/about" className="about-button">
              Explore More <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .about-section {
          position: relative;
          width: 100%;
          padding: 65px 7%;
          background: linear-gradient(135deg, #101827, #151b2b, #20283b);
          overflow: hidden;
          isolation: isolate;
        }

        /* BACKGROUND GLOW */

        .about-glow {
          position: absolute;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.10;
          z-index: -1;
          pointer-events: none;
        }

        .about-glow-one {
          background: #ea652c;
          top: -150px;
          left: -100px;
        }

        .about-glow-two {
          background: #64748b;
          bottom: -150px;
          right: -100px;
        }

        .about-container {
          position: relative;
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 60px;
        }

        /* IMAGE SECTION */

        .about-image-wrapper {
          position: relative;
          padding: 15px 30px 30px 15px;
        }

        .about-image-border {
          position: relative;
          padding: 5px;
          border-radius: 20px;
          background: linear-gradient(
            145deg,
            #ea652c,
            #ea652c 45%,
            #697386
          );
          box-shadow:
            0 20px 55px rgba(0, 0, 0, 0.4),
            0 0 20px rgba(234, 101, 44, 0.08);
        }

        .about-main-image {
          width: 100%;
          height: 440px;
          object-fit: cover;
          border-radius: 16px;
          display: block;
          transition: 0.5s ease;
        }

        .about-image-wrapper:hover .about-main-image {
          transform: scale(1.015);
        }

        /* EXPERIENCE BADGE */

        .about-experience {
          position: absolute;
          top: 0;
          left: 0;
          width: 130px;
          height: 130px;
          background: linear-gradient(145deg, #222c3e, #111827);
          color: white;
          border-radius: 18px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 2px solid rgba(234, 101, 44, 0.75);
          box-shadow:
            0 12px 30px rgba(0, 0, 0, 0.4),
            0 0 18px rgba(234, 101, 44, 0.12);
          z-index: 2;
        }

        .about-experience h2 {
          font-size: 39px;
          margin: 0;
          font-weight: 900;
          color: #ea652c;
        }

        .about-experience p {
          font-size: 10px;
          margin: 5px 0 0;
          font-weight: 700;
          color: #e5e7eb;
        }

        /* IMAGE LABEL */

        .about-image-label {
          position: absolute;
          bottom: 0;
          right: 0;
          background: linear-gradient(
            135deg,
            rgba(20, 29, 44, 0.97),
            rgba(38, 48, 66, 0.96)
          );
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          color: white;
          padding: 17px 25px;
          border-left: 4px solid #ea652c;
          border-radius: 12px;
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.35);
        }

        .about-image-label span {
          color: #ea652c;
          font-size: 16px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .about-image-label p {
          font-size: 11px;
          margin: 5px 0 0;
          color: #e2e8f0;
        }

        /* DECORATIVE SQUARE */

        .about-image-decoration {
          position: absolute;
          width: 90px;
          height: 90px;
          border: 2px solid rgba(234, 101, 44, 0.35);
          border-radius: 15px;
          bottom: 5px;
          left: 0;
          z-index: -1;
        }

        /* CONTENT SECTION */

        .about-content {
          padding: 10px 0;
        }

        .about-subtitle {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #ff8956;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 17px;
        }

        .about-subtitle span {
          width: 28px;
          height: 3px;
          background: #ea652c;
          border-radius: 5px;
          box-shadow: 0 0 10px rgba(234, 101, 44, 0.5);
        }

        .about-content h2 {
          color: #ffffff;
          font-size: clamp(15px, 3vw, 23px);
          line-height: 1.2;
          font-weight: 900;
          margin: 0 0 20px;
        }

        .about-content h2 span {
          display: inline;
          background: linear-gradient(90deg, #ff8956, #ea652c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .about-description {
          color: #b9c0ce;
          font-size: 13px;
          line-height: 1.85;
          margin-bottom: 13px;
        }

        /* FEATURES */

        .about-features {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px;
          margin: 25px 0;
        }

        .about-feature {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          padding: 14px 12px;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 12px;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.075),
            rgba(255, 255, 255, 0.025)
          );
          backdrop-filter: blur(10px);
          transition: 0.3s ease;
        }

        .about-feature:hover {
          transform: translateY(-5px);
          border-color: rgba(234, 101, 44, 0.55);
          background: rgba(234, 101, 44, 0.07);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }

        .feature-icon {
          min-width: 29px;
          height: 29px;
          border-radius: 9px;
          background: #ea652c;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          box-shadow: 0 4px 12px rgba(234, 101, 44, 0.25);
        }

        .about-feature h4 {
          color: #ffffff;
          font-size: 12px;
          margin: 2px 0 6px;
          font-weight: 800;
        }

        .about-feature p {
          color: #aeb6c5;
          font-size: 11px;
          line-height: 1.5;
          margin: 0;
        }

        /* BUTTON */

        .about-button {
          display: inline-flex;
          align-items: center;
          gap: 15px;
          background: linear-gradient(135deg, #ff8956, #ea652c);
          color: white;
          padding: 13px 25px;
          border-radius: 7px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
          transition: 0.3s ease;
          box-shadow: 0 8px 22px rgba(234, 101, 44, 0.2);
        }

        .about-button:hover {
          background: white;
          color: #151b2b;
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(234, 101, 44, 0.25);
        }

        .about-button span {
          font-size: 20px;
          transition: 0.3s;
        }

        .about-button:hover span {
          transform: translateX(5px);
        }

        /* TABLET */

        @media (max-width: 900px) {
          .about-section {
            padding: 55px 6%;
          }

          .about-container {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .about-image-wrapper {
            max-width: 620px;
            margin: auto;
            width: 100%;
          }

          .about-main-image {
            height: 420px;
          }

          .about-content {
            max-width: 700px;
            margin: auto;
          }
        }

        /* MOBILE */

        @media (max-width: 500px) {
          .about-section {
            padding: 35px 5%;
          }

          .about-container {
            gap: 25px;
          }

          /* REDUCED IMAGE HEIGHT */

          .about-image-wrapper {
            padding: 10px 12px 22px 8px;
          }

          .about-image-border {
            padding: 4px;
            border-radius: 14px;
          }

          .about-main-image {
            height: 210px;
            border-radius: 11px;
          }

          .about-experience {
            width: 78px;
            height: 78px;
            border-radius: 11px;
          }

          .about-experience h2 {
            font-size: 25px;
          }

          .about-experience p {
            font-size: 7px;
            margin-top: 3px;
          }

          .about-image-label {
            padding: 9px 12px;
            border-radius: 8px;
            border-left-width: 3px;
          }

          .about-image-label span {
            font-size: 11px;
            letter-spacing: 1px;
          }

          .about-image-label p {
            font-size: 8px;
            margin-top: 3px;
          }

          .about-image-decoration {
            width: 55px;
            height: 55px;
            border-radius: 9px;
          }

          /* CONTENT */

          .about-content {
            padding: 5px 0;
          }

          .about-subtitle {
            font-size: 10px;
            letter-spacing: 1.5px;
            margin-bottom: 12px;
          }

          .about-subtitle span {
            width: 20px;
            height: 2px;
          }

          .about-content h2 {
            font-size: 24px;
            line-height: 1.25;
            margin-bottom: 14px;
          }

          .about-description {
            font-size: 11px;
            line-height: 1.7;
            margin-bottom: 10px;
          }

          /* TWO FEATURES PER ROW */

          .about-features {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
            margin: 17px 0;
          }

          .about-feature {
            min-width: 0;
            padding: 10px 8px;
            gap: 7px;
            border-radius: 9px;
          }

          .feature-icon {
            min-width: 22px;
            width: 22px;
            height: 22px;
            border-radius: 6px;
            font-size: 11px;
          }

          .about-feature h4 {
            font-size: 9px;
            line-height: 1.3;
            margin: 2px 0 4px;
          }

          .about-feature p {
            font-size: 8px;
            line-height: 1.4;
          }

          .about-button {
            padding: 10px 18px;
            font-size: 11px;
            gap: 10px;
          }

          .about-button span {
            font-size: 17px;
          }
        }

        /* VERY SMALL MOBILE SCREENS */

        @media (max-width: 360px) {
          .about-main-image {
            height: 185px;
          }

          .about-content h2 {
            font-size: 22px;
          }

          .about-feature {
            padding: 9px 6px;
            gap: 5px;
          }

          .about-feature h4 {
            font-size: 8px;
          }

          .about-feature p {
            font-size: 7px;
          }

          .feature-icon {
            min-width: 19px;
            width: 19px;
            height: 19px;
            font-size: 10px;
          }
        }

        /* MOBILE LANDSCAPE */

        @media (max-width: 950px) and (orientation: landscape) {
          .about-section {
            padding: 30px 5%;
          }

          .about-container {
            grid-template-columns: 0.9fr 1.1fr;
            gap: 25px;
            align-items: center;
          }

          .about-image-wrapper {
            width: 100%;
            padding: 10px 15px 20px 8px;
          }

          .about-main-image {
            height: 230px;
          }

          .about-experience {
            width: 75px;
            height: 75px;
          }

          .about-experience h2 {
            font-size: 25px;
          }

          .about-experience p {
            font-size: 7px;
          }

          .about-image-label {
            padding: 9px 12px;
          }

          .about-image-label span {
            font-size: 11px;
          }

          .about-image-label p {
            font-size: 8px;
          }

          .about-content h2 {
            font-size: 21px;
            margin-bottom: 12px;
          }

          .about-description {
            font-size: 10px;
            line-height: 1.6;
            margin-bottom: 8px;
          }

          .about-subtitle {
            font-size: 9px;
            margin-bottom: 10px;
          }

          .about-features {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 7px;
            margin: 13px 0;
          }

          .about-feature {
            padding: 8px;
            gap: 6px;
          }

          .feature-icon {
            min-width: 21px;
            width: 21px;
            height: 21px;
            font-size: 10px;
          }

          .about-feature h4 {
            font-size: 8px;
          }

          .about-feature p {
            font-size: 7px;
          }

          .about-button {
            padding: 9px 15px;
            font-size: 10px;
          }
        }
      `}</style>
    </>
  );
}

export default About;