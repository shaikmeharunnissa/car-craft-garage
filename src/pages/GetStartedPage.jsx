
import React, { useState } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";

function GetStartedPage() {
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

  const services = [
    "General Service",
    "Denting & Painting",
    "Engine Repair",
    "Brake and Disc",
    "AC and Electrical ",
    "Suspension",
    "Clutch Work",
    "Wheel Alignment",
    "Battery Replacement",
    "Car Wash",
  ];

  // EMAILJS CONFIGURATION
  const EMAILJS_SERVICE_ID = "service_r0bquda";
  const EMAILJS_TEMPLATE_ID = "template_o7uwmb8";
  const EMAILJS_PUBLIC_KEY = "7pdvdp3ENkbRmY_r0";

  // GOOGLE SHEETS URL
  const GOOGLE_SHEET_URL =
    "https://script.google.com/macros/s/AKfycbypucnFpwxBJjM_YAJBDDCZ4lF0W154fGvlMcP2tQck8_Ms-GOXHoQ5-DvFU_soJlm6/exec";

  // GET TODAY'S DATE IN LOCAL TIME
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSuccess("");
  };

  // SUBMIT BOOKING
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setSuccess("");

    const newBooking = {
      id: Date.now(),
      ...formData,
      bookingDate: new Date().toLocaleDateString(),
      status: "Pending",
    };

    // SAVE BOOKING IN LOCAL STORAGE
    try {
      const existingBookings =
        JSON.parse(localStorage.getItem("carCraftBookings")) || [];

      localStorage.setItem(
        "carCraftBookings",
        JSON.stringify([...existingBookings, newBooking])
      );
    } catch (storageError) {
      console.error("Local booking save error:", storageError);
    }

    // EMAIL TEMPLATE PARAMETERS
    const emailParams = {
      bookingId: String(newBooking.id),
      name: newBooking.name,
      email: newBooking.email,
      customer_email: newBooking.email,
      phone: newBooking.phone,
      vehicle: newBooking.vehicle,
      service: newBooking.service,
      date: newBooking.date,
      message: newBooking.message || "No additional details provided",
    };

    let emailSent = false;

    // SEND EMAIL THROUGH EMAILJS
    try {
      const emailResponse = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        emailParams,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      console.log("Email sent successfully:", emailResponse);
      emailSent = true;
    } catch (emailError) {
      console.error("EmailJS sending error:", emailError);
    }

    // SEND BOOKING DETAILS TO GOOGLE SHEETS
    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          bookingId: newBooking.id,
          name: newBooking.name,
          email: newBooking.email,
          phone: newBooking.phone,
          vehicle: newBooking.vehicle,
          service: newBooking.service,
          date: newBooking.date,
          message: newBooking.message,
          status: newBooking.status,
        }),
      });

      console.log("Google Sheets request submitted.");
    } catch (sheetError) {
      console.error("Google Sheets submission error:", sheetError);
    }

    // DISPLAY RESULT
    if (emailSent) {
      setSuccess(
        "Your booking request has been submitted successfully! Our team will contact you shortly."
      );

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
    } else {
      setSuccess(
        "Your booking was saved on this device and sent for Google Sheets processing, but the email notification could not be sent. Please contact our team if you need immediate confirmation."
      );
    }

    setIsSubmitting(false);
  };

  return (
    <>
      <section className="getstarted-section">

        {/* HERO */}
        <div className="getstarted-hero">
          <div className="getstarted-hero-overlay"></div>

          <div className="getstarted-hero-content">
            <span>WELCOME TO CAR CRAFT</span>

            <h1>
              Your Journey to
              <br />
              <span>Better Car Care</span>
              Starts Here.
            </h1>

            <p>
              Book professional automobile services with trusted
              specialists. Simple booking, expert care, and a
              smoother driving experience.
            </p>

            <a href="#booking-form" className="getstarted-hero-btn">
              Book Your Service <span>→</span>
            </a>
          </div>
        </div>

        {/* BOOKING SECTION */}
        <div className="getstarted-container" id="booking-form">

          <div className="getstarted-heading">
            <span>GET STARTED</span>

            <h2>
              Book Your <strong>Car Service</strong>
            </h2>

            <p>
              Fill in your details and our team will help you
              with your vehicle service request.
            </p>
          </div>

          <div className="getstarted-layout">

            {/* LEFT INFORMATION */}
            <div className="getstarted-info">

              <div className="getstarted-info-image">
                <div>
                  <span>CAR CRAFT</span>
                  <h3>Professional Care for Every Journey</h3>
                </div>
              </div>

              <h3>Why Choose Car Craft?</h3>

              <div className="getstarted-benefit">
                <span>✓</span>

                <div>
                  <h4>Expert Technicians</h4>
                  <p>Professional specialists for your vehicle.</p>
                </div>
              </div>

              <div className="getstarted-benefit">
                <span>✓</span>

                <div>
                  <h4>Quality Service</h4>
                  <p>Reliable vehicle care and maintenance.</p>
                </div>
              </div>

              <div className="getstarted-benefit">
                <span>✓</span>

                <div>
                  <h4>Easy Booking</h4>
                  <p>Request your service in just a few steps.</p>
                </div>
              </div>

              <Link to="/services" className="getstarted-service-link">
                Explore Our Services →
              </Link>

            </div>

            {/* FORM */}
            <div className="getstarted-form-card">

              <h3>Service Request Form</h3>

              <p className="getstarted-form-subtitle">
                Enter your details below to get started.
              </p>

              {success && (
                <div className="getstarted-success">
                  ✓ {success}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="getstarted-form-grid">

                  {/* NAME */}
                  <div className="getstarted-field">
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

                  {/* EMAIL */}
                  <div className="getstarted-field">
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

                  {/* PHONE */}
                  <div className="getstarted-field">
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

                  {/* VEHICLE */}
                  <div className="getstarted-field">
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

                  {/* SERVICE */}
                  <div className="getstarted-field">
                    <label>Select Service *</label>

                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choose a service</option>

                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* DATE */}
                  <div className="getstarted-field">
                    <label>Preferred Date *</label>

                    <input
                      type="date"
                      name="date"
                      min={getTodayDate()}
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                {/* ADDITIONAL DETAILS */}
                <div className="getstarted-field">
                  <label>Additional Details</label>

                  <textarea
                    name="message"
                    placeholder="Describe your vehicle issue or requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                  ></textarea>
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="getstarted-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Submitting..."
                    : "Submit Service Request"}

                  {!isSubmitting && <span>→</span>}
                </button>

                <p className="getstarted-note">
                  Our team will contact you regarding your service request.
                </p>

              </form>

            </div>

          </div>
        </div>

      </section>

      <style>{`

        .getstarted-section {
          width: 100%;
          background: #f5f6f9;
          font-family: Arial, sans-serif;
        }

        /* HERO */

        .getstarted-hero {
          min-height: 410px;
          position: relative;
          display: flex;
          align-items: center;
          padding: 65px 8%;
          background-image: url("https://static.vecteezy.com/system/resources/thumbnails/028/147/472/small/car-repair-service-auto-mechanic-repairing-car-in-auto-repair-shop-generative-ai-photo.jpeg");
          background-size: cover;
          background-position: center;
          overflow: hidden;
        }

        .getstarted-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(12,18,32,0.96),
            rgba(12,18,32,0.82),
            rgba(12,18,32,0.25)
          );
        }

        .getstarted-hero-content {
          position: relative;
          z-index: 1;
          max-width: 650px;
        }

        .getstarted-hero-content > span {
          color: #ff8956;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .getstarted-hero-content h1 {
          color: white;
          font-size: clamp(20px, 3vw, 35px);
          line-height: 1.15;
          margin: 18px 0;
          font-weight: 900;
        }

        .getstarted-hero-content h1 span {
          color: #ea652c;
        }

        .getstarted-hero-content p {
          color: #d0d4dd;
          font-size: 14px;
          line-height: 1.8;
          max-width: 520px;
          margin-bottom: 25px;
        }

        .getstarted-hero-btn {
          display: inline-flex;
          align-items: center;
          gap: 15px;
          padding: 13px 24px;
          background: #ea652c;
          color: white;
          text-decoration: none;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 800;
          transition: 0.3s;
        }

        .getstarted-hero-btn:hover {
          background: white;
          color: #151b2b;
          transform: translateY(-3px);
        }

        /* MAIN CONTAINER */

        .getstarted-container {
          max-width: 1200px;
          margin: auto;
          padding: 55px 25px;
        }

        .getstarted-heading {
          text-align: center;
          margin-bottom: 32px;
        }

        .getstarted-heading > span {
          color: #ea652c;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .getstarted-heading h2 {
          color: #151b2b;
          font-size: 32px;
          margin: 10px 0;
          font-weight: 900;
        }

        .getstarted-heading h2 strong {
          color: #ea652c;
        }

        .getstarted-heading p {
          color: #737987;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        /* LAYOUT */

        .getstarted-layout {
          display: grid;
          grid-template-columns: 0.85fr 1.5fr;
          gap: 25px;
          align-items: start;
        }

        /* LEFT INFORMATION */

        .getstarted-info {
          background: linear-gradient(145deg, #151b2b, #222d43);
          padding: 22px;
          border-radius: 14px;
          color: white;
          box-shadow: 0 12px 35px rgba(21,27,43,0.15);
        }

        .getstarted-info-image {
          height: 190px;
          border-radius: 10px;
          background-image:
            linear-gradient(
              0deg,
              rgba(10,16,29,0.95),
              rgba(10,16,29,0.1)
            ),
            url("https://png.pngtree.com/thumb_back/fh260/background/20230718/pngtree-3d-rendering-of-mechanic-or-repair-tools-with-red-car-image_3911217.jpg");
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: flex-end;
          padding: 18px;
          margin-bottom: 23px;
        }

        .getstarted-info-image span {
          color: #ff8956;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .getstarted-info-image h3 {
          color: white;
          font-size: 20px;
          line-height: 1.4;
          margin: 7px 0 0;
        }

        .getstarted-info > h3 {
          font-size: 19px;
          margin: 0 0 22px;
        }

        .getstarted-benefit {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }

        .getstarted-benefit > span {
          min-width: 28px;
          height: 28px;
          border-radius: 8px;
          background: #ea652c;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
        }

        .getstarted-benefit h4 {
          font-size: 13px;
          margin: 2px 0 5px;
        }

        .getstarted-benefit p {
          color: #b9c1cf;
          font-size: 11px;
          margin: 0;
          line-height: 1.5;
        }

        .getstarted-service-link {
          display: inline-block;
          color: #ff8956;
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
          margin-top: 5px;
        }

        .getstarted-service-link:hover {
          color: white;
        }

        /* FORM CARD */

        .getstarted-form-card {
          background: white;
          padding: 28px;
          border-radius: 14px;
          box-shadow: 0 10px 35px rgba(0,0,0,0.06);
          border: 1px solid #eceef2;
        }

        .getstarted-form-card > h3 {
          color: #151b2b;
          font-size: 21px;
          margin: 0 0 7px;
          font-weight: 900;
        }

        .getstarted-form-subtitle {
          color: #858b98;
          font-size: 12px;
          margin: 0 0 22px;
        }

        .getstarted-success {
          background: #e9f9ef;
          border: 1px solid #b7ebc8;
          color: #16783a;
          padding: 12px;
          border-radius: 7px;
          font-size: 12px;
          margin-bottom: 18px;
        }

        .getstarted-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 17px;
        }

        .getstarted-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 17px;
        }

        .getstarted-field label {
          color: #252b38;
          font-size: 12px;
          font-weight: 800;
        }

        .getstarted-field input,
        .getstarted-field select,
        .getstarted-field textarea {
          width: 100%;
          padding: 12px 13px;
          border: 1px solid #e0e3e9;
          border-radius: 7px;
          outline: none;
          font-family: Arial, sans-serif;
          font-size: 12px;
          color: #252b38;
          background: #fafbfc;
          transition: 0.3s;
        }

        .getstarted-field input:focus,
        .getstarted-field select:focus,
        .getstarted-field textarea:focus {
          border-color: #ea652c;
          background: white;
          box-shadow: 0 0 0 3px rgba(234,101,44,0.1);
        }

        .getstarted-field textarea {
          resize: vertical;
          min-height: 90px;
        }

        .getstarted-submit {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 7px;
          background: linear-gradient(135deg, #ff8956, #ea652c);
          color: white;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          transition: 0.3s;
        }

        .getstarted-submit span {
          margin-left: 10px;
          font-size: 17px;
        }

        .getstarted-submit:hover:not(:disabled) {
          background: #151b2b;
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(234,101,44,0.2);
        }

        .getstarted-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .getstarted-note {
          text-align: center;
          color: #969ba6;
          font-size: 10px;
          margin: 13px 0 0;
        }

        /* TABLET */

        @media(max-width: 900px) {
          .getstarted-layout {
            grid-template-columns: 1fr;
          }

          .getstarted-info {
            max-width: 100%;
          }

          .getstarted-info-image {
            height: 220px;
          }
        }

        /* MOBILE */

        @media(max-width: 550px) {
          .getstarted-hero {
            min-height: 370px;
            padding: 50px 6%;
            background-position: center;
          }

          .getstarted-hero-content h1 {
            font-size: 36px;
          }

          .getstarted-hero-content p {
            font-size: 12px;
          }

          .getstarted-container {
            padding: 38px 5%;
          }

          .getstarted-heading h2 {
            font-size: 26px;
          }

          .getstarted-form-card {
            padding: 20px 15px;
          }

          .getstarted-form-grid {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .getstarted-info {
            padding: 17px;
          }

          .getstarted-info-image {
            height: 175px;
          }
        }

        /* COMPACT TABLET HEIGHT */

        @media (min-width: 551px) and (max-width: 900px) {
          .getstarted-hero {
            min-height: 300px;
            padding: 38px 6%;
          }

          .getstarted-hero-content h1 {
            font-size: 30px;
            margin: 12px 0;
          }

          .getstarted-hero-content p {
            font-size: 12px;
            line-height: 1.55;
            margin-bottom: 16px;
          }

          .getstarted-hero-btn {
            padding: 10px 18px;
            font-size: 12px;
          }

          .getstarted-container {
            padding: 30px 5%;
          }

          .getstarted-heading {
            margin-bottom: 20px;
          }

          .getstarted-heading h2 {
            font-size: 28px;
            margin: 7px 0;
          }

          .getstarted-heading p {
            font-size: 12px;
          }

          .getstarted-layout {
            gap: 16px;
          }

          .getstarted-info {
            padding: 17px;
          }

          .getstarted-info-image {
            height: 145px;
            padding: 14px;
            margin-bottom: 15px;
          }

          .getstarted-info-image h3 {
            font-size: 17px;
          }

          .getstarted-info > h3 {
            font-size: 17px;
            margin-bottom: 13px;
          }

          .getstarted-benefit {
            gap: 10px;
            margin-bottom: 12px;
          }

          .getstarted-benefit > span {
            min-width: 24px;
            height: 24px;
          }

          .getstarted-form-card {
            padding: 20px;
          }

          .getstarted-form-card > h3 {
            font-size: 19px;
          }

          .getstarted-form-subtitle {
            margin-bottom: 15px;
          }

          .getstarted-form-grid {
            gap: 12px;
          }

          .getstarted-field {
            gap: 6px;
            margin-bottom: 12px;
          }

          .getstarted-field input,
          .getstarted-field select,
          .getstarted-field textarea {
            padding: 10px 11px;
          }

          .getstarted-field textarea {
            min-height: 70px;
          }

          .getstarted-submit {
            padding: 11px;
          }
        }

        /* COMPACT MOBILE HEIGHT */

        @media (max-width: 550px) {
          .getstarted-hero {
            min-height: 285px;
            padding: 30px 6%;
          }

          .getstarted-hero-content > span {
            font-size: 10px;
            letter-spacing: 2px;
          }

          .getstarted-hero-content h1 {
            font-size: 29px;
            line-height: 1.12;
            margin: 10px 0;
          }

          .getstarted-hero-content p {
            font-size: 11px;
            line-height: 1.5;
            margin: 0 0 14px;
          }

          .getstarted-hero-btn {
            gap: 9px;
            padding: 9px 15px;
            font-size: 11px;
          }

          .getstarted-container {
            padding: 24px 5%;
          }

          .getstarted-heading {
            margin-bottom: 16px;
          }

          .getstarted-heading > span {
            font-size: 9px;
          }

          .getstarted-heading h2 {
            font-size: 22px;
            margin: 6px 0;
          }

          .getstarted-heading p {
            font-size: 11px;
            line-height: 1.5;
          }

          .getstarted-layout {
            gap: 13px;
          }

          .getstarted-info {
            padding: 13px;
            border-radius: 10px;
          }

          .getstarted-info-image {
            height: 125px;
            padding: 11px;
            margin-bottom: 12px;
          }

          .getstarted-info-image span {
            font-size: 10px;
          }

          .getstarted-info-image h3 {
            font-size: 15px;
            line-height: 1.25;
            margin-top: 4px;
          }

          .getstarted-info > h3 {
            font-size: 16px;
            margin-bottom: 11px;
          }

          .getstarted-benefit {
            gap: 9px;
            margin-bottom: 10px;
          }

          .getstarted-benefit > span {
            min-width: 22px;
            height: 22px;
            border-radius: 6px;
            font-size: 11px;
          }

          .getstarted-benefit h4 {
            font-size: 11px;
            margin: 1px 0 3px;
          }

          .getstarted-benefit p {
            font-size: 10px;
            line-height: 1.35;
          }

          .getstarted-service-link {
            font-size: 11px;
            margin-top: 2px;
          }

          .getstarted-form-card {
            padding: 15px 12px;
            border-radius: 10px;
          }

          .getstarted-form-card > h3 {
            font-size: 17px;
            margin-bottom: 5px;
          }

          .getstarted-form-subtitle {
            font-size: 10px;
            margin-bottom: 13px;
          }

          .getstarted-success {
            padding: 9px;
            font-size: 10px;
            margin-bottom: 12px;
          }

          .getstarted-field {
            gap: 5px;
            margin-bottom: 10px;
          }

          .getstarted-field label {
            font-size: 10px;
          }

          .getstarted-field input,
          .getstarted-field select,
          .getstarted-field textarea {
            box-sizing: border-box;
            padding: 9px 10px;
            font-size: 11px;
            border-radius: 6px;
          }

          .getstarted-field textarea {
            min-height: 62px;
          }

          .getstarted-submit {
            padding: 10px;
            font-size: 11px;
          }

          .getstarted-submit span {
            font-size: 14px;
          }

          .getstarted-note {
            font-size: 9px;
            line-height: 1.4;
            margin-top: 9px;
          }
        }

        /* EXTRA SMALL PHONES */

        @media (max-width: 360px) {
          .getstarted-hero {
            min-height: 265px;
            padding: 25px 5%;
          }

          .getstarted-hero-content h1 {
            font-size: 26px;
          }

          .getstarted-container {
            padding: 20px 4%;
          }

          .getstarted-info-image {
            height: 110px;
          }

          .getstarted-form-card {
            padding: 13px 10px;
          }
        }

        /* MOBILE LANDSCAPE */

        @media (max-width: 900px) and (orientation: landscape) {
          .getstarted-hero {
            min-height: 235px;
            padding: 22px 6%;
          }

          .getstarted-hero-content h1 {
            font-size: 27px;
            margin: 8px 0;
          }

          .getstarted-hero-content p {
            font-size: 11px;
            line-height: 1.4;
            margin-bottom: 10px;
            max-width: 560px;
          }

          .getstarted-hero-btn {
            padding: 8px 14px;
          }

          .getstarted-container {
            padding-top: 20px;
            padding-bottom: 20px;
          }

          .getstarted-heading {
            margin-bottom: 14px;
          }

          .getstarted-info-image {
            height: 105px;
          }

          .getstarted-info {
            padding: 13px;
          }

          .getstarted-benefit {
            margin-bottom: 8px;
          }

          .getstarted-form-card {
            padding: 16px;
          }

          .getstarted-field {
            margin-bottom: 9px;
          }

          .getstarted-field textarea {
            min-height: 55px;
          }
        }

      `}</style>
    </>
  );
}

export default GetStartedPage;
