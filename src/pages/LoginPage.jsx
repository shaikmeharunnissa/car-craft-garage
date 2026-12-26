
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import carCraftLogo from "../assets/car-craft-circular-logo.jpg";

function LoginPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [error, setError] = useState("");

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    setError("");
  };

  // LOGIN FORM SUBMISSION
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    // Frontend demonstration only.
    // Real authentication will be connected to Django later.
    alert("Login form submitted! Backend authentication is not connected yet.");

    console.log("Login Details:", formData);
  };

  return (
    <div className="login-page">

      <section className="login-section">

        {/* LEFT SIDE - BRAND SECTION */}
        <div className="login-left">

          <div className="login-left-overlay"></div>

          <div className="login-left-content">

            <div className="login-brand">
              <div className="brand-logo">
                <img src={carCraftLogo} alt="Car Craft Logo" />
              </div>

              <div>
                <h2>CAR <span>CRAFT</span></h2>
                <p>DRIVE WITH CONFIDENCE</p>
              </div>
            </div>

            <div className="login-tag">
              <span></span>
              WELCOME TO CAR CRAFT
            </div>

            <h1>
              Your Car Deserves
              <br />
              <span>Expert Care.</span>
            </h1>

            <p className="login-description">
              Your trusted destination for professional automobile
              services. Sign in and experience smarter, easier and
              more convenient vehicle care.
            </p>

            <div className="login-features">

              <div className="login-feature">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Easy Service Booking</h4>
                  <p>Book your vehicle service effortlessly.</p>
                </div>
              </div>

              <div className="login-feature">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Track Your Bookings</h4>
                  <p>Stay updated on your service progress.</p>
                </div>
              </div>

              <div className="login-feature">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Manage Your Vehicles</h4>
                  <p>Keep all your vehicle details in one place.</p>
                </div>
              </div>

            </div>

            <div className="login-bottom-text">
              <span></span>
              PROFESSIONAL CARE. EVERY DRIVE.
            </div>

          </div>
        </div>

        {/* RIGHT SIDE - LOGIN FORM */}
        <div className="login-right">

          <div className="login-card">

            <div className="login-card-top">
              <div className="login-card-icon">✦</div>
              <span>YOUR ACCOUNT</span>
            </div>

            <div className="login-heading">

              <h2>Welcome Back!</h2>

              <p>
                Sign in to continue your Car Craft experience.
              </p>

            </div>

            <form onSubmit={handleSubmit}>

              {/* EMAIL */}
              <div className="login-input-group">

                <label>Email Address</label>

                <div className="input-wrapper">

                  <span className="input-icon">✉</span>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                  />

                </div>

              </div>

              {/* PASSWORD */}
              <div className="login-input-group">

                <label>Password</label>

                <div className="input-wrapper password-wrapper">

                  <span className="input-icon">♙</span>

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                  />

                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              {/* REMEMBER ME AND FORGOT PASSWORD */}
              <div className="login-options">

                <label className="remember-label">

                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />

                  <span>Remember Me</span>

                </label>

                <Link to="/forgot-password">
                  Forgot Password?
                </Link>

              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="login-error">
                  <span>!</span>
                  {error}
                </div>
              )}

              {/* LOGIN BUTTON */}
              <button type="submit" className="login-btn">
                <span>Login to Account</span>
                <span className="login-arrow">→</span>
              </button>

            </form>

            {/* REGISTER LINK */}
            <div className="login-register">

              <p>Don't have an account?</p>

              <Link to="/get-started">
                Create an Account
              </Link>

            </div>

            <div className="login-divider">
              <span>OR</span>
            </div>

            <Link to="/" className="back-home">
              <span>←</span> Back to Home
            </Link>

            <div className="login-security">
              <span>◆</span>
              Your journey starts with trusted care.
            </div>

          </div>

        </div>

      </section>

      <style>{`

        /* MAIN PAGE */

        .login-page {
          width: 100%;
          min-height: 85vh;
          font-family: Arial, sans-serif;
          background: #f4f5f7;
          overflow: hidden;
        }

        .login-section {
          min-height: 85vh;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
        }

        /* LEFT SIDE */

        .login-left {
          position: relative;
          min-height: 720px;
          display: flex;
          align-items: center;
          padding: 65px 8%;
          color: white;

          background:
            url("https://img.magnific.com/free-photo/vertical-graphic-illustration-circles-dark-colors-light-blue-red-background_181624-23869.jpg?semt=ais_hybrid&w=740&q=80")
            center/cover no-repeat;
        }

        .login-left-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            120deg,
            rgba(12, 19, 33, 0.97),
            rgba(15, 25, 42, 0.88),
            rgba(21, 27, 43, 0.72)
          );
        }

        .login-left-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 560px;
          margin: auto;
        }

        /* BRAND */

        .login-brand {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 65px;
        }

        .brand-logo {
          width: 78px;
          height: 78px;
          padding: 4px;
          border-radius: 50%;
          background: linear-gradient(
            135deg,
            #ea652c,
            #ffb17e
          );
          box-shadow: 0 5px 20px rgba(234, 101, 44, 0.3);
        }

        .brand-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 50%;
          background: white;
        }

        .login-brand h2 {
          margin: 0 0 5px;
          font-size: 26px;
          font-weight: 900;
          letter-spacing: 2px;
          color: white;
        }

        .login-brand h2 span {
          color: #ea652c;
        }

        .login-brand p {
          margin: 0;
          color: #c3c8d1;
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: bold;
        }

        /* TAG */

        .login-tag {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #ff9b68;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2.5px;
          margin-bottom: 22px;
        }

        .login-tag span {
          width: 30px;
          height: 2px;
          background: #ea652c;
        }

        /* HEADING */

        .login-left h1 {
          margin: 0 0 25px;
          color: #ffffff;
          font-size: clamp(28px, 3vw, 38px);
          font-weight: 900;
          line-height: 1.17;
          letter-spacing: -1.5px;
        }

        .login-left h1 span {
          color: #ea652c;
        }

        .login-description {
          max-width: 480px;
          color: #d3d7df;
          font-size: 15px;
          line-height: 1.9;
          margin-bottom: 35px;
        }

        /* FEATURES */

        .login-features {
          display: flex;
          flex-direction: column;
          gap: 21px;
        }

        .login-feature {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .feature-icon {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(234, 101, 44, 0.18);
          border: 1px solid rgba(234, 101, 44, 0.5);
          color: #ff925b;
          font-size: 18px;
          font-weight: bold;
        }

        .login-feature h4 {
          margin: 0 0 5px;
          color: #ffffff;
          font-size: 14px;
        }

        .login-feature p {
          margin: 0;
          color: #aeb6c4;
          font-size: 12px;
        }

        .login-bottom-text {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 55px;
          color: #aeb6c4;
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: bold;
        }

        .login-bottom-text span {
          width: 25px;
          height: 2px;
          background: #ea652c;
        }

        /* RIGHT SIDE */

        .login-right {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 55px 35px;
          background:
            radial-gradient(
              circle at top right,
              rgba(234, 101, 44, 0.08),
              transparent 35%
            ),
            #f5f6f8;
        }

        /* LOGIN CARD */

        .login-card {
          width: 100%;
          max-width: 470px;
          padding: 45px 42px;
          border-radius: 22px;
          background: #ffffff;
          border: 1px solid #eceef1;
          box-shadow:
            0 20px 60px rgba(21, 27, 43, 0.09),
            0 3px 10px rgba(21, 27, 43, 0.03);
          animation: loginAppear 0.7s ease;
        }

        @keyframes loginAppear {
          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* CARD HEADER */

        .login-card-top {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 28px;
          color: #ea652c;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .login-card-icon {
          width: 35px;
          height: 35px;
          border-radius: 10px;
          background: #fff0e9;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }

        .login-heading {
          margin-bottom: 32px;
        }

        .login-heading h2 {
          margin: 0 0 10px;
          color: #151b2b;
          font-size: 32px;
          font-weight: 900;
          letter-spacing: -0.8px;
        }

        .login-heading p {
          margin: 0;
          color: #858b97;
          font-size: 14px;
          line-height: 1.7;
        }

        /* INPUT FIELDS */

        .login-input-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 23px;
        }

        .login-input-group label {
          color: #252b38;
          font-size: 13px;
          font-weight: 800;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 15px;
          color: #9aa0aa;
          font-size: 17px;
          pointer-events: none;
        }

        .login-input-group input {
          width: 100%;
          height: 54px;
          padding: 13px 15px 13px 45px;
          border: 1px solid #e2e5e9;
          border-radius: 10px;
          background: #fafbfc;
          color: #151b2b;
          font-size: 13px;
          outline: none;
          transition: 0.3s ease;
        }

        .login-input-group input::placeholder {
          color: #a7acb5;
        }

        .login-input-group input:focus {
          border-color: #ea652c;
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(234, 101, 44, 0.09);
        }

        /* PASSWORD */

        .password-wrapper input {
          padding-right: 65px;
        }

        .toggle-password {
          position: absolute;
          right: 14px;
          border: none;
          background: transparent;
          color: #ea652c;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
        }

        .toggle-password:hover {
          color: #151b2b;
        }

        /* LOGIN OPTIONS */

        .login-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin: 5px 0 25px;
        }

        .remember-label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #626978;
          font-size: 12px;
          cursor: pointer;
        }

        .remember-label input {
          width: 15px;
          height: 15px;
          accent-color: #ea652c;
          cursor: pointer;
        }

        .login-options a {
          color: #ea652c;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
        }

        .login-options a:hover {
          text-decoration: underline;
        }

        /* ERROR MESSAGE */

        .login-error {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 12px;
          margin-bottom: 17px;
          color: #c62828;
          background: #fff0ef;
          border: 1px solid #ffd6d3;
          border-radius: 9px;
          font-size: 12px;
        }

        .login-error span {
          width: 19px;
          height: 19px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #c62828;
          color: white;
          font-weight: bold;
        }

        /* LOGIN BUTTON */

        .login-card .login-btn {
          width: 100%;
          min-height: 54px;
          padding: 14px 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border: none;
          border-radius: 10px;
          color: white;
          background: linear-gradient(135deg, #ea652c, #f58242);
          box-shadow: 0 7px 18px rgba(234, 101, 44, 0.23);
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .login-card .login-btn:hover {
          background: linear-gradient(135deg, #151b2b, #25334a);
          transform: translateY(-3px);
          box-shadow: 0 10px 22px rgba(21, 27, 43, 0.2);
        }

        .login-arrow {
          font-size: 20px;
          transition: transform 0.3s ease;
        }

        .login-card .login-btn:hover .login-arrow {
          transform: translateX(5px);
        }

        /* REGISTER */

        .login-register {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 5px;
          margin-top: 26px;
        }

        .login-register p {
          margin: 0;
          color: #858b97;
          font-size: 13px;
        }

        .login-register a {
          color: #ea652c;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .login-register a:hover {
          text-decoration: underline;
        }

        /* DIVIDER */

        .login-divider {
          display: flex;
          align-items: center;
          gap: 15px;
          margin: 25px 0;
          color: #a3a8b1;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .login-divider::before,
        .login-divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background: #eceef1;
        }

        /* BACK HOME */

        .back-home {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          color: #151b2b;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
          transition: 0.3s ease;
        }

        .back-home:hover {
          color: #ea652c;
        }

        .back-home span {
          font-size: 18px;
        }

        /* SECURITY TEXT */

        .login-security {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #f0f0f0;
          color: #a0a5ae;
          font-size: 11px;
        }

        .login-security span {
          color: #ea652c;
        }

        /* TABLET RESPONSIVE */

        @media(max-width: 1000px) {

          .login-section {
            grid-template-columns: 1fr;
          }

          .login-left {
            min-height: 600px;
            padding: 55px 8%;
          }

          .login-brand {
            margin-bottom: 45px;
          }

          .login-right {
            padding: 55px 25px;
          }

        }

        /* MOBILE RESPONSIVE */

        @media(max-width: 550px) {

          .login-left {
            min-height: auto;
            padding: 45px 25px;
          }

          .login-brand {
            margin-bottom: 45px;
          }

          .brand-logo {
            width: 62px;
            height: 62px;
          }

          .login-brand h2 {
            font-size: 22px;
          }

          .login-left h1 {
            font-size: 38px;
          }

          .login-description {
            font-size: 13px;
          }

          .login-bottom-text {
            margin-top: 35px;
            font-size: 9px;
          }

          .login-right {
            padding: 35px 15px;
          }

          .login-card {
            padding: 32px 23px;
            border-radius: 17px;
          }

          .login-heading h2 {
            font-size: 27px;
          }

          .login-options {
            align-items: flex-start;
            flex-wrap: wrap;
          }

        }

        @media(max-width: 360px) {

          .login-left h1 {
            font-size: 32px;
          }

          .login-card {
            padding: 28px 18px;
          }

          .login-register p,
          .login-register a {
            font-size: 12px;
          }

        }

        /* COMPACT TABLET HEIGHT - DESKTOP STYLES ABOVE REMAIN UNCHANGED */

        @media (min-width: 551px) and (max-width: 1000px) {
          .login-section {
            min-height: auto;
          }

          .login-left {
            min-height: 0;
            padding: 32px 7%;
          }

          .login-brand {
            gap: 12px;
            margin-bottom: 25px;
          }

          .brand-logo {
            width: 58px;
            height: 58px;
          }

          .login-brand h2 {
            font-size: 22px;
          }

          .login-tag {
            margin-bottom: 12px;
            font-size: 10px;
          }

          .login-left h1 {
            font-size: 30px;
            margin-bottom: 12px;
          }

          .login-description {
            font-size: 12px;
            line-height: 1.55;
            margin-bottom: 17px;
          }

          .login-features {
            gap: 12px;
          }

          .login-feature {
            gap: 11px;
          }

          .feature-icon {
            width: 30px;
            height: 30px;
            border-radius: 8px;
            font-size: 15px;
          }

          .login-feature h4 {
            font-size: 12px;
            margin-bottom: 3px;
          }

          .login-feature p {
            font-size: 11px;
          }

          .login-bottom-text {
            margin-top: 22px;
            font-size: 9px;
          }

          .login-right {
            padding: 28px 25px;
          }

          .login-card {
            max-width: 500px;
            padding: 28px 32px;
            border-radius: 17px;
          }

          .login-card-top {
            margin-bottom: 17px;
          }

          .login-card-icon {
            width: 30px;
            height: 30px;
          }

          .login-heading {
            margin-bottom: 20px;
          }

          .login-heading h2 {
            font-size: 27px;
            margin-bottom: 6px;
          }

          .login-heading p {
            font-size: 12px;
            line-height: 1.5;
          }

          .login-input-group {
            gap: 7px;
            margin-bottom: 15px;
          }

          .login-input-group input {
            height: 45px;
            padding-top: 10px;
            padding-bottom: 10px;
          }

          .login-options {
            margin: 3px 0 17px;
          }

          .login-card .login-btn {
            min-height: 46px;
            padding: 11px 16px;
          }

          .login-register {
            margin-top: 17px;
          }

          .login-divider {
            margin: 17px 0;
          }

          .login-security {
            margin-top: 20px;
            padding-top: 13px;
          }
        }

        /* COMPACT MOBILE HEIGHT */

        @media (max-width: 550px) {
          .login-section {
            min-height: auto;
          }

          .login-left {
            min-height: 0;
            padding: 25px 20px;
          }

          .login-left-content {
            max-width: 100%;
          }

          .login-brand {
            gap: 10px;
            margin-bottom: 20px;
          }

          .brand-logo {
            width: 48px;
            height: 48px;
            padding: 3px;
          }

          .login-brand h2 {
            font-size: 19px;
            margin-bottom: 3px;
          }

          .login-brand p {
            font-size: 8px;
            letter-spacing: 1.4px;
          }

          .login-tag {
            gap: 7px;
            font-size: 9px;
            letter-spacing: 1.5px;
            margin-bottom: 10px;
          }

          .login-tag span {
            width: 22px;
          }

          .login-left h1 {
            font-size: 29px;
            line-height: 1.12;
            letter-spacing: -0.8px;
            margin-bottom: 10px;
          }

          .login-description {
            font-size: 11px;
            line-height: 1.5;
            margin-bottom: 14px;
          }

          .login-features {
            gap: 10px;
          }

          .login-feature {
            gap: 9px;
          }

          .feature-icon {
            width: 27px;
            height: 27px;
            border-radius: 7px;
            font-size: 13px;
          }

          .login-feature h4 {
            font-size: 11px;
            margin-bottom: 2px;
          }

          .login-feature p {
            font-size: 10px;
            line-height: 1.35;
          }

          .login-bottom-text {
            gap: 7px;
            margin-top: 17px;
            font-size: 8px;
            letter-spacing: 1.2px;
          }

          .login-bottom-text span {
            width: 18px;
          }

          .login-right {
            padding: 20px 12px;
          }

          .login-card {
            max-width: 100%;
            padding: 22px 17px;
            border-radius: 14px;
          }

          .login-card-top {
            gap: 8px;
            margin-bottom: 14px;
            font-size: 9px;
          }

          .login-card-icon {
            width: 27px;
            height: 27px;
            border-radius: 8px;
            font-size: 16px;
          }

          .login-heading {
            margin-bottom: 17px;
          }

          .login-heading h2 {
            font-size: 23px;
            margin-bottom: 5px;
          }

          .login-heading p {
            font-size: 11px;
            line-height: 1.5;
          }

          .login-input-group {
            gap: 6px;
            margin-bottom: 13px;
          }

          .login-input-group label {
            font-size: 11px;
          }

          .login-input-group input {
            height: 42px;
            padding: 9px 12px 9px 38px;
            font-size: 11px;
            border-radius: 7px;
          }

          .input-icon {
            left: 12px;
            font-size: 14px;
          }

          .password-wrapper input {
            padding-right: 55px;
          }

          .toggle-password {
            right: 11px;
            font-size: 10px;
          }

          .login-options {
            gap: 8px;
            margin: 2px 0 15px;
          }

          .remember-label,
          .login-options a {
            font-size: 10px;
          }

          .remember-label {
            gap: 6px;
          }

          .remember-label input {
            width: 13px;
            height: 13px;
          }

          .login-error {
            padding: 9px;
            margin-bottom: 12px;
            font-size: 10px;
          }

          .login-card .login-btn {
            min-height: 43px;
            padding: 10px 14px;
            font-size: 12px;
            border-radius: 7px;
          }

          .login-arrow {
            font-size: 17px;
          }

          .login-register {
            margin-top: 15px;
            gap: 4px;
          }

          .login-register p,
          .login-register a {
            font-size: 11px;
          }

          .login-divider {
            gap: 10px;
            margin: 15px 0;
          }

          .back-home {
            font-size: 11px;
          }

          .login-security {
            gap: 6px;
            margin-top: 17px;
            padding-top: 12px;
            font-size: 9px;
          }
        }

        /* EXTRA SMALL PHONES */

        @media (max-width: 360px) {
          .login-left {
            padding: 21px 16px;
          }

          .login-brand {
            margin-bottom: 16px;
          }

          .login-left h1 {
            font-size: 26px;
          }

          .login-description {
            font-size: 10px;
          }

          .login-right {
            padding: 16px 9px;
          }

          .login-card {
            padding: 19px 14px;
          }
        }

        /* MOBILE LANDSCAPE - KEEP BOTH SECTIONS COMPACT */

        @media (max-width: 900px) and (orientation: landscape) {
          .login-section {
            min-height: auto;
          }

          .login-left {
            min-height: 0;
            padding: 18px 6%;
          }

          .login-brand {
            margin-bottom: 12px;
          }

          .brand-logo {
            width: 42px;
            height: 42px;
          }

          .login-tag {
            margin-bottom: 7px;
            font-size: 8px;
          }

          .login-left h1 {
            font-size: 24px;
            margin-bottom: 7px;
          }

          .login-description {
            font-size: 10px;
            line-height: 1.4;
            margin-bottom: 10px;
          }

          .login-features {
            gap: 7px;
          }

          .feature-icon {
            width: 24px;
            height: 24px;
            font-size: 12px;
          }

          .login-feature h4 {
            font-size: 10px;
          }

          .login-feature p {
            font-size: 9px;
          }

          .login-bottom-text {
            margin-top: 12px;
          }

          .login-right {
            padding: 15px 12px;
          }

          .login-card {
            padding: 18px 20px;
          }

          .login-card-top {
            margin-bottom: 10px;
          }

          .login-heading {
            margin-bottom: 12px;
          }

          .login-heading h2 {
            font-size: 21px;
          }

          .login-input-group {
            margin-bottom: 10px;
          }

          .login-input-group input {
            height: 38px;
          }

          .login-options {
            margin-bottom: 11px;
          }

          .login-card .login-btn {
            min-height: 39px;
          }

          .login-register {
            margin-top: 11px;
          }

          .login-divider {
            margin: 11px 0;
          }

          .login-security {
            margin-top: 12px;
            padding-top: 9px;
          }
        }

      `}</style>

    </div>
  );
}

export default LoginPage;
