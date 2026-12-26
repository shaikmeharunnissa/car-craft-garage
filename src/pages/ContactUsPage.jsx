
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import carCraftWorkshop from "../assets/car-craft-workshop.png";

function ContactUsPage() {
  const GOOGLE_SHEET_URL =
    "https://script.google.com/macros/s/AKfycbypucnFpwxBJjM_YAJBDDCZ4lF0W154fGvlMcP2tQck8_Ms-GOXHoQ5-DvFU_soJlm6/exec";

  const EMAILJS_SERVICE_ID = "service_r0bquda";
  const EMAILJS_TEMPLATE_ID = "template_o7uwmb8";
  const EMAILJS_PUBLIC_KEY = "7pdvdp3ENkbRmY_r0";

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    service: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setSubmitMessage("");
  };

  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitMessage("");

    const messageId = Date.now();

    const newMessage = {
      id: messageId,
      ...formData,
      dateSubmitted: new Date().toLocaleDateString(),
      status: "New",
    };

    // SAVE IN LOCAL STORAGE
    try {
      const existingMessages =
        JSON.parse(localStorage.getItem("carCraftMessages")) || [];

      existingMessages.push(newMessage);

      localStorage.setItem(
        "carCraftMessages",
        JSON.stringify(existingMessages)
      );
    } catch (error) {
      console.error("Local storage save error:", error);
    }

    // SEND EMAIL THROUGH EMAILJS
    let emailSent = false;

    try {
      const emailParams = {
        bookingId: String(messageId),
        name: formData.name,
        email: formData.email,
        customer_email: formData.email,
        phone: formData.phone,
        vehicle: formData.vehicle,
        service: formData.service,
        date: formData.date,
        message: formData.message || "No additional details provided",
        time: new Date().toLocaleString(),
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        emailParams,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      emailSent = true;
      console.log("Contact enquiry email sent successfully.");
    } catch (error) {
      console.error("EmailJS contact enquiry error:", error);
    }

    // SEND CONTACT ENQUIRY TO GOOGLE SHEETS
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
    } catch (error) {
      console.error("Google Sheets submission error:", error);
    }

    // DISPLAY SUBMISSION STATUS
    if (emailSent && sheetRequested) {
      setSubmitMessage(
        "Thank you! Your message was submitted and the email notification was sent."
      );
    } else if (sheetRequested) {
      setSubmitMessage(
        "Your enquiry was sent for Google Sheets processing, but the email notification failed. Please check EmailJS Email History."
      );
    } else if (emailSent) {
      setSubmitMessage(
        "Your email notification was sent, but the Google Sheets request failed. Please contact our team if needed."
      );
    } else {
      setSubmitMessage(
        "Your enquiry was saved on this device, but online notifications could not be sent. Please contact us directly."
      );
    }

    // RESET FORM
    setFormData({
      name: "",
      email: "",
      phone: "",
      vehicle: "",
      service: "",
      date: "",
      message: "",
    });

    setIsSubmitting(false);
  };

  return (
    <div className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="hero-overlay"></div>

        <div className="contact-hero-content">
          <span className="hero-tag">LET'S CONNECT WITH US</span>

          <h1>
            Get In Touch
            <br />
            With <span>Car Craft.</span>
          </h1>

          <p>
            Your vehicle deserves the best care. Connect with our
            team for expert assistance, professional servicing
            and reliable support.
          </p>

          <a href="#contact-details" className="hero-btn">
            Contact Our Team <span>→</span>
          </a>

          <div className="hero-trust">
            <div>
              <strong>Expert</strong>
              <small>Technicians</small>
            </div>

            <div>
              <strong>Quality</strong>
              <small>Service</small>
            </div>

            <div>
              <strong>Trusted</strong>
              <small>Support</small>
            </div>
          </div>
        </div>

        <div className="hero-decoration">CAR CRAFT</div>
      </section>

      {/* INTRO SECTION */}
      <section className="contact-intro">
        <span className="section-tag">CONTACT CAR CRAFT</span>

        <h2>
          We're Here To <span>Help You</span>
        </h2>

        <p>
          Have questions about our services, vehicle maintenance
          or bookings? Our friendly team is ready to assist you.
        </p>
      </section>

      {/* CONTACT DETAILS AND FORM */}
      <section className="contact-details" id="contact-details">

        {/* LEFT SIDE */}
        <div className="contact-left">

          <div className="contact-left-heading">
            <span className="section-tag">GET IN TOUCH</span>

            <h2>
              Let's Talk About
              <br />
              Your <span>Vehicle.</span>
            </h2>

            <p>
              Reach out to us through any of the following
              channels. We are always happy to help.
            </p>
          </div>

          {/* LOCATION */}
          <div className="contact-info-card">
            <div className="contact-icon">📍</div>

            <div>
              <h3>Our Location</h3>

              <p>
                Plot No 957, Opp. HP Petrol Bunk,
                Beeramguda, Hyderabad, Telangana 502032
              </p>

              <a
                href="https://maps.app.goo.gl/PyuGLH3xDZjjZCp69"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions →
              </a>
            </div>
          </div>

          {/* PHONE */}
          <div className="contact-info-card">
            <div className="contact-icon">📞</div>

            <div>
              <h3>Phone Number</h3>

              <p>
                <a
                  className="contact-direct-link"
                  href="tel:+917396261799"
                >
                  +91 7396261799
                </a>
              </p>

              <a href="tel:+917396261799">Call Us →</a>
            </div>
          </div>

          {/* EMAIL */}
          <div className="contact-info-card">
            <div className="contact-icon">✉️</div>

            <div>
              <h3>Email Address</h3>

              <p>
                <a
                  className="contact-direct-link"
                  href="mailto:carcraftgarage.services@gmail.com"
                >
                  carcraftgarage.services@gmail.com
                </a>
              </p>

              <a href="mailto:carcraftgarage.services@gmail.com">
                Send Email →
              </a>
            </div>
          </div>

          {/* WORKING HOURS */}
          <div className="contact-info-card">
            <div className="contact-icon">🕒</div>

            <div>
              <h3>Working Hours</h3>
              <p>Monday – Sunday</p>
              <p>9:00 AM – 9:00 PM</p>
            </div>
          </div>

          {/* SOCIAL LINKS */}
          <div className="contact-social">
            <h3>Connect With Us</h3>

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
        </div>

        {/* RIGHT SIDE - CONTACT FORM */}
        <div className="contact-form-container">

          <div className="form-top">
            <div>
              <span className="section-tag">SEND US A MESSAGE</span>

              <h2>Let's Start a Conversation</h2>

              <p>
                Fill in your details and our team will get back to you.
              </p>
            </div>

            <div className="form-icon">✉</div>
          </div>

          <form onSubmit={handleSubmit}>

            {/* NAME AND EMAIL */}
            <div className="contact-form-row">

              <div className="contact-input-group">
                <label>Full Name *</label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="contact-input-group">
                <label>Email Address *</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* PHONE AND VEHICLE */}
            <div className="contact-form-row">

              <div className="contact-input-group">
                <label>Phone Number *</label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => {
                    const value = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10);

                    setFormData({
                      ...formData,
                      phone: value,
                    });

                    setSubmitMessage("");
                  }}
                  placeholder="Enter your 10-digit phone number"
                  inputMode="numeric"
                  autoComplete="tel"
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  title="Enter a valid Indian 10-digit mobile number"
                  required
                />
              </div>

              <div className="contact-input-group">
                <label>Vehicle Model *</label>

                <input
                  type="text"
                  name="vehicle"
                  value={formData.vehicle}
                  onChange={handleChange}
                  placeholder="Example: Hyundai i20"
                  required
                />
              </div>
            </div>

            {/* SERVICE AND DATE */}
            <div className="contact-form-row">

              <div className="contact-input-group">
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

              <div className="contact-input-group">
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
            <div className="contact-input-group">
              <label>Additional Details</label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your vehicle issue or requirements..."
                rows="4"
              ></textarea>
            </div>

            {submitMessage && (
              <div
                className="contact-submit-message"
                role="status"
                aria-live="polite"
              >
                {submitMessage}
              </div>
            )}

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Send Message"}
              {!isSubmitting && <span>→</span>}
            </button>

            <p className="form-note">
              🔒 Your information is kept private and secure.
            </p>
          </form>
        </div>
      </section>

      {/* MAP AND SHOWROOM SECTION */}
      <section className="contact-map-section">

        <div className="map-heading">
          <div>
            <span className="section-tag">FIND OUR LOCATION</span>

            <h2>
              Visit <span>Car Craft</span>
            </h2>

            <p>
              Find us easily and visit our showroom for
              professional automobile services.
            </p>
          </div>

          <a
            href="https://maps.app.goo.gl/PyuGLH3xDZjjZCp69"
            target="_blank"
            rel="noopener noreferrer"
            className="map-directions-btn"
          >
            Get Directions →
          </a>
        </div>

        <div className="location-grid">

          {/* GOOGLE MAP */}
          <div className="map-container">
            <iframe
              title="Car Craft Garage Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d46368.006788651124!2d78.2572804!3d17.528772!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91c6c591a3f7%3A0xa1bae025d6fecd63!2sCar%20Craft%20Garage!5e1!3m2!1sen!2sin!4v1797483676412!5m2!1sen!2sin"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>

          {/* SHOWROOM IMAGE */}
          <div className="showroom-image-card">
            <img
              src={carCraftWorkshop}
              alt="Car Craft showroom at Beeramguda"
            />

            <div className="showroom-image-overlay">
              <span>WELCOME TO</span>
              <h3>CAR CRAFT</h3>
              <p>Your Trusted Automobile Service Partner</p>
            </div>
          </div>
        </div>

        {/* ADDRESS */}
        <div className="map-address">
          <span>📍</span>
          Plot No 957, Opp. HP Petrol Bunk, Beeramguda,
          Hyderabad, Telangana 502032
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="contact-cta">
        <div className="cta-content">
          <span className="section-tag">
            YOUR CAR DESERVES THE BEST
          </span>

          <h2>
            Ready To Give Your Car
            <br />
            The <span>Best Care?</span>
          </h2>

          <p>
            Book your vehicle service today and experience
            professional care with Car Craft.
          </p>

          <div className="cta-buttons">
            <a href="/get-started" className="cta-primary">
              Book A Service →
            </a>

            <a href="/services" className="cta-secondary">
              Explore Services
            </a>
          </div>
        </div>
      </section>

      {/* INLINE CSS */}
      <style>{`
        .contact-page {
          font-family: Arial, sans-serif;
          color: #151b2b;
          background: #fff;
          overflow: hidden;
          width: 100%;
        }

        .contact-page * {
          box-sizing: border-box;
        }

        .contact-page a {
          text-decoration: none;
        }

        .hero-tag,
        .section-tag {
          color: #ea652c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        /* HERO */

        .contact-hero {
          position: relative;
          min-height: 350px;
          display: flex;
          align-items: center;
          padding: 42px 7%;
          background:
            url("https://www.shutterstock.com/image-photo/our-contact-channels-telephone-business-260nw-2633128017.jpg")
            center/cover no-repeat;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(10,15,30,.96),
            rgba(10,15,30,.82),
            rgba(10,15,30,.4)
          );
        }

        .contact-hero-content {
          position: relative;
          z-index: 2;
          max-width: 620px;
          color: white;
          animation: contactFade .8s ease;
        }

        .contact-hero h1 {
          font-size: clamp(30px, 3.2vw, 42px);
          line-height: 1.1;
          margin: 11px 0;
          font-weight: 900;
        }

        .contact-hero h1 span,
        .contact-intro h2 span,
        .contact-left-heading h2 span,
        .map-heading h2 span,
        .contact-cta h2 span {
          color: #ea652c;
        }

        .contact-hero-content > p {
          max-width: 540px;
          color: #d6d9e0;
          font-size: 13px;
          line-height: 1.55;
          margin-bottom: 15px;
        }

        .hero-btn {
          display: inline-flex;
          gap: 12px;
          align-items: center;
          padding: 10px 18px;
          background: linear-gradient(135deg,#ff8145,#ea652c);
          color: white;
          font-size: 12px;
          font-weight: bold;
          border-radius: 6px;
          transition: .3s;
        }

        .hero-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 22px rgba(234,101,44,.4);
        }

        .hero-trust {
          display: flex;
          gap: 30px;
          margin-top: 20px;
          padding-top: 13px;
          border-top: 1px solid rgba(255,255,255,.2);
          max-width: 460px;
        }

        .hero-trust div {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .hero-trust strong {
          color: white;
          font-size: 13px;
        }

        .hero-trust small {
          color: #aeb4c2;
          font-size: 10px;
        }

        .hero-decoration {
          position: absolute;
          right: -20px;
          bottom: 15px;
          color: rgba(255,255,255,.035);
          font-size: clamp(60px,10vw,130px);
          font-weight: 900;
          pointer-events: none;
        }

        /* INTRO */

        .contact-intro {
          max-width: 800px;
          margin: auto;
          text-align: center;
          padding: 28px 20px 12px;
        }

        .contact-intro h2 {
          font-size: clamp(24px, 2.6vw, 32px);
          margin: 7px 0;
        }

        .contact-intro p {
          color: #737987;
          line-height: 1.6;
          font-size: 12px;
          margin: 0;
        }

        /* CONTACT DETAILS */

        .contact-details {
          max-width: 1300px;
          margin: auto;
          padding: 20px 5% 32px;
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          gap: 25px;
          align-items: start;
        }

        .contact-left {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .contact-left-heading {
          margin-bottom: 12px;
        }

        .contact-left-heading h2 {
          font-size: 26px;
          line-height: 1.2;
          margin: 7px 0;
        }

        .contact-left-heading p {
          color: #777e8d;
          line-height: 1.6;
          font-size: 12px;
          margin: 0;
        }

        /* INFO CARDS */

        .contact-info-card {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 10px 12px;
          margin-bottom: 8px;
          background: linear-gradient(135deg,#fff,#fff8f4);
          border: 1px solid #f1e5df;
          border-radius: 9px;
          transition: .3s;
          min-width: 0;
        }

        .contact-info-card:hover {
          transform: translateX(4px);
          border-color: #ea652c;
          box-shadow: 0 7px 20px rgba(234,101,44,.1);
        }

        .contact-icon {
          flex-shrink: 0;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg,#ff8145,#ea652c);
          border-radius: 8px;
          font-size: 16px;
        }

        .contact-info-card h3 {
          font-size: 13px;
          margin: 1px 0 5px;
        }

        .contact-info-card p {
          color: #737987;
          font-size: 11px;
          line-height: 1.5;
          margin: 3px 0;
          overflow-wrap: anywhere;
        }

        .contact-info-card a {
          display: inline-block;
          color: #ea652c;
          font-size: 10px;
          font-weight: 800;
          margin-top: 4px;
        }

        .contact-info-card a.contact-direct-link {
          color: #737987;
          font-size: 11px;
          font-weight: 500;
          margin-top: 0;
          overflow-wrap: anywhere;
        }

        .contact-info-card a.contact-direct-link:hover {
          color: #ea652c;
          text-decoration: underline;
        }

        .contact-social {
          margin-top: 8px;
        }

        .contact-social h3 {
          font-size: 13px;
          margin-bottom: 8px;
        }

        .social-links {
          display: flex;
          gap: 8px;
        }

        .social-links a {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background: #151b2b;
          color: white;
          font-size: 13px;
          font-weight: bold;
          transition: .3s;
        }

        .social-links a:hover {
          background: #ea652c;
          transform: translateY(-3px);
        }

        /* CONTACT FORM */

        .contact-form-container {
          position: relative;
          padding: 22px;
          border-radius: 12px;
          background: white;
          border: 1px solid #f1e5df;
          box-shadow: 0 10px 30px rgba(21,27,43,.07);
          overflow: hidden;
          min-width: 0;
        }

        .contact-form-container::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg,#ea652c,#ffb18d,#ea652c);
        }

        .form-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }

        .form-top h2 {
          font-size: 20px;
          margin: 6px 0;
          color: #151b2b;
        }

        .form-top p {
          color: #858b98;
          font-size: 11px;
          margin: 0;
          line-height: 1.5;
        }

        .form-icon {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          background: #fff0e9;
          color: #ea652c;
          font-size: 19px;
        }

        .contact-form-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }

        .contact-input-group {
          display: flex;
          flex-direction: column;
          gap: 5px;
          margin-bottom: 10px;
          min-width: 0;
        }

        .contact-input-group label {
          color: #303747;
          font-size: 11px;
          font-weight: 750;
        }

        .contact-input-group input,
        .contact-input-group select,
        .contact-input-group textarea {
          width: 100%;
          min-width: 0;
          padding: 9px 10px;
          border: 1px solid #e4e5e9;
          background: #fafbfc;
          color: #151b2b;
          border-radius: 7px;
          font-family: inherit;
          font-size: 11px;
          transition: .3s;
        }

        .contact-input-group input:focus,
        .contact-input-group select:focus,
        .contact-input-group textarea:focus {
          outline: none;
          border-color: #ea652c;
          background: white;
          box-shadow: 0 0 0 3px rgba(234,101,44,.08);
        }

        .contact-input-group textarea {
          resize: vertical;
          min-height: 70px;
        }

        .contact-submit-message {
          margin: 0 0 10px;
          padding: 10px 12px;
          border-radius: 7px;
          background: #fff0e9;
          border: 1px solid #f3c5b1;
          color: #7d3518;
          font-size: 11px;
          line-height: 1.5;
        }

        .contact-submit-btn {
          width: 100%;
          padding: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: none;
          border-radius: 7px;
          background: linear-gradient(135deg,#ff8145,#ea652c);
          color: white;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          transition: .3s;
        }

        .contact-submit-btn:hover {
          background: #151b2b;
          transform: translateY(-2px);
        }

        .contact-submit-btn:disabled {
          opacity: .7;
          cursor: not-allowed;
          transform: none;
        }

        .form-note {
          color: #9298a4;
          font-size: 9px;
          text-align: center;
          margin: 9px 0 0;
        }

        /* MAP SECTION */

        .contact-map-section {
          padding: 27px 5%;
          background: linear-gradient(135deg,#f7f8fb,#fff3ed);
        }

        .map-heading {
          max-width: 1050px;
          margin: 0 auto 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .map-heading h2 {
          font-size: 25px;
          margin: 6px 0;
          color: #151b2b;
        }

        .map-heading p {
          color: #737987;
          font-size: 11px;
          line-height: 1.5;
          margin: 0;
        }

        .map-directions-btn {
          flex-shrink: 0;
          display: inline-block;
          background: #151b2b;
          color: white;
          padding: 10px 15px;
          border-radius: 7px;
          font-size: 11px;
          font-weight: bold;
          transition: .3s;
        }

        .map-directions-btn:hover {
          background: #ea652c;
          transform: translateY(-2px);
        }

        /* MAP AND SHOWROOM IMAGE */

        .location-grid {
          max-width: 1050px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
          align-items: stretch;
        }

        .map-container,
        .showroom-image-card {
          height: 245px;
          min-width: 0;
          overflow: hidden;
          border: 3px solid white;
          border-radius: 11px;
          box-shadow: 0 8px 25px rgba(21,27,43,.1);
        }

        .map-container iframe {
          width: 100%;
          height: 100%;
          display: block;
        }

        .showroom-image-card {
          position: relative;
        }

        .showroom-image-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .5s ease;
        }

        .showroom-image-card:hover img {
          transform: scale(1.05);
        }

        .showroom-image-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 17px;
          color: white;
          background: linear-gradient(
            transparent 35%,
            rgba(10,15,30,.9)
          );
        }

        .showroom-image-overlay span {
          color: #ff925e;
          font-size: 9px;
          font-weight: bold;
          letter-spacing: 1.5px;
        }

        .showroom-image-overlay h3 {
          font-size: 23px;
          margin: 5px 0;
          font-weight: 900;
        }

        .showroom-image-overlay p {
          font-size: 10px;
          margin: 0;
          color: #e5e5e5;
        }

        .map-address {
          max-width: 1050px;
          margin: 10px auto 0;
          padding: 10px 13px;
          display: flex;
          align-items: center;
          gap: 8px;
          background: white;
          border-radius: 8px;
          color: #555e6d;
          font-size: 11px;
          line-height: 1.5;
        }

        /* CTA */

        .contact-cta {
          padding: 36px 20px;
          text-align: center;
          color: white;
          background:
            radial-gradient(circle at 15% 20%,rgba(234,101,44,.2),transparent 30%),
            radial-gradient(circle at 85% 80%,rgba(93,105,160,.18),transparent 30%),
            linear-gradient(135deg,#101625,#1b2438);
        }

        .cta-content {
          max-width: 750px;
          margin: auto;
        }

        .contact-cta h2 {
          font-size: clamp(23px,2vw,30px);
          line-height: 1.2;
          margin: 9px 0;
        }

        .contact-cta p {
          max-width: 570px;
          margin: 0 auto 15px;
          color: #c2c7d2;
          font-size: 11px;
          line-height: 1.6;
        }

        .cta-buttons {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .cta-primary,
        .cta-secondary {
          display: inline-block;
          padding: 10px 18px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 800;
          transition: .3s;
        }

        .cta-primary {
          background: #ea652c;
          color: white;
        }

        .cta-primary:hover {
          background: white;
          color: #ea652c;
          transform: translateY(-2px);
        }

        .cta-secondary {
          color: white;
          border: 1px solid rgba(255,255,255,.45);
        }

        .cta-secondary:hover {
          background: white;
          color: #151b2b;
          transform: translateY(-2px);
        }

        @keyframes contactFade {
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

        @media (max-width: 950px) {
          .contact-details {
            grid-template-columns: 1fr;
            max-width: 750px;
            padding: 18px 4% 28px;
            gap: 20px;
          }

          .contact-hero {
            min-height: 330px;
          }

          .location-grid {
            gap: 11px;
          }

          .map-container,
          .showroom-image-card {
            height: 205px;
          }
        }

        /* MOBILE */

        @media (max-width: 768px) {
          .contact-hero {
            min-height: 315px;
            padding: 32px 22px;
          }

          .contact-hero h1 {
            font-size: 32px;
          }

          .contact-hero-content > p {
            max-width: 470px;
            font-size: 11px;
          }

          .hero-btn {
            padding: 10px 16px;
            font-size: 11px;
          }

          .hero-trust {
            gap: 20px;
            margin-top: 16px;
            padding-top: 11px;
          }

          .hero-trust strong {
            font-size: 11px;
          }

          .hero-trust small {
            font-size: 9px;
          }

          .contact-intro {
            padding: 23px 16px 9px;
          }

          .contact-intro h2 {
            font-size: 23px;
          }

          .contact-intro p {
            font-size: 11px;
          }

          .contact-details {
            padding: 16px 15px 25px;
            gap: 18px;
          }

          .contact-left-heading h2 {
            font-size: 23px;
          }

          .contact-left-heading p {
            font-size: 11px;
          }

          .contact-info-card {
            padding: 9px 10px;
            margin-bottom: 7px;
          }

          .contact-info-card h3 {
            font-size: 12px;
          }

          .contact-info-card p,
          .contact-info-card a.contact-direct-link {
            font-size: 10px;
          }

          .contact-form-container {
            padding: 18px 14px;
          }

          .form-top h2 {
            font-size: 17px;
          }

          .form-top p {
            font-size: 10px;
          }

          .form-icon {
            width: 34px;
            height: 34px;
            font-size: 17px;
          }

          .contact-form-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
          }

          .contact-input-group label {
            font-size: 10px;
          }

          .contact-input-group input,
          .contact-input-group select,
          .contact-input-group textarea {
            font-size: 10px;
            padding: 9px 8px;
          }

          .contact-map-section {
            padding: 22px 14px;
          }

          .map-heading {
            gap: 10px;
            margin-bottom: 12px;
          }

          .map-heading h2 {
            font-size: 22px;
          }

          .map-heading p {
            font-size: 10px;
          }

          .map-directions-btn {
            padding: 9px 13px;
            font-size: 10px;
          }

          /* Keep map and image side by side */
          .location-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }

          .map-container,
          .showroom-image-card {
            height: 155px;
            border-width: 2px;
            border-radius: 8px;
          }

          .showroom-image-overlay {
            padding: 9px;
          }

          .showroom-image-overlay span {
            font-size: 7px;
            letter-spacing: 1px;
          }

          .showroom-image-overlay h3 {
            font-size: 15px;
            margin: 4px 0;
          }

          .showroom-image-overlay p {
            font-size: 8px;
            line-height: 1.3;
          }

          .map-address {
            padding: 8px 9px;
            font-size: 9px;
            gap: 6px;
          }

          .contact-cta {
            padding: 28px 15px;
          }

          .contact-cta h2 {
            font-size: 23px;
          }

          .contact-cta p {
            font-size: 10px;
          }

          .cta-primary,
          .cta-secondary {
            padding: 10px 15px;
            font-size: 10px;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 480px) {
          .contact-hero {
            min-height: 295px;
            padding: 28px 17px;
          }

          .contact-hero h1 {
            font-size: 29px;
          }

          .hero-trust {
            gap: 15px;
          }

          .contact-details {
            padding-left: 12px;
            padding-right: 12px;
          }

          .contact-form-row {
            gap: 7px;
          }

          .contact-input-group input,
          .contact-input-group select {
            padding: 8px 6px;
            font-size: 9px;
          }

          .location-grid {
            gap: 7px;
          }

          .map-container,
          .showroom-image-card {
            height: 132px;
          }

          .showroom-image-overlay h3 {
            font-size: 13px;
          }

          .showroom-image-overlay p {
            font-size: 7px;
          }

          .map-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .map-directions-btn {
            align-self: flex-start;
          }

          .cta-buttons {
            flex-direction: column;
          }

          .cta-primary,
          .cta-secondary {
            width: 100%;
            text-align: center;
          }
        }

        /* EXTRA SMALL MOBILE */

        @media (max-width: 360px) {
          .contact-hero h1 {
            font-size: 26px;
          }

          .hero-trust {
            gap: 11px;
          }

          .contact-form-container {
            padding: 15px 10px;
          }

          .contact-form-row {
            grid-template-columns: 1fr;
          }

          .map-container,
          .showroom-image-card {
            height: 115px;
          }

          .showroom-image-overlay {
            padding: 6px;
          }
        }

        /* LANDSCAPE PHONES */

        @media (max-width: 950px) and (orientation: landscape) {
          .location-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .map-container,
          .showroom-image-card {
            height: 175px;
          }

          .contact-hero {
            min-height: 270px;
          }

          .contact-details {
            gap: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-page *,
          .contact-page *::before,
          .contact-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}

export default ContactUsPage;
