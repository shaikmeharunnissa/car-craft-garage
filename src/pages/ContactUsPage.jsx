
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import carCraftWorkshop from "../assets/car-craft-workshop.png";

function ContactUsPage() {
  const GOOGLE_SHEET_URL =
    "https://script.google.com/macros/s/AKfycbypucnFpwxBJjM_YAJBDDCZ4lF0W154fGvlMcP2tQck8_Ms-GOXHoQ5-DvFU_soJlm6/exec";

  // EMAILJS CONFIGURATION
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

  // CONTACT FORM SUBMISSION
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
        message:
          formData.message || "No additional details provided",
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

      // no-cors response is opaque; confirm by checking the Sheet itself.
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

              <a href="tel:+917396261799">
                Call Us →
              </a>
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
              <span className="section-tag">
                SEND US A MESSAGE
              </span>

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
                  <option value="Battery Replacement">Battery Replacement</option>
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
            <span className="section-tag">
              FIND OUR LOCATION
            </span>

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

          {/* LEFT - GOOGLE MAP */}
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

          {/* RIGHT - SHOWROOM IMAGE */}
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
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        /* HERO */

        .contact-hero {
          position: relative;
          min-height: 420px;
          display: flex;
          align-items: center;
          padding: 55px 8%;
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
          font-size: clamp(15px,2vw,32px);
          line-height: 1.1;
          margin: 15px 0;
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
          font-size: 14px;
          line-height: 1.7;
          margin-bottom: 20px;
        }

        .hero-btn {
          display: inline-flex;
          gap: 15px;
          align-items: center;
          padding: 12px 22px;
          background: linear-gradient(135deg,#ff8145,#ea652c);
          color: white;
          font-size: 13px;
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
          gap: 35px;
          margin-top: 28px;
          padding-top: 18px;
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
          font-size: 14px;
        }

        .hero-trust small {
          color: #aeb4c2;
          font-size: 11px;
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
          padding: 38px 20px 20px;
        }

        .contact-intro h2 {
          font-size: clamp(26px,3vw,36px);
          margin: 10px 0;
        }

        .contact-intro p {
          color: #737987;
          line-height: 1.7;
          font-size: 13px;
          margin: 0;
        }

        /* CONTACT DETAILS */

        .contact-details {
          max-width: 1300px;
          margin: auto;
          padding: 25px 5% 45px;
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          gap: 35px;
          align-items: start;
        }

        .contact-left {
          display: flex;
          flex-direction: column;
        }

        .contact-left-heading {
          margin-bottom: 18px;
        }

        .contact-left-heading h2 {
          font-size: 30px;
          line-height: 1.2;
          margin: 10px 0;
        }

        .contact-left-heading p {
          color: #777e8d;
          line-height: 1.6;
          font-size: 13px;
          margin: 0;
        }

        /* INFO CARDS */

        .contact-info-card {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          padding: 13px 15px;
          margin-bottom: 10px;
          background: linear-gradient(135deg,#fff,#fff8f4);
          border: 1px solid #f1e5df;
          border-radius: 10px;
          transition: .3s;
        }

        .contact-info-card:hover {
          transform: translateX(5px);
          border-color: #ea652c;
          box-shadow: 0 7px 20px rgba(234,101,44,.1);
        }

        .contact-icon {
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg,#ff8145,#ea652c);
          border-radius: 9px;
          font-size: 18px;
        }

        .contact-info-card h3 {
          font-size: 14px;
          margin: 1px 0 5px;
        }

        .contact-info-card p {
          color: #737987;
          font-size: 12px;
          line-height: 1.5;
          margin: 3px 0;
          overflow-wrap: anywhere;
        }

        .contact-info-card a {
          display: inline-block;
          color: #ea652c;
          font-size: 11px;
          font-weight: 800;
          margin-top: 4px;
        }

        .contact-info-card a.contact-direct-link {
          color: #737987;
          font-size: 12px;
          font-weight: 500;
          margin-top: 0;
          overflow-wrap: anywhere;
          text-decoration: none;
        }

        .contact-info-card a.contact-direct-link:hover {
          color: #ea652c;
          text-decoration: underline;
        }

        .contact-submit-message {
          margin: 0 0 12px;
          padding: 11px 13px;
          border-radius: 7px;
          background: #fff0e9;
          border: 1px solid #f3c5b1;
          color: #7d3518;
          font-size: 12px;
          line-height: 1.6;
        }

        .contact-submit-btn:disabled {
          opacity: .7;
          cursor: not-allowed;
          transform: none;
        }

        /* SOCIAL */

        .contact-social {
          margin-top: 10px;
        }

        .contact-social h3 {
          font-size: 14px;
          margin-bottom: 9px;
        }

        .social-links {
          display: flex;
          gap: 9px;
        }

        .social-links a {
          width: 34px;
          height: 34px;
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
          padding: 27px;
          border-radius: 15px;
          background: white;
          border: 1px solid #f1e5df;
          box-shadow: 0 10px 35px rgba(21,27,43,.08);
          overflow: hidden;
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
          gap: 12px;
          margin-bottom: 20px;
        }

        .form-top h2 {
          font-size: 23px;
          margin: 9px 0;
          color: #151b2b;
        }

        .form-top p {
          color: #858b98;
          font-size: 12px;
          margin: 0;
          line-height: 1.5;
        }

        .form-icon {
          width: 45px;
          height: 45px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #fff0e9;
          color: #ea652c;
          font-size: 22px;
        }

        .contact-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px;
        }

        .contact-input-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 13px;
          min-width: 0;
        }

        .contact-input-group label {
          color: #303747;
          font-size: 12px;
          font-weight: 750;
        }

        .contact-input-group input,
        .contact-input-group select,
        .contact-input-group textarea {
          width: 100%;
          padding: 11px 12px;
          border: 1px solid #e4e5e9;
          background: #fafbfc;
          color: #151b2b;
          border-radius: 7px;
          font-family: inherit;
          font-size: 12px;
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
          min-height: 90px;
        }

        .contact-submit-btn {
          width: 100%;
          padding: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border: none;
          border-radius: 7px;
          background: linear-gradient(135deg,#ff8145,#ea652c);
          color: white;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          transition: .3s;
        }

        .contact-submit-btn:hover {
          background: #151b2b;
          transform: translateY(-2px);
        }

        .form-note {
          color: #9298a4;
          font-size: 10px;
          text-align: center;
          margin: 10px 0 0;
        }

        /* MAP SECTION */

        .contact-map-section {
          padding: 35px 6%;
          background: linear-gradient(135deg,#f7f8fb,#fff3ed);
        }

        .map-heading {
          max-width: 1200px;
          margin: 0 auto 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .map-heading h2 {
          font-size: 29px;
          margin: 8px 0;
          color: #151b2b;
        }

        .map-heading h2 span {
          color: #ea652c;
        }

        .map-heading p {
          color: #737987;
          font-size: 12px;
          line-height: 1.6;
          margin: 0;
        }

        .map-directions-btn {
          flex-shrink: 0;
          display: inline-block;
          background: #151b2b;
          color: white;
          padding: 12px 18px;
          border-radius: 7px;
          font-size: 12px;
          font-weight: bold;
          transition: .3s;
        }

        .map-directions-btn:hover {
          background: #ea652c;
          transform: translateY(-3px);
        }

        /* TWO COLUMN MAP AND IMAGE */

        .location-grid {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          align-items: stretch;
        }

        /* GOOGLE MAP */

        .map-container {
          height: 350px;
          overflow: hidden;
          border: 4px solid white;
          border-radius: 13px;
          box-shadow: 0 10px 30px rgba(21,27,43,.12);
        }

        .map-container iframe {
          width: 100%;
          height: 100%;
          display: block;
        }

        /* SHOWROOM IMAGE */

        .showroom-image-card {
          position: relative;
          height: 350px;
          overflow: hidden;
          border-radius: 13px;
          border: 4px solid white;
          box-shadow: 0 10px 30px rgba(21,27,43,.12);
        }

        .showroom-image-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .5s ease;
        }

        .showroom-image-card:hover img {
          transform: scale(1.06);
        }

        .showroom-image-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 25px;
          color: white;
          background: linear-gradient(
            transparent 35%,
            rgba(10,15,30,.9)
          );
        }

        .showroom-image-overlay span {
          color: #ff925e;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .showroom-image-overlay h3 {
          font-size: 30px;
          margin: 7px 0;
          font-weight: 900;
        }

        .showroom-image-overlay p {
          font-size: 12px;
          margin: 0;
          color: #e5e5e5;
        }

        /* ADDRESS */

        .map-address {
          max-width: 1200px;
          margin: 12px auto 0;
          padding: 12px 15px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: white;
          border-radius: 8px;
          color: #555e6d;
          font-size: 12px;
          line-height: 1.6;
        }

        /* CTA */

        .contact-cta {
          padding: 48px 20px;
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
          font-size: clamp(19px,2vw,30px);
          line-height: 1.2;
          margin: 13px 0;
        }

        .contact-cta p {
          max-width: 570px;
          margin: 0 auto 20px;
          color: #c2c7d2;
          font-size: 13px;
          line-height: 1.7;
        }

        .cta-buttons {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .cta-primary,
        .cta-secondary {
          display: inline-block;
          padding: 12px 21px;
          border-radius: 6px;
          font-size: 12px;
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
          transform: translateY(-3px);
        }

        .cta-secondary {
          color: white;
          border: 1px solid rgba(255,255,255,.45);
        }

        .cta-secondary:hover {
          background: white;
          color: #151b2b;
          transform: translateY(-3px);
        }

        /* ANIMATION */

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

        @media(max-width: 950px) {

          .contact-details {
            grid-template-columns: 1fr;
            gap: 25px;
            max-width: 750px;
          }

          .contact-hero {
            min-height: 380px;
          }
        }

        /* MOBILE */

        @media(max-width: 768px) {

          .contact-map-section {
            padding: 28px 16px;
          }

          .map-heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 10px;
          }

          .location-grid {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .map-container,
          .showroom-image-card {
            height: 280px;
          }

          .showroom-image-overlay h3 {
            font-size: 25px;
          }
        }

        @media(max-width: 600px) {

          .contact-hero {
            min-height: 360px;
            padding: 40px 20px;
            background-position: 60% center;
          }

          .contact-hero h1 {
            font-size: 39px;
          }

          .contact-hero-content > p {
            font-size: 12px;
          }

          .hero-trust {
            gap: 23px;
            margin-top: 23px;
            padding-top: 14px;
          }

          .hero-trust strong {
            font-size: 12px;
          }

          .hero-trust small {
            font-size: 10px;
          }

          .contact-intro {
            padding: 30px 18px 12px;
          }

          .contact-intro h2 {
            font-size: 26px;
          }

          .contact-intro p {
            font-size: 12px;
          }

          .contact-details {
            padding: 20px 16px 35px;
            gap: 23px;
          }

          .contact-left-heading h2 {
            font-size: 27px;
          }

          .contact-info-card {
            padding: 12px;
            gap: 11px;
          }

          .contact-icon {
            width: 36px;
            height: 36px;
            font-size: 16px;
          }

          .contact-info-card h3 {
            font-size: 13px;
          }

          .contact-info-card p {
            font-size: 11px;
          }

          .contact-form-container {
            padding: 22px 15px;
            border-radius: 12px;
          }

          .form-top h2 {
            font-size: 19px;
          }

          .form-icon {
            width: 38px;
            height: 38px;
            font-size: 19px;
          }

          .contact-form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .contact-input-group {
            margin-bottom: 12px;
          }

          .map-heading h2 {
            font-size: 25px;
          }

          .map-address {
            font-size: 10px;
            padding: 10px;
          }

          .contact-cta {
            padding: 38px 18px;
          }

          .contact-cta h2 {
            font-size: 28px;
          }

          .contact-cta p {
            font-size: 12px;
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

        @media(max-width: 480px) {

          .map-container,
          .showroom-image-card {
            height: 230px;
          }

          .showroom-image-overlay {
            padding: 17px;
          }

          .showroom-image-overlay h3 {
            font-size: 22px;
          }
        }

        @media(max-width: 360px) {

          .contact-hero h1 {
            font-size: 34px;
          }

          .hero-trust {
            gap: 15px;
          }

          .contact-form-container {
            padding: 19px 12px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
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
