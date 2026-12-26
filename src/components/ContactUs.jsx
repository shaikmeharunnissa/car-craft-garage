
import React, { useState } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbypucnFpwxBJjM_YAJBDDCZ4lF0W154fGvlMcP2tQck8_Ms-GOXHoQ5-DvFU_soJlm6/exec";

const EMAILJS_SERVICE_ID = "service_r0bquda";
const EMAILJS_TEMPLATE_ID = "template_o7uwmb8";
const EMAILJS_PUBLIC_KEY = "7pdvdp3ENkbRmY_r0";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    service: "",
    date: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Get today's date in local time
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // SUBMIT FORM: SAVE LOCALLY, SEND TO GOOGLE SHEETS AND EMAIL
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.vehicle ||
      !formData.service ||
      !formData.date
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setSuccess("");

    const messageId = Date.now();

    const newMessage = {
      id: messageId,
      ...formData,
      dateSubmitted: new Date().toLocaleString(),
      status: "New",
    };

    try {
      // SAVE DATA IN LOCAL STORAGE
      const existingMessages = JSON.parse(
        localStorage.getItem("carCraftMessages") || "[]"
      );

      localStorage.setItem(
        "carCraftMessages",
        JSON.stringify([...existingMessages, newMessage])
      );

      const emailParams = {
        bookingId: messageId,
        name: formData.name,
        email: formData.email,
        customer_email: formData.email,
        phone: formData.phone,
        vehicle: formData.vehicle,
        service: formData.service,
        date: formData.date,
        message: formData.message || "No additional details provided.",
        time: new Date().toLocaleString(),
      };

      // SEND EMAIL THROUGH EMAILJS
      let emailSent = false;

      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          emailParams,
          { publicKey: EMAILJS_PUBLIC_KEY }
        );

        emailSent = true;
      } catch (emailError) {
        console.error("EmailJS error:", emailError);
      }

      // SEND DATA TO GOOGLE SHEETS
      let sheetRequested = false;

      try {
        await fetch(GOOGLE_SHEET_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify({
            bookingId: messageId,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            vehicle: formData.vehicle,
            service: formData.service,
            date: formData.date,
            message: formData.message,
            status: "Contact Enquiry",
          }),
        });

        sheetRequested = true;
      } catch (sheetError) {
        console.error("Google Sheets error:", sheetError);
      }

      if (emailSent && sheetRequested) {
        setSuccess(
          "Thank you! Your request has been submitted. The enquiry has been sent to our team."
        );
      } else if (emailSent) {
        setSuccess(
          "Your request was emailed to our team. Please verify the Google Sheet entry."
        );
      } else if (sheetRequested) {
        setSuccess(
          "Your request was sent to Google Sheets. Email delivery failed; please try again or contact us directly."
        );
      } else {
        setSuccess(
          "Your request was saved locally, but sending it failed. Please try again."
        );
      }

      // CLEAR FORM AFTER SUBMISSION
      setFormData({
        name: "",
        email: "",
        phone: "",
        vehicle: "",
        service: "",
        date: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form submission error:", error);

      setSuccess(
        "Your request could not be processed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-glow glow-one"></div>
      <div className="contact-glow glow-two"></div>

      <div className="contact-container">
        {/* HEADING */}
        <div className="contact-heading">
          <span className="contact-label">
            <span></span>
            GET IN TOUCH
            <span></span>
          </span>

          <h2>
            Let's Talk About <strong>Your Car</strong>
          </h2>

          <p>
            Have questions or need assistance? Our team is ready to help
            you with your car service needs.
          </p>
        </div>

        <div className="contact-content">
          {/* CONTACT INFORMATION */}
          <div className="contact-info">
            <div className="info-top">
              <span className="info-tag">CONTACT DETAILS</span>
              <h3>Contact Information</h3>

              <p className="info-description">
                Reach out to us. We would love to hear from you.
              </p>
            </div>

            {/* LOCATION */}
            <div className="info-item">
              <div className="info-icon">📍</div>

              <div>
                <h4>Our Location</h4>
                <p>
                  Plot No 957, Opp. HP Petrol Bunk, Beeramguda,
                  Hyderabad, Telangana 502032
                </p>
              </div>
            </div>

            {/* CLICKABLE PHONE NUMBER */}
            <div className="info-item">
              <div className="info-icon">📞</div>

              <div>
                <h4>Phone Number</h4>
                <a
                  href="tel:+917396261799"
                  className="contact-info-link"
                >
                  +91 7396261799
                </a>
              </div>
            </div>

            {/* CLICKABLE EMAIL ADDRESS */}
            <div className="info-item">
              <div className="info-icon">✉️</div>

              <div>
                <h4>Email Address</h4>
                <a
                  href="mailto:carcraftgarage.services@gmail.com"
                  className="contact-info-link"
                >
                  carcraftgarage.services@gmail.com
                </a>
              </div>
            </div>

            {/* WORKING HOURS */}
            <div className="info-item">
              <div className="info-icon">🕒</div>

              <div>
                <h4>Working Hours</h4>
                <p>Monday – Sunday: 9 AM – 9 PM</p>
              </div>
            </div>

            {/* SOCIAL LINKS */}
            <div className="contact-social">
              <h4>Follow Us</h4>

              <div className="social-links">
                <a
                  href="https://www.facebook.com/share/1GvxpJ6Vwv/"
                  target="_blank"
                  rel="noreferrer"
                >
                  f
                </a>

                <a
                  href="https://www.instagram.com/carcraft.garage?lqvp=ZXV1dDRnanhkcHNp"
                  target="_blank"
                  rel="noreferrer"
                >
                  ◎
                </a>

                <a
                  href="https://youtube.com/@car_craftgarage?si=S473za0NKvdMGDth"
                  target="_blank"
                  rel="noreferrer"
                >
                  Y
                </a>
              </div>
            </div>

            <div className="contact-decoration">CAR CRAFT</div>
          </div>

          {/* CONTACT FORM */}
          <div className="contact-form-box">
            <div className="form-heading">
              <span>WE ARE HERE TO HELP</span>
              <h3>Service Request Form</h3>
              <p>Enter your details below to get started.</p>
            </div>

            {success && (
              <div className="success-message">
                ✓ {success}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* FULL NAME AND EMAIL */}
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address *</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* PHONE AND VEHICLE */}
              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number *</label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    maxLength="10"
                    title="Enter a valid 10-digit phone number"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Vehicle Model *</label>

                  <input
                    type="text"
                    name="vehicle"
                    placeholder="Example: Hyundai i20"
                    value={formData.vehicle}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* SERVICE AND DATE */}
              <div className="form-row">
                <div className="form-group">
                  <label>Select Service *</label>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choose a service</option>
                    <option value="General Service">General Service</option>
                    <option value="Oil Change">Oil Change</option>
                    <option value="Engine Repair">Engine Repair</option>
                    <option value="Brake Service">Brake Service</option>
                    <option value="AC Repair">AC Repair</option>
                    <option value="Car Wash">Car Wash</option>
                    <option value="Wheel Alignment">Wheel Alignment</option>
                    <option value="Battery Replacement">
                      Battery Replacement
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Preferred Date *</label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={getTodayDate()}
                    required
                  />
                </div>
              </div>

              {/* ADDITIONAL DETAILS */}
              <div className="form-group">
                <label>Additional Details</label>

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Describe your vehicle issue or requirements..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="contact-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Send Message"}
                <span>→</span>
              </button>
            </form>
          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="contact-bottom">
          <div>
            <span className="bottom-label">READY TO GET STARTED?</span>
            <h3>Need a Car Service?</h3>
            <p>Book your service appointment with Car Craft today.</p>
          </div>

          <Link to="/get-started">
            Get Started <span>→</span>
          </Link>

          <div className="bottom-decoration">CC</div>
        </div>
      </div>

      <style>{`
        .contact-section {
          position: relative;
          overflow: hidden;
          padding: 35px 5%;
          background: linear-gradient(
            125deg,
            #111827,
            #151b2b 50%,
            #202438
          );
          font-family: Arial, sans-serif;
        }

        .contact-container {
          max-width: 1300px;
          margin: auto;
          position: relative;
          z-index: 2;
        }

        /* BACKGROUND GLOW */
        .contact-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(95px);
          opacity: 0.2;
          pointer-events: none;
        }

        .glow-one {
          width: 320px;
          height: 320px;
          background: #ea652c;
          top: -120px;
          left: -100px;
        }

        .glow-two {
          width: 350px;
          height: 350px;
          background: #7137bd;
          bottom: -180px;
          right: -100px;
        }

        /* HEADING */
        .contact-heading {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 25px;
        }

        .contact-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #ff956c;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 12px;
        }

        .contact-label span {
          width: 23px;
          height: 2px;
          background: #ea652c;
          box-shadow: 0 0 10px #ea652c;
        }

        .contact-heading h2 {
          font-size: clamp(25px, 3vw, 34px);
          color: #ffffff;
          margin: 0 0 8px;
          font-weight: 900;
        }

        .contact-heading strong {
          color: #ff7945;
        }

        .contact-heading > p {
          color: #b7bdcb;
          font-size: 12px;
          line-height: 1.5;
          margin: 0;
        }

        /* MAIN CONTENT */
        .contact-content {
          display: grid;
          grid-template-columns: 0.8fr 1.5fr;
          gap: 16px;
          align-items: stretch;
        }

        /* CONTACT INFORMATION */
        .contact-info {
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            145deg,
            rgba(255,255,255,0.12),
            rgba(255,255,255,0.045)
          );
          border: 1px solid rgba(255,255,255,0.14);
          border-radius: 17px;
          padding: 22px 20px;
          color: white;
          backdrop-filter: blur(12px);
        }

        .contact-info::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, #ea652c, #ffb07e);
        }

        .info-top {
          position: relative;
          z-index: 1;
        }

        .info-tag {
          display: inline-block;
          color: #ff956c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin-bottom: 10px;
        }

        .contact-info h3 {
          font-size: 20px;
          margin: 0 0 10px;
          color: white;
        }

        .info-description {
          color: #b7bdcb;
          font-size: 12px;
          line-height: 1.7;
          margin: 0 0 18px;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 13px;
          position: relative;
          z-index: 1;
          min-width: 0;
        }

        .info-icon {
          background: rgba(234,101,44,0.16);
          border: 1px solid rgba(234,101,44,0.35);
          color: #ff956c;
          min-width: 37px;
          width: 37px;
          height: 37px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          font-size: 16px;
          transition: 0.3s;
          flex-shrink: 0;
        }

        .info-item:hover .info-icon {
          background: #ea652c;
          transform: translateY(-3px);
          box-shadow: 0 5px 18px rgba(234,101,44,0.3);
        }

        .info-item h4 {
          margin: 0 0 4px;
          font-size: 12px;
          color: #fff;
        }

        .info-item p {
          margin: 0;
          color: #b7bdcb;
          font-size: 11px;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        /* CLICKABLE PHONE AND EMAIL LINKS */
        .contact-info-link {
          display: inline-block;
          color: #b7bdcb;
          font-size: 11px;
          line-height: 1.5;
          text-decoration: none;
          overflow-wrap: anywhere;
          transition: 0.3s ease;
        }

        .contact-info-link:hover {
          color: #ff956c;
          text-decoration: underline;
        }

        /* SOCIAL LINKS */
        .contact-social {
          border-top: 1px solid rgba(255,255,255,0.13);
          padding-top: 13px;
          margin-top: 16px;
          position: relative;
          z-index: 1;
        }

        .contact-social h4 {
          color: white;
          font-size: 13px;
          margin: 0 0 9px;
        }

        .social-links {
          display: flex;
          gap: 11px;
        }

        .social-links a {
          width: 32px;
          height: 32px;
          background: rgba(234,101,44,0.18);
          border: 1px solid rgba(234,101,44,0.4);
          color: #ff956c;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          text-decoration: none;
          font-weight: bold;
          transition: 0.3s;
        }

        .social-links a:hover {
          background: #ea652c;
          color: white;
          transform: translateY(-4px);
          box-shadow: 0 5px 15px rgba(234,101,44,0.35);
        }

        .contact-decoration {
          position: absolute;
          right: 5px;
          bottom: -15px;
          font-size: 49px;
          font-weight: 900;
          color: rgba(255,255,255,0.035);
          pointer-events: none;
        }

        /* FORM BOX */
        .contact-form-box {
          min-width: 0;
          background: linear-gradient(
            145deg,
            #ffffff,
            #f5f6fa
          );
          padding: 23px;
          border-radius: 17px;
          border: 1px solid rgba(255,255,255,0.5);
          box-shadow: 0 15px 40px rgba(0,0,0,0.15);
        }

        .form-heading > span {
          color: #ea652c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .contact-form-box h3 {
          color: #151b2b;
          font-size: 20px;
          margin: 5px 0;
          font-weight: 800;
        }

        .contact-form-box > .form-heading > p {
          color: #777;
          font-size: 12px;
          margin: 0 0 16px;
        }

        /* SUCCESS MESSAGE */
        .success-message {
          background: #e5f8eb;
          color: #188344;
          padding: 13px;
          border-radius: 8px;
          font-size: 13px;
          margin-bottom: 20px;
          border-left: 4px solid #22c55e;
          overflow-wrap: anywhere;
        }

        /* FORM FIELDS */
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          margin-bottom: 12px;
          min-width: 0;
        }

        .form-group label {
          color: #202438;
          font-size: 11px;
          font-weight: 800;
          margin-bottom: 5px;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
          padding: 9px 11px;
          border: 1px solid #e0e2e8;
          border-radius: 7px;
          background: #ffffff;
          font-size: 12px;
          font-family: Arial, sans-serif;
          outline: none;
          transition: 0.3s;
          color: #151b2b;
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: #a0a4ad;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #ea652c;
          box-shadow: 0 0 0 3px rgba(234,101,44,0.12);
          background: #fffaf7;
        }

        .form-group textarea {
          resize: vertical;
          min-height: 75px;
        }

        /* SUBMIT BUTTON */
        .contact-submit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          background: linear-gradient(135deg, #ea652c, #ff8a4c);
          color: white;
          border: none;
          padding: 10px 19px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          transition: 0.3s;
          box-shadow: 0 7px 20px rgba(234,101,44,0.25);
        }

        .contact-submit-btn span {
          font-size: 18px;
        }

        .contact-submit-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(234,101,44,0.4);
        }

        .contact-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        /* BOTTOM CTA */
        .contact-bottom {
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            110deg,
            #252b3e,
            #151b2b 65%,
            #292337
          );
          border: 1px solid rgba(255,255,255,0.13);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 18px 23px;
          border-radius: 15px;
          margin-top: 20px;
        }

        .bottom-label {
          color: #ff956c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .contact-bottom h3 {
          color: white;
          font-size: 19px;
          margin: 5px 0;
        }

        .contact-bottom p {
          color: #b7bdcb;
          font-size: 11px;
          margin: 0;
        }

        .contact-bottom a {
          position: relative;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: linear-gradient(135deg, #ea652c, #ff8a4c);
          color: white;
          padding: 10px 18px;
          text-decoration: none;
          border-radius: 7px;
          font-size: 12px;
          font-weight: 800;
          white-space: nowrap;
          transition: 0.3s;
        }

        .contact-bottom a:hover {
          background: white;
          color: #ea652c;
          transform: translateY(-3px);
        }

        .contact-bottom a span {
          font-size: 17px;
        }

        .bottom-decoration {
          position: absolute;
          right: 20%;
          bottom: -30px;
          color: rgba(255,255,255,0.035);
          font-size: 100px;
          font-weight: 900;
          pointer-events: none;
        }

        /* TABLET */
        @media (max-width: 900px) {
          .contact-content {
            grid-template-columns: 1fr;
          }

          .contact-info {
            padding: 22px;
          }
        }

        /* MOBILE PORTRAIT */
        @media (max-width: 600px) {
          .contact-section {
            padding: 25px 4%;
          }

          .contact-container {
            width: 100%;
          }

          .contact-heading {
            margin-bottom: 18px;
            padding: 0 5px;
          }

          .contact-label {
            font-size: 9px;
            gap: 7px;
            letter-spacing: 1.5px;
            margin-bottom: 9px;
          }

          .contact-label span {
            width: 17px;
          }

          .contact-heading h2 {
            font-size: clamp(21px, 6vw, 25px);
            line-height: 1.25;
          }

          .contact-heading > p {
            font-size: 11px;
            line-height: 1.6;
            max-width: 360px;
            margin: 0 auto;
          }

          .contact-content {
            grid-template-columns: minmax(0, 1fr);
            gap: 14px;
          }

          .contact-info,
          .contact-form-box {
            width: 100%;
            min-width: 0;
            box-sizing: border-box;
            padding: 17px 14px;
            border-radius: 13px;
          }

          .info-tag {
            font-size: 9px;
            margin-bottom: 7px;
          }

          .contact-info h3,
          .contact-form-box h3 {
            font-size: 17px;
          }

          .info-description {
            font-size: 11px;
            margin-bottom: 14px;
          }

          .info-item {
            align-items: flex-start;
            gap: 9px;
            margin-bottom: 12px;
          }

          .info-icon {
            width: 32px;
            min-width: 32px;
            height: 32px;
            font-size: 14px;
            border-radius: 8px;
          }

          .info-item h4 {
            font-size: 11px;
          }

          .info-item p,
          .contact-info-link {
            font-size: 10px;
            line-height: 1.5;
          }

          .contact-social {
            margin-top: 13px;
            padding-top: 11px;
          }

          .contact-social h4 {
            font-size: 12px;
          }

          .social-links {
            gap: 9px;
          }

          .social-links a {
            width: 29px;
            height: 29px;
            font-size: 12px;
          }

          .contact-decoration {
            font-size: 36px;
            bottom: -10px;
          }

          .form-heading > span {
            font-size: 9px;
            letter-spacing: 1px;
          }

          .contact-form-box > .form-heading > p {
            font-size: 11px;
            margin-bottom: 13px;
          }

          .success-message {
            padding: 10px;
            font-size: 11px;
            margin-bottom: 13px;
          }

          .form-row {
            grid-template-columns: minmax(0, 1fr);
            gap: 0;
          }

          .form-group {
            margin-bottom: 10px;
          }

          .form-group label {
            font-size: 10px;
            margin-bottom: 4px;
          }

          .form-group input,
          .form-group select,
          .form-group textarea {
            padding: 10px;
            font-size: 12px;
            border-radius: 6px;
          }

          .form-group textarea {
            min-height: 65px;
          }

          .contact-submit-btn {
            width: 100%;
            padding: 11px 15px;
            font-size: 11px;
            gap: 10px;
          }

          .contact-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
            padding: 16px;
            margin-top: 14px;
            border-radius: 12px;
          }

          .bottom-label {
            font-size: 9px;
            letter-spacing: 1px;
          }

          .contact-bottom h3 {
            font-size: 17px;
          }

          .contact-bottom p {
            font-size: 10px;
            line-height: 1.5;
          }

          .contact-bottom a {
            width: 100%;
            box-sizing: border-box;
            justify-content: center;
            padding: 10px 14px;
            font-size: 11px;
          }

          .bottom-decoration {
            right: 5%;
            bottom: -18px;
            font-size: 55px;
          }
        }

        /* EXTRA SMALL MOBILE */
        @media (max-width: 380px) {
          .contact-section {
            padding: 22px 3%;
          }

          .contact-heading h2 {
            font-size: 21px;
          }

          .contact-info,
          .contact-form-box {
            padding: 15px 12px;
          }

          .info-item {
            gap: 7px;
          }

          .info-icon {
            width: 29px;
            min-width: 29px;
            height: 29px;
            font-size: 13px;
          }

          .contact-info-link {
            font-size: 9px;
          }

          .form-group input,
          .form-group select,
          .form-group textarea {
            font-size: 11px;
          }

          .contact-bottom {
            padding: 14px;
          }
        }

        /* MOBILE LANDSCAPE */
        @media (max-width: 950px) and (orientation: landscape) {
          .contact-section {
            padding: 22px 4%;
          }

          .contact-heading {
            margin-bottom: 16px;
          }

          .contact-heading h2 {
            font-size: 23px;
          }

          .contact-content {
            grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.4fr);
            gap: 12px;
            align-items: start;
          }

          .contact-info,
          .contact-form-box {
            min-width: 0;
            padding: 15px;
          }

          .contact-info h3,
          .contact-form-box h3 {
            font-size: 16px;
          }

          .info-item {
            gap: 8px;
            margin-bottom: 9px;
          }

          .info-icon {
            width: 30px;
            min-width: 30px;
            height: 30px;
            font-size: 13px;
          }

          .info-item p,
          .contact-info-link {
            font-size: 10px;
          }

          .form-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
          }

          .form-group {
            margin-bottom: 9px;
          }

          .form-group input,
          .form-group select,
          .form-group textarea {
            padding: 8px;
            font-size: 11px;
          }

          .contact-submit-btn {
            padding: 9px 14px;
          }

          .contact-bottom {
            padding: 14px 17px;
            margin-top: 13px;
          }
        }

        /* VERY SHORT LANDSCAPE SCREENS */
        @media (max-width: 950px) and (orientation: landscape) and (max-height: 500px) {
          .contact-section {
            padding-top: 16px;
            padding-bottom: 16px;
          }

          .contact-heading h2 {
            font-size: 21px;
          }

          .contact-heading > p {
            font-size: 10px;
          }

          .contact-info,
          .contact-form-box {
            padding: 12px;
          }

          .contact-bottom {
            padding: 12px 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .info-icon,
          .social-links a,
          .contact-submit-btn,
          .contact-bottom a {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

export default ContactUs;
