import React from "react";
import { Link } from "react-router-dom";

function AboutPage() {
  const values = [
    {
      icon: "🛠️",
      title: "Quality Service",
      description:
        "We focus on providing reliable vehicle maintenance and repair services.",
    },
    {
      icon: "🤝",
      title: "Customer First",
      description:
        "Customer satisfaction and trust are at the heart of everything we do.",
    },
    {
      icon: "💰",
      title: "Transparent Pricing",
      description:
        "We believe in clear pricing and honest service recommendations.",
    },
    {
      icon: "🚗",
      title: "Reliable Solutions",
      description:
        "We aim to make vehicle maintenance simple, convenient and dependable.",
    },
  ];

  const showroomImages = [
    {
      image:
        "https://d2xsxph8kpxj0f.cloudfront.net/310519663426960089/7ZogXWxxPLLNLuCFmJ3czy/service-centre-workshop-oThXwrMB7cG5HJYY3XnmBf.webp",
      title: "Modern Service Facility",
    },
    {
      image:
        "https://www.volvocars.com/images/cs/v3/assets/blt84e01a6904dbd2e8/bltb02d243789876fac/68cbe1eebbab8896e6133453/JPG_Medium-EH2411100_Car_Service_workshop1.jpg?branch=prod_alias&format=auto&iar=0&quality=85&w=3840",
      title: "Professional Workshop",
    },
    {
      image:
        "https://s0.rbk.ru/v6_top_pics/media/img/3/71/346914024755713.jpeg",
      title: "Expert Vehicle Inspection",
    },
    {
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSou3RRwlxxKyQFF58Yo0ijUbP2jcDscM2uGsIWxq3HhoI7EkifiMCiBTvO&s=10",
      title: "Advanced Service Equipment",
    },
  ];

  return (
    <div className="about-page">

      {/* HERO SECTION */}

      <section className="about-page-hero">
        <div className="about-page-overlay">

          <span className="hero-label">WELCOME TO CAR CRAFT</span>

          <h1>
            Your Trusted Destination for
            <span> Professional Car Care</span>
          </h1>

          <p>
            Discover a better way to maintain your vehicle with
            convenient bookings, professional specialists and
            dependable automotive services.
          </p>

          <div className="about-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <strong>About Us</strong>
          </div>

        </div>
      </section>

      {/* ABOUT INTRODUCTION */}

      <section className="about-intro">
        <div className="about-intro-container">

          <div className="about-intro-image">

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_1trYagH7SL-CVXW4nVR3EX5p3-6km-kr6b74LxNGbw&s=10"
              alt="Modern automobile service workshop"
            />

            <div className="about-image-badge">
              <strong>CAR CRAFT</strong>
              <span>Your Car Care Partner</span>
            </div>

          </div>

          <div className="about-intro-content">

            <span className="about-label">WHO WE ARE</span>

            <h2>
              Your Trusted Partner for
              <span> Automotive Care</span>
            </h2>

            <p>
              Car Craft is an automobile service platform designed to
              make vehicle maintenance and repair services more convenient.
            </p>

            <p>
              Our platform brings together different automotive services,
              helping customers explore service options, book appointments
              and manage their vehicle service needs in one place.
            </p>

            <p>
              We aim to make car care easier through a simple booking
              experience, transparent information and organized service
              management.
            </p>

            <Link to="/services" className="about-explore-btn">
              Explore Our Services →
            </Link>

          </div>

        </div>
      </section>

      {/* SHOWROOM GALLERY */}

      <section className="showroom-section">

        <div className="showroom-heading">
          <span className="about-label">OUR AUTOMOTIVE WORLD</span>

          <h2>
            Explore Our <span>Showroom & Workshop</span>
          </h2>

          <p>
            A closer look at modern automotive facilities,
            professional service bays and vehicle care.
          </p>
        </div>

        <div className="showroom-grid">

          {showroomImages.map((item, index) => (
            <div className="showroom-card" key={index}>

              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="showroom-card-overlay">
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* STORY SECTION */}

      <section className="about-story">

        <div className="about-story-container">

          <div className="story-image">
            <img
              src="https://www.autocred.in/public/Assets/Admin/images/blog/bridgestone-next-gen-dealer-programme-customer-service-india.webp"
              alt="Automotive technicians working in a service center"
              loading="lazy"
            />
          </div>

          <div className="story-content">

            <span className="about-label">OUR STORY</span>

            <h2>
              Making Car Care
              <span> Simpler</span>
            </h2>

            <p>
              Managing vehicle maintenance can sometimes be complicated.
              Customers may need to search for service providers, understand
              different service options and coordinate appointments.
            </p>

            <p>
              Car Craft is designed to bring these activities together through
              one convenient platform. From exploring services to booking
              appointments, our goal is to simplify the vehicle service journey.
            </p>

            <Link to="/get-started" className="story-button">
              Start Your Journey →
            </Link>

          </div>

        </div>

      </section>

      {/* MISSION AND VISION */}

      <section className="mission-vision">

        <div className="mission-vision-container">

          <div className="mission-card">

            <div className="mission-icon">🎯</div>

            <h3>Our Mission</h3>

            <p>
              To simplify automobile servicing by providing a convenient
              platform where customers can explore services, book
              appointments and manage their vehicle care needs.
            </p>

          </div>

          <div className="vision-card">

            <div className="mission-icon">👁️</div>

            <h3>Our Vision</h3>

            <p>
              To create a customer-friendly automotive service experience
              through accessible technology, organized processes and
              dependable service solutions.
            </p>

          </div>

        </div>

      </section>

      {/* CORE VALUES */}

      <section className="about-values">

        <div className="about-values-heading">

          <span className="about-label">WHAT WE BELIEVE IN</span>

          <h2>
            Our <span>Core Values</span>
          </h2>

          <p>
            The principles that guide our approach to automotive services.
          </p>

        </div>

        <div className="about-values-grid">

          {values.map((value, index) => (

            <div className="about-value-card" key={index}>

              <div className="value-icon">{value.icon}</div>

              <h3>{value.title}</h3>

              <p>{value.description}</p>

            </div>

          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="about-cta">

        <span>CAR CRAFT</span>

        <h2>Ready to Take Better Care of Your Car?</h2>

        <p>
          Explore our services and find the right solution for your vehicle.
        </p>

        <Link to="/get-started">
          Get Started →
        </Link>

      </section>

      <style>{`

        .about-page {
          font-family: Arial, sans-serif;
          color: #151b2b;
          overflow: hidden;
        }

        /* HERO */

        .about-page-hero {
          min-height: 390px;
          background:
            linear-gradient(
              90deg,
              rgba(10,16,29,0.95),
              rgba(10,16,29,0.72),
              rgba(10,16,29,0.35)
            ),
            url("https://t3.ftcdn.net/jpg/15/19/09/68/360_F_1519096806_SfxErxofrCYAOLex65NzmagQS0nZ5FAS.jpg")
            center/cover;

          display: flex;
          align-items: center;
          padding: 55px 8%;
        }

        .about-page-overlay {
          max-width: 750px;
          color: white;
        }

        .hero-label {
          color: #ff8956;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 3px;
        }

        .about-page-overlay h1 {
          font-size: clamp(18px, 3vw, 30px);
          line-height: 1.2;
          margin: 18px 0;
          font-weight: 900;
        }

        .about-page-overlay h1 span {
          color: #ea652c;
        }

        .about-page-overlay > p {
          color: #d2d5dd;
          line-height: 1.8;
          font-size: 14px;
          max-width: 570px;
        }

        .about-breadcrumb {
          display: flex;
          gap: 12px;
          align-items: center;
          margin-top: 25px;
          font-size: 13px;
        }

        .about-breadcrumb a {
          color: white;
          text-decoration: none;
        }

        .about-breadcrumb span {
          color: #aaa;
        }

        .about-breadcrumb strong {
          color: #ff8956;
        }

        /* COMMON LABEL */

        .about-label {
          color: #ea652c;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        /* INTRO */

        .about-intro {
          padding: 65px 7%;
          background: #ffffff;
        }

        .about-intro-container {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
        }

        .about-intro-image {
          position: relative;
          padding: 0 15px 15px 0;
        }

        .about-intro-image img {
          width: 100%;
          height: 390px;
          object-fit: cover;
          border-radius: 14px;
          display: block;
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        }

        .about-image-badge {
          position: absolute;
          bottom: 0;
          left: 0;
          background: linear-gradient(135deg, #ff8956, #ea652c);
          color: white;
          padding: 17px 23px;
          border-radius: 9px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          box-shadow: 0 10px 25px rgba(234,101,44,0.3);
        }

        .about-image-badge strong {
          letter-spacing: 2px;
          font-size: 16px;
        }

        .about-image-badge span {
          font-size: 11px;
        }

        .about-intro-content h2 {
          color: #151b2b;
          font-size: clamp(19px, 3vw, 30px);
          line-height: 1.25;
          margin: 15px 0;
          font-weight: 900;
        }

        .about-intro-content h2 span {
          color: #ea652c;
        }

        .about-intro-content p {
          color: #686d78;
          font-size: 13px;
          line-height: 1.85;
          margin-bottom: 13px;
        }

        .about-explore-btn,
        .story-button {
          display: inline-block;
          background: #ea652c;
          color: white;
          padding: 13px 23px;
          border-radius: 6px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
          margin-top: 10px;
          transition: 0.3s;
        }

        .about-explore-btn:hover,
        .story-button:hover {
          background: #151b2b;
          transform: translateY(-3px);
        }

        /* SHOWROOM GALLERY */

        .showroom-section {
          background: #151b2b;
          padding: 55px 7%;
        }

        .showroom-heading {
          text-align: center;
          margin-bottom: 30px;
        }

        .showroom-heading h2 {
          color: white;
          font-size: clamp(20px, 3vw, 26px);
          margin: 12px 0;
          font-weight: 900;
        }

        .showroom-heading h2 span {
          color: #ea652c;
        }

        .showroom-heading p {
          color: #bdc3cf;
          font-size: 13px;
          line-height: 1.7;
        }

        .showroom-grid {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
        }

        .showroom-card {
          height: 240px;
          position: relative;
          overflow: hidden;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.12);
        }

        .showroom-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .showroom-card:hover img {
          transform: scale(1.1);
        }

        .showroom-card-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 17px;
          background: linear-gradient(
            transparent,
            rgba(8,13,24,0.92)
          );
        }

        .showroom-card-overlay span {
          color: #ff8956;
          font-size: 11px;
          font-weight: 900;
        }

        .showroom-card-overlay h3 {
          color: white;
          font-size: 15px;
          margin: 6px 0 0;
        }

        /* STORY */

        .about-story {
          background: #f6f7f9;
          padding: 60px 7%;
        }

        .about-story-container {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 45px;
          align-items: center;
        }

        .story-image img {
          width: 100%;
          height: 330px;
          object-fit: cover;
          border-radius: 13px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.13);
        }

        .story-content h2 {
          font-size: 34px;
          color: #151b2b;
          margin: 13px 0;
          font-weight: 900;
        }

        .story-content h2 span {
          color: #ea652c;
        }

        .story-content p {
          color: #666;
          font-size: 13px;
          line-height: 1.85;
          margin-bottom: 13px;
        }

        /* MISSION AND VISION */

        .mission-vision {
          padding: 55px 7%;
          background: white;
        }

        .mission-vision-container {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
        }

        .mission-card,
        .vision-card {
          padding: 30px;
          border-radius: 13px;
          background: linear-gradient(135deg, #fff0e9, #fff8f4);
          border: 1px solid #ffe0d1;
          border-bottom: 4px solid #ea652c;
          transition: 0.3s;
        }

        .vision-card {
          background: linear-gradient(135deg, #151b2b, #26334b);
          color: white;
          border-color: rgba(255,255,255,0.1);
          border-bottom: 4px solid #ea652c;
        }

        .mission-card:hover,
        .vision-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.1);
        }

        .mission-icon {
          font-size: 34px;
          margin-bottom: 12px;
        }

        .mission-card h3,
        .vision-card h3 {
          font-size: 21px;
          margin: 0 0 12px;
        }

        .mission-card p,
        .vision-card p {
          font-size: 13px;
          line-height: 1.8;
          color: #666;
          margin: 0;
        }

        .vision-card p {
          color: #cbd0db;
        }

        /* VALUES */

        .about-values {
          background: #f5f6f9;
          padding: 55px 7%;
        }

        .about-values-heading {
          text-align: center;
          margin-bottom: 30px;
        }

        .about-values-heading h2 {
          color: #151b2b;
          font-size: 34px;
          margin: 12px 0;
          font-weight: 900;
        }

        .about-values-heading h2 span {
          color: #ea652c;
        }

        .about-values-heading p {
          color: #777;
          font-size: 13px;
        }

        .about-values-grid {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .about-value-card {
          background: white;
          text-align: center;
          padding: 25px 18px;
          border-radius: 12px;
          border: 1px solid #eceef2;
          transition: 0.3s;
        }

        .about-value-card:hover {
          transform: translateY(-6px);
          border-color: #ea652c;
          box-shadow: 0 12px 28px rgba(0,0,0,0.07);
        }

        .value-icon {
          width: 58px;
          height: 58px;
          margin: 0 auto 13px;
          border-radius: 15px;
          background: #fff0e9;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 29px;
        }

        .about-value-card h3 {
          font-size: 15px;
          margin-bottom: 10px;
          color: #151b2b;
        }

        .about-value-card p {
          color: #777;
          font-size: 12px;
          line-height: 1.7;
          margin: 0;
        }

        /* CTA */

        .about-cta {
          background:
            linear-gradient(
              120deg,
              rgba(10,16,29,0.96),
              rgba(21,27,43,0.91)
            ),
            url("https://d2xsxph8kpxj0f.cloudfront.net/310519663426960089/7ZogXWxxPLLNLuCFmJ3czy/service-centre-workshop-oThXwrMB7cG5HJYY3XnmBf.webp")
            center/cover;
          color: white;
          text-align: center;
          padding: 55px 7%;
        }

        .about-cta > span {
          color: #ff8956;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 3px;
        }

        .about-cta h2 {
          font-size: clamp(18px, 3vw, 24px);
          margin: 13px 0;
        }

        .about-cta p {
          color: #cbd0db;
          font-size: 13px;
          margin-bottom: 23px;
        }

        .about-cta a {
          display: inline-block;
          background: #ea652c;
          color: white;
          text-decoration: none;
          padding: 13px 27px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 800;
          transition: 0.3s;
        }

        .about-cta a:hover {
          background: white;
          color: #151b2b;
          transform: translateY(-3px);
        }

        /* TABLET */

        @media (max-width: 900px) {

          .about-intro-container,
          .about-story-container {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .showroom-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .about-values-grid {
            grid-template-columns: repeat(2, 1fr);
          }

        }

        /* MOBILE PORTRAIT */

        @media (max-width: 600px) {

          .about-page {
            width: 100%;
            overflow-x: hidden;
          }

          .about-page-hero {
            min-height: 320px;
            padding: 40px 6%;
            background-position: center;
          }

          .about-page-overlay {
            width: 100%;
          }

          .hero-label {
            font-size: 10px;
            letter-spacing: 2px;
          }

          .about-page-overlay h1 {
            font-size: 27px;
            line-height: 1.25;
            margin: 14px 0;
          }

          .about-page-overlay > p {
            font-size: 12px;
            line-height: 1.7;
          }

          .about-breadcrumb {
            gap: 9px;
            margin-top: 18px;
            font-size: 11px;
          }

          /* INTRO */

          .about-intro {
            padding: 38px 5%;
          }

          .about-intro-container {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .about-intro-image {
            padding: 0 10px 10px 0;
          }

          .about-intro-image img {
            height: 230px;
            border-radius: 10px;
          }

          .about-image-badge {
            padding: 12px 16px;
            gap: 4px;
          }

          .about-image-badge strong {
            font-size: 13px;
          }

          .about-image-badge span {
            font-size: 10px;
          }

          .about-label {
            font-size: 10px;
            letter-spacing: 1.5px;
          }

          .about-intro-content h2 {
            font-size: 25px;
            line-height: 1.3;
            margin: 12px 0;
          }

          .about-intro-content p {
            font-size: 12px;
            line-height: 1.75;
            margin-bottom: 10px;
          }

          .about-explore-btn,
          .story-button {
            padding: 11px 17px;
            font-size: 11px;
          }

          /* SHOWROOM GALLERY */

          .showroom-section {
            padding: 38px 5%;
          }

          .showroom-heading {
            margin-bottom: 22px;
          }

          .showroom-heading h2 {
            font-size: 22px;
            line-height: 1.3;
          }

          .showroom-heading p {
            font-size: 11px;
            line-height: 1.6;
          }

          .showroom-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 11px;
          }

          .showroom-card {
            height: 155px;
            border-radius: 9px;
          }

          .showroom-card-overlay {
            padding: 10px;
          }

          .showroom-card-overlay span {
            font-size: 9px;
          }

          .showroom-card-overlay h3 {
            font-size: 11px;
            line-height: 1.3;
            margin-top: 4px;
          }

          /* STORY */

          .about-story {
            padding: 38px 5%;
          }

          .about-story-container {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .story-image img {
            height: 220px;
            border-radius: 10px;
          }

          .story-content h2 {
            font-size: 25px;
            line-height: 1.3;
            margin: 12px 0;
          }

          .story-content p {
            font-size: 12px;
            line-height: 1.75;
            margin-bottom: 10px;
          }

          /* MISSION AND VISION */

          .mission-vision {
            padding: 38px 5%;
          }

          .mission-vision-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .mission-card,
          .vision-card {
            padding: 17px 12px;
            border-radius: 10px;
          }

          .mission-icon {
            font-size: 25px;
            margin-bottom: 9px;
          }

          .mission-card h3,
          .vision-card h3 {
            font-size: 15px;
            margin-bottom: 9px;
          }

          .mission-card p,
          .vision-card p {
            font-size: 10px;
            line-height: 1.65;
          }

          /* CORE VALUES */

          .about-values {
            padding: 38px 5%;
          }

          .about-values-heading {
            margin-bottom: 22px;
          }

          .about-values-heading h2 {
            font-size: 25px;
            margin: 10px 0;
          }

          .about-values-heading p {
            font-size: 11px;
            line-height: 1.6;
          }

          .about-values-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 11px;
          }

          .about-value-card {
            padding: 17px 10px;
            border-radius: 10px;
          }

          .value-icon {
            width: 43px;
            height: 43px;
            font-size: 22px;
            border-radius: 11px;
            margin-bottom: 10px;
          }

          .about-value-card h3 {
            font-size: 12px;
            line-height: 1.4;
            margin-bottom: 7px;
          }

          .about-value-card p {
            font-size: 10px;
            line-height: 1.6;
          }

          /* CTA */

          .about-cta {
            padding: 38px 5%;
          }

          .about-cta > span {
            font-size: 10px;
            letter-spacing: 2px;
          }

          .about-cta h2 {
            font-size: 21px;
            line-height: 1.35;
            margin: 12px 0;
          }

          .about-cta p {
            font-size: 11px;
            line-height: 1.6;
            margin-bottom: 18px;
          }

          .about-cta a {
            padding: 11px 22px;
            font-size: 11px;
          }

        }

        /* EXTRA SMALL MOBILE */

        @media (max-width: 380px) {

          .about-page-hero {
            min-height: 300px;
            padding: 32px 5%;
          }

          .about-page-overlay h1 {
            font-size: 23px;
          }

          .about-page-overlay > p {
            font-size: 11px;
          }

          .about-intro-image img {
            height: 195px;
          }

          .about-intro-content h2,
          .story-content h2 {
            font-size: 22px;
          }

          .showroom-card {
            height: 135px;
          }

          .showroom-card-overlay h3 {
            font-size: 10px;
          }

          .mission-card,
          .vision-card {
            padding: 13px 9px;
          }

          .mission-card h3,
          .vision-card h3 {
            font-size: 13px;
          }

          .mission-card p,
          .vision-card p {
            font-size: 9px;
          }

          .about-value-card {
            padding: 14px 8px;
          }

          .about-value-card h3 {
            font-size: 11px;
          }

          .about-value-card p {
            font-size: 9px;
          }

        }

        /* MOBILE LANDSCAPE */

        @media (max-width: 950px) and (orientation: landscape) {

          .about-page-hero {
            min-height: 270px;
            padding: 30px 7%;
          }

          .about-page-overlay h1 {
            font-size: 27px;
            margin: 10px 0;
          }

          .about-page-overlay > p {
            font-size: 11px;
            max-width: 500px;
          }

          .about-breadcrumb {
            margin-top: 12px;
          }

          .about-intro,
          .about-story {
            padding: 30px 6%;
          }

          .about-intro-container,
          .about-story-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 25px;
          }

          .about-intro-image img {
            height: 230px;
          }

          .about-intro-content h2,
          .story-content h2 {
            font-size: 23px;
          }

          .about-intro-content p,
          .story-content p {
            font-size: 11px;
            line-height: 1.6;
          }

          .showroom-section,
          .about-values {
            padding: 32px 6%;
          }

          .showroom-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 10px;
          }

          .showroom-card {
            height: 145px;
          }

          .showroom-card-overlay {
            padding: 9px;
          }

          .showroom-card-overlay h3 {
            font-size: 10px;
          }

          .mission-vision {
            padding: 32px 6%;
          }

          .mission-vision-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 15px;
          }

          .mission-card,
          .vision-card {
            padding: 18px;
          }

          .about-values-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 10px;
          }

          .about-value-card {
            padding: 15px 9px;
          }

          .about-value-card h3 {
            font-size: 12px;
          }

          .about-value-card p {
            font-size: 10px;
          }

          .about-cta {
            padding: 32px 6%;
          }

        }

        /* SHORT MOBILE LANDSCAPE */

        @media (max-width: 950px) and (orientation: landscape) and (max-height: 500px) {

          .about-page-hero {
            min-height: 230px;
          }

          .about-intro-image img {
            height: 190px;
          }

          .story-image img {
            height: 180px;
          }

          .showroom-card {
            height: 120px;
          }

          .about-cta {
            padding: 25px 6%;
          }

        }

      `}</style>

    </div>
  );
}

export default AboutPage;