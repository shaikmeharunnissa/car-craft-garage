import React from "react";
import { Link } from "react-router-dom";
import carVideo from "../assets/car-background.mp4";

function Hero() {
  return (
    <section className="hero-section">
      {/* BACKGROUND DECORATION */}
      <div className="hero-glow"></div>
      <div className="hero-pattern"></div>

      <div className="hero-container">
        {/* LEFT SIDE - INTRODUCTION */}
        <div className="hero-content">
          <div className="hero-tag">
            <span className="tag-line"></span>
            <span>WELCOME TO CAR CRAFT</span>
          </div>

          <h1>
            BEYOND
            <br />
            ORDINARY
            <br />
            <span>CAR CARE.</span>
          </h1>

          <div className="hero-heading-line"></div>

          <p className="hero-description">
            Your vehicle deserves exceptional care, not just ordinary
            servicing. At Car Craft, we bring together skilled
            professionals, advanced automotive solutions and a
            commitment to quality to keep every journey safe,
            smooth and worry-free.
          </p>

          {/* HIGHLIGHTS */}
          <div className="hero-highlights">
            <div className="hero-highlight">
              <span>✓</span>
              Expert Technicians
            </div>

            <div className="hero-highlight">
              <span>✓</span>
              Quality Service
            </div>

            <div className="hero-highlight">
              <span>✓</span>
              Trusted Car Care
            </div>
          </div>

          {/* BUTTONS */}
          <div className="hero-buttons">
            <Link to="/get-started" className="hero-primary">
              BOOK YOUR SERVICE
              <span>↗</span>
            </Link>

            <Link to="/services" className="hero-secondary">
              EXPLORE SERVICES
              <span>→</span>
            </Link>
          </div>

          {/* BOTTOM LABEL */}
          <div className="hero-bottom-label">
            <span></span>
            YOUR JOURNEY STARTS HERE
          </div>
        </div>

        {/* RIGHT SIDE - VIDEO */}
        <div className="hero-video-section">
          <div className="video-decoration video-decoration-one"></div>
          <div className="video-decoration video-decoration-two"></div>

          <div className="hero-video-frame">
            <video
              className="hero-video"
              controls
              loop
              playsInline
              preload="auto"
            >
              <source src={carVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="video-overlay"></div>

            {/* VIDEO TOP LABEL */}
            <div className="video-top-label">
              <span className="live-dot"></span>
              PREMIUM AUTOMOTIVE CARE
            </div>

            {/* VIDEO BOTTOM TEXT */}
            <div className="video-caption">
              <div className="video-caption-line"></div>
            </div>
          </div>

          {/* FLOATING BADGE */}
          <div className="hero-floating-badge">
            <div className="badge-icon">✦</div>

            <div>
              <h4>CAR CRAFT</h4>
              <p>DRIVE WITH CONFIDENCE</p>
            </div>
          </div>

          {/* CORNER LABEL */}
          <div className="hero-video-number">
            01 <span>/ 01</span>
          </div>
        </div>
      </div>

      {/* BOTTOM STRIP */}
      <div className="hero-bottom-strip">
        <div>
          <span className="strip-orange"></span>
          PROFESSIONAL VEHICLE CARE
        </div>

        <div>
          QUALITY · TRUST · PERFORMANCE
        </div>
      </div>

      <style>{`
        /* MAIN SECTION */

        .hero-section {
          position: relative;
          width: 100%;
          min-height: 680px;
          padding: 65px 6% 85px;
          box-sizing: border-box;
          overflow: hidden;
          background: linear-gradient(
            120deg,
            #101827 0%,
            #172337 55%,
            #101827 100%
          );
          color: white;
          font-family: Arial, sans-serif;
        }

        /* BACKGROUND DECORATION */

        .hero-glow {
          position: absolute;
          width: 500px;
          height: 500px;
          top: -180px;
          left: -150px;
          border-radius: 50%;
          background: rgba(234, 101, 44, 0.12);
          filter: blur(100px);
          pointer-events: none;
        }

        .hero-pattern {
          position: absolute;
          inset: 0;
          opacity: 0.04;
          pointer-events: none;
          background-image: radial-gradient(
            rgba(255,255,255,0.8) 1px,
            transparent 1px
          );
          background-size: 30px 30px;
        }

        /* MAIN CONTAINER */

        .hero-container {
          position: relative;
          z-index: 2;
          max-width: 1500px;
          min-height: 530px;
          margin: auto;
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          align-items: center;
          gap: 65px;
        }

        /* LEFT CONTENT */

        .hero-content {
          width: 100%;
          max-width: 620px;
          animation: heroTextReveal 0.9s ease both;
        }

        .hero-tag {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 25px;
          color: #ea652c;
          font-size: 21px;
          font-weight: 900;
          letter-spacing: 3px;
        }

        .tag-line {
          width: 35px;
          height: 2px;
          background: #ea652c;
          box-shadow: 0 0 12px #ea652c;
        }

        /* HEADING */

        .hero-content h1 {
          margin: 0;
          font-size: clamp(18px, 3vw, 32px);
          font-weight: 900;
          line-height: 1.08;
          letter-spacing: -2.5px;
          color: #ffffff;
        }

        .hero-content h1 span {
          color: #ea652c;
          text-shadow: 0 5px 25px rgba(234, 101, 44, 0.2);
        }

        .hero-heading-line {
          width: 75px;
          height: 4px;
          margin: 25px 0 20px;
          border-radius: 5px;
          background: linear-gradient(
            90deg,
            #ea652c,
            #ffac78
          );
        }

        /* DESCRIPTION */

        .hero-description {
          max-width: 540px;
          margin: 0 0 25px;
          color: #c6ceda;
          font-size: 14px;
          line-height: 1.9;
        }

        /* HIGHLIGHTS */

        .hero-highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 12px 20px;
          margin-bottom: 32px;
        }

        .hero-highlight {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #e1e5eb;
          font-size: 11px;
          font-weight: 700;
        }

        .hero-highlight span {
          width: 19px;
          height: 19px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          color: white;
          background: #ea652c;
          font-size: 11px;
          font-weight: bold;
        }

        /* BUTTONS */

        .hero-buttons {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .hero-primary,
        .hero-secondary {
          min-height: 52px;
          padding: 0 23px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          box-sizing: border-box;
          border-radius: 7px;
          text-decoration: none;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1px;
          transition: all 0.3s ease;
        }

        .hero-primary {
          color: white;
          background: linear-gradient(
            135deg,
            #ea652c,
            #f58242
          );
          border: 1px solid #ea652c;
          box-shadow: 0 8px 22px rgba(234, 101, 44, 0.22);
        }

        .hero-primary span {
          font-size: 19px;
        }

        .hero-primary:hover {
          color: #ea652c;
          background: white;
          border-color: white;
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(234, 101, 44, 0.25);
        }

        .hero-secondary {
          color: white;
          border: 1px solid rgba(255,255,255,0.3);
          background: rgba(255,255,255,0.05);
        }

        .hero-secondary span {
          font-size: 18px;
          transition: transform 0.3s ease;
        }

        .hero-secondary:hover {
          color: #ffffff;
          border-color: #ea652c;
          background: rgba(234, 101, 44, 0.15);
          transform: translateY(-4px);
        }

        .hero-secondary:hover span {
          transform: translateX(5px);
        }

        /* BOTTOM LABEL */

        .hero-bottom-label {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 48px;
          color: #9ba8ba;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .hero-bottom-label span {
          width: 25px;
          height: 2px;
          background: #ea652c;
        }

        /* RIGHT VIDEO SECTION */

        .hero-video-section {
          position: relative;
          width: 100%;
          max-width: 680px;
          margin: auto;
          padding: 15px;
          box-sizing: border-box;
          animation: heroVideoReveal 1s ease both;
        }

        .hero-video-frame {
          position: relative;
          width: 100%;
          height: 450px;
          overflow: hidden;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.18);
          background: #090e18;
          box-shadow:
            0 25px 65px rgba(0,0,0,0.4),
            0 0 35px rgba(234,101,44,0.1);
        }

        .hero-video {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center;
        }

        /* VIDEO OVERLAY */

        .video-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(8, 13, 23, 0.35),
            transparent 35%,
            rgba(8, 13, 23, 0.85)
          );
          pointer-events: none;
        }

        /* VIDEO LABEL */

        .video-top-label {
          position: absolute;
          top: 25px;
          left: 25px;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 11px 15px;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 30px;
          color: white;
          background: rgba(15, 23, 38, 0.65);
          backdrop-filter: blur(10px);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #ea652c;
          box-shadow: 0 0 10px #ea652c;
        }

        /* VIDEO CAPTION */

        .video-caption {
          position: absolute;
          bottom: 35px;
          left: 30px;
          right: 25px;
        }

        .video-caption-small {
          color: #ff9b68;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .video-caption h3 {
          margin: 12px 0;
          color: white;
          font-size: clamp(15px, 2vw, 18px);
          line-height: 1.2;
          font-weight: 900;
        }

        .video-caption-line {
          width: 50px;
          height: 3px;
          border-radius: 5px;
          background: #ea652c;
        }

        /* VIDEO DECORATION */

        .video-decoration {
          position: absolute;
          width: 110px;
          height: 110px;
          border: 2px solid rgba(234, 101, 44, 0.65);
          pointer-events: none;
        }

        .video-decoration-one {
          top: 0;
          right: 0;
          border-left: none;
          border-bottom: none;
          border-radius: 0 15px 0 0;
        }

        .video-decoration-two {
          bottom: 0;
          left: 0;
          border-right: none;
          border-top: none;
          border-radius: 0 0 0 15px;
        }

        /* FLOATING BRAND BADGE */

        .hero-floating-badge {
          position: absolute;
          left: -25px;
          bottom: 65px;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 20px;
          border: 1px solid rgba(255,255,255,0.13);
          border-radius: 12px;
          background: rgba(19, 29, 46, 0.95);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          backdrop-filter: blur(10px);
        }

        .badge-icon {
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          color: white;
          background: #ea652c;
          font-size: 21px;
        }

        .hero-floating-badge h4 {
          margin: 0 0 5px;
          color: white;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 1px;
        }

        .hero-floating-badge p {
          margin: 0;
          color: #aeb8c7;
          font-size: 8px;
          font-weight: bold;
          letter-spacing: 1px;
        }

        .hero-video-number {
          position: absolute;
          right: 25px;
          bottom: -12px;
          color: white;
          font-size: 20px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .hero-video-number span {
          color: #8993a2;
          font-size: 11px;
        }

        /* BOTTOM STRIP */

        .hero-bottom-strip {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          min-height: 48px;
          padding: 0 6%;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          background: rgba(0,0,0,0.18);
          border-top: 1px solid rgba(255,255,255,0.08);
          color: #aeb8c7;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .hero-bottom-strip div {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .strip-orange {
          width: 20px;
          height: 2px;
          background: #ea652c;
        }

        /* ANIMATIONS */

        @keyframes heroTextReveal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroVideoReveal {
          from {
            opacity: 0;
            transform: translateX(35px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* LAPTOP - EXISTING STYLES */

        @media (max-width: 1200px) {
          .hero-section {
            padding-left: 4%;
            padding-right: 4%;
          }

          .hero-container {
            gap: 35px;
          }

          .hero-content h1 {
            font-size: 55px;
          }

          .hero-video-frame {
            height: 400px;
          }

          .hero-floating-badge {
            left: -10px;
          }
        }

        /* TABLET - EXISTING STYLES */

        @media (max-width: 900px) {
          .hero-section {
            padding: 55px 5% 85px;
          }

          .hero-container {
            grid-template-columns: 1fr;
            gap: 55px;
          }

          .hero-content {
            max-width: 700px;
            margin: auto;
          }

          .hero-content h1 {
            font-size: 65px;
          }

          .hero-description {
            max-width: 650px;
          }

          .hero-video-section {
            max-width: 680px;
            width: 95%;
          }

          .hero-video-frame {
            height: 420px;
          }

          .hero-floating-badge {
            left: -15px;
          }
        }

        /* MOBILE PORTRAIT */

        @media (max-width: 550px) {
          .hero-section {
            min-height: auto;
            padding: 32px 16px 75px;
          }

          .hero-container {
            grid-template-columns: 1fr;
            gap: 30px;
            min-height: auto;
          }

          .hero-content {
            width: 100%;
            max-width: 100%;
            text-align: left;
          }

          .hero-tag {
            font-size: 9px;
            letter-spacing: 1.5px;
            gap: 8px;
            margin-bottom: 13px;
          }

          .tag-line {
            width: 23px;
          }

          .hero-content h1 {
            font-size: clamp(30px, 9vw, 38px);
            line-height: 1.08;
            letter-spacing: -1.2px;
          }

          .hero-heading-line {
            width: 55px;
            height: 3px;
            margin: 16px 0 13px;
          }

          .hero-description {
            max-width: 100%;
            margin-bottom: 17px;
            font-size: 11px;
            line-height: 1.7;
          }

          .hero-highlights {
            gap: 10px 13px;
            margin-bottom: 20px;
          }

          .hero-highlight {
            gap: 5px;
            font-size: 9px;
          }

          .hero-highlight span {
            width: 16px;
            height: 16px;
            font-size: 9px;
          }

          /* KEEP BOTH BUTTONS SIDE BY SIDE */

          .hero-buttons {
            display: flex;
            flex-direction: row;
            align-items: stretch;
            flex-wrap: nowrap;
            gap: 8px;
            width: 100%;
          }

          .hero-primary,
          .hero-secondary {
            flex: 1;
            width: 50%;
            min-width: 0;
            min-height: 43px;
            padding: 0 7px;
            gap: 5px;
            font-size: 8px;
            letter-spacing: 0.3px;
            white-space: nowrap;
          }

          .hero-primary span {
            font-size: 14px;
          }

          .hero-secondary span {
            font-size: 14px;
          }

          .hero-bottom-label {
            margin-top: 23px;
            gap: 7px;
            font-size: 8px;
            letter-spacing: 1.2px;
          }

          .hero-bottom-label span {
            width: 19px;
          }

          /* VIDEO */

          .hero-video-section {
            width: 100%;
            max-width: 100%;
            padding: 8px;
          }

          .hero-video-frame {
            height: 240px;
            border-radius: 13px;
          }

          .video-top-label {
            top: 12px;
            left: 12px;
            gap: 6px;
            padding: 8px 10px;
            font-size: 7px;
            letter-spacing: 0.8px;
          }

          .live-dot {
            width: 6px;
            height: 6px;
          }

          .video-caption {
            left: 15px;
            right: 15px;
            bottom: 18px;
          }

          .video-caption h3 {
            font-size: 17px;
          }

          .video-caption-line {
            width: 35px;
            height: 2px;
          }

          /* FLOATING BADGE */

          .hero-floating-badge {
            left: 0;
            bottom: 35px;
            gap: 8px;
            padding: 8px 10px;
            border-radius: 9px;
          }

          .badge-icon {
            width: 27px;
            height: 27px;
            font-size: 15px;
          }

          .hero-floating-badge h4 {
            font-size: 9px;
          }

          .hero-floating-badge p {
            font-size: 6px;
            letter-spacing: 0.5px;
          }

          .hero-video-number {
            right: 12px;
            bottom: -9px;
            font-size: 15px;
          }

          .hero-video-number span {
            font-size: 9px;
          }

          .video-decoration {
            width: 65px;
            height: 65px;
          }

          /* BOTTOM STRIP */

          .hero-bottom-strip {
            min-height: 38px;
            padding: 0 16px;
            font-size: 7px;
            letter-spacing: 0.5px;
          }

          .hero-bottom-strip div {
            gap: 6px;
          }

          .hero-bottom-strip div:last-child {
            display: none;
          }

          .strip-orange {
            width: 13px;
          }
        }

        /* SMALL MOBILE SCREENS */

        @media (max-width: 360px) {
          .hero-section {
            padding-left: 12px;
            padding-right: 12px;
          }

          .hero-content h1 {
            font-size: 29px;
          }

          .hero-description {
            font-size: 10px;
          }

          .hero-highlight {
            font-size: 8px;
          }

          .hero-buttons {
            gap: 6px;
          }

          .hero-primary,
          .hero-secondary {
            padding: 0 4px;
            font-size: 7px;
            letter-spacing: 0;
          }

          .hero-video-frame {
            height: 210px;
          }
        }

        /* MOBILE LANDSCAPE */

        @media (max-width: 950px) and (orientation: landscape) {
          .hero-section {
            min-height: auto;
            padding: 25px 4% 65px;
          }

          .hero-container {
            grid-template-columns: 1fr 1fr;
            align-items: center;
            gap: 20px;
            min-height: auto;
          }

          .hero-content {
            max-width: 100%;
          }

          .hero-tag {
            font-size: 9px;
            letter-spacing: 1.2px;
            gap: 7px;
            margin-bottom: 10px;
          }

          .tag-line {
            width: 20px;
          }

          .hero-content h1 {
            font-size: clamp(25px, 4vw, 34px);
            line-height: 1.05;
            letter-spacing: -1px;
          }

          .hero-heading-line {
            width: 45px;
            height: 3px;
            margin: 12px 0;
          }

          .hero-description {
            font-size: 10px;
            line-height: 1.55;
            margin-bottom: 12px;
          }

          .hero-highlights {
            gap: 7px 10px;
            margin-bottom: 14px;
          }

          .hero-highlight {
            font-size: 8px;
          }

          .hero-highlight span {
            width: 15px;
            height: 15px;
            font-size: 8px;
          }

          .hero-buttons {
            flex-direction: row;
            flex-wrap: nowrap;
            gap: 7px;
          }

          .hero-primary,
          .hero-secondary {
            flex: 1;
            min-width: 0;
            min-height: 38px;
            padding: 0 7px;
            gap: 5px;
            font-size: 7px;
            letter-spacing: 0;
            white-space: nowrap;
          }

          .hero-primary span,
          .hero-secondary span {
            font-size: 13px;
          }

          .hero-bottom-label {
            margin-top: 15px;
            font-size: 7px;
            letter-spacing: 1px;
          }

          .hero-video-section {
            width: 100%;
            max-width: 100%;
            padding: 8px;
          }

          .hero-video-frame {
            height: clamp(190px, 48vh, 280px);
            border-radius: 12px;
          }

          .video-top-label {
            top: 10px;
            left: 10px;
            padding: 7px 9px;
            font-size: 7px;
          }

          .video-caption {
            left: 14px;
            bottom: 15px;
          }

          .hero-floating-badge {
            left: -2px;
            bottom: 30px;
            padding: 7px 9px;
            gap: 7px;
          }

          .badge-icon {
            width: 25px;
            height: 25px;
            font-size: 14px;
          }

          .hero-floating-badge h4 {
            font-size: 8px;
          }

          .hero-floating-badge p {
            font-size: 6px;
          }

          .hero-video-number {
            right: 12px;
            bottom: -8px;
            font-size: 14px;
          }

          .video-decoration {
            width: 60px;
            height: 60px;
          }

          .hero-bottom-strip {
            min-height: 35px;
            padding: 0 4%;
            font-size: 7px;
            letter-spacing: 0.5px;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .hero-content,
          .hero-video-section {
            animation: none;
          }

          .hero-primary,
          .hero-secondary {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

export default Hero;