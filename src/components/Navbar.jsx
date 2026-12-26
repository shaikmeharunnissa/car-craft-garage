
import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import carCraftLogo from "../assets/car-craft-circular-logo.jpg";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Success Story", path: "/success-stories" },
    { name: "Careers", path: "/careers" },
    { name: "Financial Analysis", path: "/financial-analysis" },
    { name: "Contact Us", path: "/contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hide WhatsApp floating button while mobile menu is open
  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`wow-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="wow-shell">
          <div className="wow-sweep-track" aria-hidden="true">
            <span className="wow-sweep-line" />
          </div>

          {/* EMBLEM + WORDMARK */}
          <Link to="/" className="wow-brand" onClick={closeMenu}>
            <div className="wow-emblem-stage">
              <div className="wow-emblem-glow" />
              <img
                src={carCraftLogo}
                alt="Car Craft Logo"
                className="wow-emblem-img"
              />
            </div>

            <div className="wow-title-group">
              <div className="wow-title">
                CAR <span>CRAFT</span>
              </div>
              <div className="wow-tagline">A One Stop Garage</div>
            </div>
          </Link>

          {/* NAV LINKS */}
          <nav className="wow-nav" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? "wow-link is-active" : "wow-link"
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className="wow-actions">
            <Link to="/login" className="wow-ghost-btn">
              Login
            </Link>
            <Link to="/get-started" className="wow-cta-btn">
              <span className="wow-cta-shimmer" />
              <span className="wow-cta-label">Get Started</span>
              <span className="wow-cta-arrow">↗</span>
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            className={`wow-burger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* MOBILE OVERLAY MENU */}
      <div
        className={`wow-backdrop ${menuOpen ? "show" : ""}`}
        onClick={closeMenu}
      />

      <aside className={`wow-drawer ${menuOpen ? "open" : ""}`}>
        <div className="wow-drawer-top">
          <Link to="/" className="wow-brand" onClick={closeMenu}>
            <div className="wow-emblem-stage wow-emblem-stage--drawer">
              <div className="wow-emblem-glow" />
              <img
                src={carCraftLogo}
                alt="Car Craft Logo"
                className="wow-emblem-img"
              />
            </div>

            <div className="wow-title">
              CAR <span>CRAFT</span>
            </div>
          </Link>

          <button
            type="button"
            className="wow-close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="wow-drawer-links">
          {navLinks.map((link, idx) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "wow-drawer-link is-active" : "wow-drawer-link"
              }
            >
              <span className="link-index">0{idx + 1}</span>
              <span>{link.name}</span>
            </NavLink>
          ))}
        </div>

        <div className="wow-drawer-actions">
          <Link to="/login" className="wow-ghost-btn" onClick={closeMenu}>
            Login
          </Link>

          <Link
            to="/get-started"
            className="wow-cta-btn"
            onClick={closeMenu}
          >
            <span className="wow-cta-label">Get Started</span>
            <span className="wow-cta-arrow">↗</span>
          </Link>
        </div>
      </aside>

      <style>{`
        .wow-header,
        .wow-header *,
        .wow-drawer,
        .wow-drawer * {
          box-sizing: border-box;
        }

        .wow-header {
          position: sticky;
          top: 8px;
          z-index: 1000;
          padding: 0 12px;
          transition: top 0.25s ease, padding 0.25s ease;
        }

        .wow-header.is-scrolled {
          top: 4px;
          padding: 0 8px;
        }

        .wow-shell {
          position: relative;
          max-width: 1840px;
          margin: 0 auto;
          min-height: 92px;
          padding: 6px 18px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          background:
            radial-gradient(circle at 12% 50%, rgba(14, 13, 13, 0.16), transparent 36%),
            linear-gradient(125deg, rgba(10, 10, 10, 0.95), rgba(8, 12, 22, 0.97));
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          border: 1px solid rgba(10, 10, 10, 0.11);
          box-shadow:
            0 14px 36px rgba(19, 17, 17, 0.42),
            inset 0 1px 0 rgba(16, 15, 15, 0.08);
          overflow: visible;
          transition: min-height 0.25s ease, border-radius 0.25s ease, box-shadow 0.25s ease;
        }

        .wow-header.is-scrolled .wow-shell {
          min-height: 82px;
          border-radius: 14px;
          box-shadow:
            0 18px 44px rgba(0, 0, 0, 0.58),
            0 0 0 1px rgba(234, 101, 44, 0.24);
        }

        .wow-sweep-track {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          overflow: hidden;
          pointer-events: none;
        }

        .wow-sweep-line {
          position: absolute;
          top: 0;
          left: -40%;
          width: 40%;
          height: 2px;
          background: linear-gradient(90deg, transparent, #ff9a5c, #ea652c, transparent);
          animation: wowSweep 6.5s linear infinite;
        }

        @keyframes wowSweep {
          0% { left: -40%; }
          100% { left: 120%; }
        }

        /* LOGO & BRAND */
        .wow-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .wow-emblem-stage {
          position: relative;
          width: 98px;
          height: 98px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: visible;
        }

        .wow-emblem-stage--drawer {
          width: 78px;
          height: 78px;
        }

        .wow-emblem-glow {
          position: absolute;
          inset: 4px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(234, 101, 44, 0.52) 0%, rgba(234, 101, 44, 0) 74%);
          filter: blur(10px);
          transition: transform 0.3s ease, opacity 0.3s ease;
        }

        .wow-emblem-img {
          position: relative;
          width: 100%;
          height: 100%;
          object-fit: contain;
          transform: scale(1.24);
          filter: drop-shadow(0 7px 16px rgba(0, 0, 0, 0.65));
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .wow-brand:hover .wow-emblem-img {
          transform: scale(1.3) rotate(-2deg);
        }

        .wow-brand:hover .wow-emblem-glow {
          transform: scale(1.24);
          opacity: 1;
        }

        .wow-title-group {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .wow-title {
          font-size: 52px;
          font-weight: 900;
          letter-spacing: 2.5px;
          line-height: 1.1;
          color: #f8fafc;
          white-space: nowrap;
        }

        .wow-title span {
          background: linear-gradient(135deg, #ffb07a 0%, #ea652c 55%, #d64612 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .wow-tagline {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          color: #f4f2effc;
        }

        /* NAV LINKS */
        .wow-nav {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 4px 8px;
          border-radius: 12px;
          background: rgba(249, 247, 247, 0.03);
          min-width: 0;
        }

        .wow-link {
          position: relative;
          text-decoration: none;
          color: #cbd5e1;
          font-size: 16.5px;
          font-weight: 600;
          letter-spacing: 0.35px;
          white-space: nowrap;
          padding: 8px 11px;
          border-radius: 9px;
          transition: color 0.2s ease, background 0.2s ease;
        }

        .wow-link:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.06);
        }

        .wow-link.is-active {
          color: #ffffff;
          background: rgba(234, 101, 44, 0.2);
          box-shadow: inset 0 0 0 1px rgba(234, 101, 44, 0.5);
        }

        .wow-link.is-active::after {
          content: "";
          position: absolute;
          left: 20%;
          right: 20%;
          bottom: 3px;
          height: 2px;
          border-radius: 99px;
          background: linear-gradient(90deg, #ff9a5c, #ea652c);
        }

        /* ACTION BUTTONS */
        .wow-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .wow-ghost-btn {
          height: 44px;
          padding: 0 16px;
          border-radius: 10px;
          text-decoration: none;
          color: #e2e8f0;
          font-size: 16px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.14);
          transition: all 0.2s ease;
        }

        .wow-ghost-btn:hover {
          color: #ffffff;
          border-color: rgba(234, 101, 44, 0.65);
          background: rgba(234, 101, 44, 0.12);
        }

        .wow-cta-btn {
          position: relative;
          height: 44px;
          padding: 0 18px;
          border-radius: 10px;
          text-decoration: none;
          color: #ffffff;
          font-size: 16px;
          font-weight: 800;
          letter-spacing: 0.1px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          gap: 6px;
          overflow: hidden;
          background: linear-gradient(135deg, #ff8547 0%, #ea652c 52%, #c94312 100%);
          box-shadow: 0 6px 18px rgba(234, 101, 44, 0.35);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .wow-cta-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 24px rgba(234, 101, 44, 0.5);
        }

        .wow-cta-shimmer {
          position: absolute;
          top: 0;
          left: -120%;
          width: 65%;
          height: 100%;
          background: linear-gradient(
            115deg,
            transparent,
            rgba(255, 255, 255, 0.38),
            transparent
          );
          transition: left 0.55s ease;
        }

        .wow-cta-btn:hover .wow-cta-shimmer {
          left: 140%;
        }

        .wow-cta-label,
        .wow-cta-arrow {
          position: relative;
          z-index: 1;
        }

        .wow-cta-arrow {
          font-size: 17px;
          transition: transform 0.2s ease;
        }

        .wow-cta-btn:hover .wow-cta-arrow {
          transform: translate(2px, -2px);
        }

        /* MOBILE BURGER */
        .wow-burger {
          display: none;
          width: 44px;
          height: 44px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.05);
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          cursor: pointer;
        }

        .wow-burger span {
          width: 20px;
          height: 2px;
          border-radius: 99px;
          background: #ffffff;
          transition: transform 0.25s ease;
        }

        .wow-burger.open span:first-child {
          transform: translateY(3.5px) rotate(45deg);
        }

        .wow-burger.open span:last-child {
          transform: translateY(-3.5px) rotate(-45deg);
        }

        /* DRAWER */
        .wow-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(2, 6, 15, 0.72);
          backdrop-filter: blur(6px);
          z-index: 1100;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.25s ease;
        }

        .wow-backdrop.show {
          opacity: 1;
          pointer-events: auto;
        }

        .wow-drawer {
          position: fixed;
          top: 8px;
          right: 8px;
          bottom: 8px;
          width: min(350px, calc(100vw - 16px));
          border-radius: 18px;
          padding: 18px;
          z-index: 1200;
          display: flex;
          flex-direction: column;
          background: linear-gradient(160deg, #11192b, #080d17);
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65);
          transform: translateX(calc(100% + 16px));
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .wow-drawer.open {
          transform: translateX(0);
        }

        .wow-drawer-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .wow-close {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: rgba(255, 255, 255, 0.05);
          color: #ffffff;
          cursor: pointer;
          flex-shrink: 0;
        }

        .wow-drawer-links {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin: 14px 0;
          flex: 1;
          overflow-y: auto;
        }

        .wow-drawer-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 13px;
          border-radius: 10px;
          text-decoration: none;
          color: #cbd5e1;
          font-size: 19px;
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .wow-drawer-link .link-index {
          font-size: 14px;
          font-weight: 800;
          color: #ea652c;
        }

        .wow-drawer-link:hover,
        .wow-drawer-link.is-active {
          color: #ffffff;
          background: rgba(234, 101, 44, 0.16);
        }

        .wow-drawer-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        /* RESPONSIVE - ORIGINAL TABLET / LAPTOP RULES */
        @media (max-width: 1520px) {
          .wow-nav {
            gap: 6px;
            padding: 4px 6px;
          }

          .wow-link {
            font-size: 14.5px;
            letter-spacing: 0.2px;
            padding: 7px 8px;
          }

          .wow-emblem-stage {
            width: 86px;
            height: 86px;
          }

          .wow-title {
            font-size: 32px;
          }

          .wow-tagline {
            font-size: 10.5px;
          }

          .wow-ghost-btn,
          .wow-cta-btn {
            font-size: 14.5px;
            padding: 0 14px;
          }
        }

        @media (max-width: 1380px) {
          .wow-nav,
          .wow-actions {
            display: none;
          }

          .wow-burger {
            display: flex;
          }

          .wow-shell {
            min-height: 86px;
            padding: 6px 14px;
          }

          .wow-emblem-stage {
            width: 78px;
            height: 78px;
          }
        }

        /* =====================================
           MOBILE PORTRAIT RESPONSIVENESS
        ===================================== */

        @media (max-width: 768px) {
          .wow-header {
            top: 5px;
            padding: 0 7px;
          }

          .wow-shell {
            min-height: 65px;
            padding: 5px 10px;
            border-radius: 12px;
            gap: 8px;
          }

          .wow-header.is-scrolled .wow-shell {
            min-height: 60px;
          }

          .wow-brand {
            gap: 7px;
            min-width: 0;
          }

          .wow-emblem-stage {
            width: 48px;
            height: 48px;
          }

          .wow-title {
            font-size: 21px;
            letter-spacing: 1px;
          }

          .wow-tagline {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .wow-burger {
            width: 38px;
            height: 38px;
            flex-shrink: 0;
          }

          /* MOBILE DRAWER */
          .wow-drawer {
            top: 6px;
            right: 6px;
            bottom: 6px;
            width: min(360px, calc(100vw - 12px));
            padding: 14px;
            border-radius: 14px;
            overflow: hidden;
          }

          .wow-drawer-top {
            gap: 7px;
            padding-bottom: 10px;
          }

          .wow-emblem-stage--drawer {
            width: 48px;
            height: 48px;
          }

          .wow-drawer-top .wow-title {
            font-size: 21px;
            letter-spacing: 1px;
          }

          .wow-close {
            width: 32px;
            height: 32px;
            font-size: 14px;
          }

          .wow-drawer-links {
            gap: 3px;
            margin: 10px 0;
            min-height: 0;
          }

          .wow-drawer-link {
            padding: 9px 10px;
            gap: 9px;
            font-size: 14px;
            border-radius: 8px;
          }

          .wow-drawer-link .link-index {
            font-size: 11px;
          }

          .wow-drawer-actions {
            gap: 7px;
          }

          .wow-drawer-actions .wow-ghost-btn,
          .wow-drawer-actions .wow-cta-btn {
            min-height: 39px;
            height: 39px;
            font-size: 13px;
            padding: 0 12px;
          }

          /* HIDE WHATSAPP WHEN MENU IS OPEN */
          .menu-open .whatsapp-chat-button {
            opacity: 0 !important;
            pointer-events: none !important;
          }
        }

        /* =====================================
           SMALL MOBILE SCREENS
        ===================================== */

        @media (max-width: 480px) {
          .wow-shell {
            min-height: 58px;
            padding: 5px 8px;
          }

          .wow-emblem-stage {
            width: 42px;
            height: 42px;
          }

          .wow-title {
            font-size: 18px;
            letter-spacing: 0.7px;
          }

          .wow-tagline {
            font-size: 7px;
            letter-spacing: 0.7px;
          }

          .wow-burger {
            width: 35px;
            height: 35px;
          }

          .wow-drawer {
            padding: 12px;
          }

          .wow-emblem-stage--drawer {
            width: 42px;
            height: 42px;
          }

          .wow-drawer-top .wow-title {
            font-size: 18px;
          }

          .wow-drawer-link {
            font-size: 13px;
            padding: 8px;
          }
        }

        /* =====================================
           MOBILE LANDSCAPE RESPONSIVENESS
        ===================================== */

        @media (max-width: 950px) and (orientation: landscape) {
          .wow-header {
            top: 3px;
            padding: 0 6px;
          }

          .wow-shell {
            min-height: 52px;
            padding: 4px 9px;
          }

          .wow-header.is-scrolled .wow-shell {
            min-height: 48px;
          }

          .wow-emblem-stage {
            width: 38px;
            height: 38px;
          }

          .wow-title {
            font-size: 17px;
            letter-spacing: 0.7px;
          }

          .wow-tagline {
            font-size: 7px;
          }

          .wow-burger {
            width: 34px;
            height: 34px;
          }

          .wow-drawer {
            top: 5px;
            bottom: 5px;
            width: min(380px, 75vw);
            padding: 10px 14px;
          }

          .wow-drawer-top {
            padding-bottom: 7px;
          }

          .wow-emblem-stage--drawer {
            width: 36px;
            height: 36px;
          }

          .wow-drawer-top .wow-title {
            font-size: 17px;
          }

          .wow-drawer-links {
            margin: 6px 0;
            gap: 1px;
          }

          .wow-drawer-link {
            font-size: 12px;
            padding: 6px 9px;
          }

          .wow-drawer-actions {
            gap: 5px;
          }

          .wow-drawer-actions .wow-ghost-btn,
          .wow-drawer-actions .wow-cta-btn {
            min-height: 34px;
            height: 34px;
            font-size: 12px;
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;
