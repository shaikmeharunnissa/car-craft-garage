
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow"></div>

      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <h2>CAR <span>CRAFT</span></h2>

          <div className="brand-line"></div>

          <p>
            Your trusted partner for reliable car maintenance and repair.
            Quality service, expert care and smoother journeys.
          </p>

          <div className="footer-social">
            <a href="https://www.facebook.com/share/1GvxpJ6Vwv/" target="_blank" rel="noreferrer">f</a>

            <a href="https://www.instagram.com/carcraft.garage?lqvp=ZXV1dDRnanhkcHNp" target="_blank" rel="noreferrer">◎</a>

            <a
              href="https://youtube.com/@car_craftgarage?si=S473za0NKvdMGDth"
              target="_blank"
              rel="noreferrer"
            >
              Y
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/success-stories">Success Stories</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* SERVICES */}
        <div className="footer-column">
          <h3>Our Services</h3>
          <Link to="/services">General Car Service</Link>
          <Link to="/services">Engine Repair</Link>
          <Link to="/services">Car Washing</Link>
          <Link to="/services">AC Service</Link>
          <Link to="/services">Brake & Suspension</Link>
          <Link to="/services">Car Diagnostics</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-column footer-contact">
          <h3>Contact Us</h3>

          {/* LOCATION */}
          <p>
            <span>📍</span>
            <a
              href="https://maps.app.goo.gl/4x8vc4ZBok1u8TAB6"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-location"
            >
              View Our Location
            </a>
          </p>

          {/* CLICKABLE PHONE NUMBER */}
          <p>
            <span>📞</span>
            <a
              href="tel:+917396261799"
              className="footer-contact-link"
            >
              +91 73962 61799
            </a>
          </p>

          {/* CLICKABLE EMAIL */}
          <p>
            <span>✉</span>
            <a
              href="mailto:carcraftgarage.services@gmail.com"
              className="footer-contact-link"
            >
              carcraftgarage.services@gmail.com
            </a>
          </p>

          {/* WORKING HOURS */}
          <p>
            <span>◷</span>
            Mon - Sun: 9 AM - 9 PM
          </p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} <strong>Car Craft.</strong> All Rights Reserved.
        </p>

        <div className="footer-legal">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <span>|</span>
          <Link to="/terms">Terms & Conditions</Link>
        </div>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </div>

      <style>{`

        .footer {
          position: relative;
          overflow: hidden;
          background: linear-gradient(120deg, #101625, #19243a, #111827);
          color: white;
          padding: 35px 7% 0;
          font-family: Arial, sans-serif;
        }

        .footer * {
          box-sizing: border-box;
        }

        .footer-glow {
          position: absolute;
          width: 230px;
          height: 150px;
          top: -100px;
          left: 15%;
          background: rgba(234,101,44,.2);
          filter: blur(80px);
          pointer-events: none;
        }

        .footer-container {
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.25fr;
          gap: 28px;
          padding-bottom: 25px;
        }

        /* BRAND */

        .footer-brand h2 {
          font-size: 23px;
          font-weight: 900;
          letter-spacing: 1.5px;
          margin: 0 0 9px;
        }

        .footer-brand h2 span {
          color: #ea652c;
        }

        .brand-line {
          width: 38px;
          height: 3px;
          border-radius: 5px;
          background: #ea652c;
          margin-bottom: 11px;
        }

        .footer-brand p {
          max-width: 280px;
          color: #aeb8c9;
          font-size: 11px;
          line-height: 1.7;
          margin: 0 0 15px;
        }

        /* SOCIAL */

        .footer-social {
          display: flex;
          gap: 8px;
        }

        .footer-social a {
          width: 29px;
          height: 29px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 50%;
          background: rgba(255,255,255,.06);
          color: white;
          font-size: 11px;
          font-weight: bold;
          text-decoration: none;
          transition: .3s;
        }

        .footer-social a:hover {
          background: #ea652c;
          border-color: #ea652c;
          transform: translateY(-3px);
          box-shadow: 0 4px 12px rgba(234,101,44,.3);
        }

        /* COLUMNS */

        .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 9px;
          min-width: 0;
        }

        .footer-column h3 {
          position: relative;
          font-size: 13px;
          margin: 0 0 7px;
          padding-bottom: 9px;
        }

        .footer-column h3::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 29px;
          height: 2px;
          background: #ea652c;
          border-radius: 5px;
          transition: .3s;
        }

        .footer-column:hover h3::after {
          width: 48px;
        }

        .footer-column > a {
          color: #aeb8c9;
          font-size: 11px;
          text-decoration: none;
          transition: .25s;
        }

        .footer-column > a:hover {
          color: #ff8958;
          transform: translateX(4px);
        }

        /* CONTACT */

        .footer-contact p {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          color: #aeb8c9;
          font-size: 10px;
          line-height: 1.6;
          margin: 0;
          overflow-wrap: anywhere;
          min-width: 0;
        }

        .footer-contact p span {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 5px;
          background: rgba(234,101,44,.14);
          color: #ff8958;
          font-size: 11px;
        }

        /* GOOGLE MAPS LOCATION */

        .footer-location {
          color: #aeb8c9;
          font-size: 10px;
          text-decoration: none;
          transition: .3s;
        }

        .footer-location:hover {
          color: #ff8958;
          text-decoration: underline;
        }

        /* CLICKABLE PHONE AND EMAIL */

        .footer-contact-link {
          color: #aeb8c9;
          font-size: 10px;
          text-decoration: none;
          overflow-wrap: anywhere;
          transition: .3s;
        }

        .footer-contact-link:hover {
          color: #ff8958;
          text-decoration: underline;
        }

        /* BOTTOM */

        .footer-bottom {
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: auto;
          min-height: 48px;
          border-top: 1px solid rgba(255,255,255,.12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .footer-bottom p {
          color: #9ca8ba;
          font-size: 10px;
          margin: 0;
        }

        .footer-bottom strong {
          color: white;
        }

        .footer-legal {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .footer-legal a {
          color: #9ca8ba;
          font-size: 10px;
          text-decoration: none;
          transition: .3s;
        }

        .footer-legal a:hover {
          color: #ea652c;
        }

        .footer-legal span {
          color: #526078;
          font-size: 10px;
        }

        .back-top {
          width: 27px;
          height: 27px;
          border: 1px solid rgba(234,101,44,.5);
          border-radius: 6px;
          background: rgba(234,101,44,.12);
          color: #ff8958;
          font-size: 16px;
          cursor: pointer;
          transition: .3s;
          flex-shrink: 0;
        }

        .back-top:hover {
          background: #ea652c;
          color: white;
          transform: translateY(-3px);
        }

        /* TABLET */

        @media(max-width: 950px) {
          .footer-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 25px 35px;
          }
        }

        /* MOBILE PORTRAIT */

        @media(max-width: 600px) {
          .footer {
            padding: 25px 5% 0;
          }

          .footer-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 22px 14px;
            padding-bottom: 20px;
          }

          .footer-brand {
            grid-column: 1 / -1;
          }

          .footer-brand h2 {
            font-size: 21px;
          }

          .footer-brand p {
            max-width: 100%;
            font-size: 10px;
            line-height: 1.6;
            margin-bottom: 12px;
          }

          .footer-social a {
            width: 27px;
            height: 27px;
          }

          .footer-column {
            gap: 8px;
          }

          .footer-column h3 {
            font-size: 11px;
            margin-bottom: 5px;
            padding-bottom: 7px;
          }

          .footer-column > a {
            font-size: 9px;
            line-height: 1.5;
          }

          .footer-contact p {
            font-size: 9px;
            line-height: 1.5;
            gap: 6px;
          }

          .footer-contact p span {
            width: 18px;
            height: 18px;
            font-size: 10px;
          }

          .footer-location,
          .footer-contact-link {
            font-size: 9px;
            line-height: 1.5;
            overflow-wrap: anywhere;
          }

          .footer-bottom {
            min-height: auto;
            flex-wrap: wrap;
            justify-content: center;
            padding: 13px 0;
            text-align: center;
            gap: 10px;
          }

          .footer-bottom p {
            width: 100%;
            font-size: 9px;
            line-height: 1.5;
          }

          .footer-legal {
            gap: 7px;
            justify-content: center;
            flex-wrap: wrap;
          }

          .footer-legal a,
          .footer-legal span {
            font-size: 9px;
          }

          .back-top {
            width: 25px;
            height: 25px;
          }
        }

        /* EXTRA SMALL MOBILE */

        @media(max-width: 350px) {
          .footer {
            padding-left: 4%;
            padding-right: 4%;
          }

          .footer-container {
            grid-template-columns: 1fr;
            gap: 19px;
          }

          .footer-brand {
            grid-column: auto;
          }

          .footer-brand p {
            max-width: 100%;
          }

          .footer-column h3 {
            font-size: 12px;
          }

          .footer-column > a,
          .footer-contact p,
          .footer-location,
          .footer-contact-link {
            font-size: 10px;
          }
        }

        /* MOBILE LANDSCAPE */

        @media(max-width: 950px) and (orientation: landscape) {
          .footer {
            padding: 22px 5% 0;
          }

          .footer-container {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 16px;
            padding-bottom: 18px;
          }

          .footer-brand {
            grid-column: auto;
          }

          .footer-brand h2 {
            font-size: 19px;
          }

          .footer-brand p {
            font-size: 9px;
            line-height: 1.5;
          }

          .footer-column {
            gap: 7px;
          }

          .footer-column h3 {
            font-size: 11px;
          }

          .footer-column > a {
            font-size: 9px;
          }

          .footer-contact p,
          .footer-location,
          .footer-contact-link {
            font-size: 9px;
          }

          .footer-bottom {
            min-height: 42px;
          }
        }

        /* SHORT LANDSCAPE SCREENS */

        @media(max-width: 950px) and (orientation: landscape) and (max-height: 500px) {
          .footer {
            padding-top: 17px;
          }

          .footer-container {
            gap: 12px;
            padding-bottom: 13px;
          }

          .footer-brand h2 {
            font-size: 17px;
          }

          .footer-brand p {
            font-size: 8px;
          }

          .footer-column {
            gap: 5px;
          }

          .footer-column h3 {
            font-size: 10px;
            margin-bottom: 4px;
          }

          .footer-column > a,
          .footer-contact p,
          .footer-location,
          .footer-contact-link {
            font-size: 8px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .footer *,
          .footer *::before,
          .footer *::after {
            transition: none !important;
          }
        }

      `}</style>
    </footer>
  );
}

export default Footer;
