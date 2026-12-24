import React, { useState } from "react";
import { Link } from "react-router-dom";

function ServicesPage() {
  const [expandedFeatures, setExpandedFeatures] = useState({});

  const services = [
    {
      id: 1,
      name: "General Car Service",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy11YA-Knfk98jsttgT72WxjT97C9uM93e3okJ7yYm1HCh4Utg6ktqe6cA&s=10",
      description: "Keep your car performing at its best with complete periodic maintenance, fluid checks, filter replacement and detailed vehicle inspection.",
      features: ["Engine oil and oil filter", "Coolant topup", "Brake oil topup", "AC cabin filter replacement", "Air filter replacement", "Fluid level inspection", "Suspension checkup", "Battery inspection", "Head lights checkup", "Wheel alignment", "Wiper blades check", "General vehicle checkup", "Foam wash"],
      price: "Starting from ₹3,999",
    },
    {
      id: 2,
      name: "Engine Repair",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrVPycv8z1xQ1ULMalbSCPSE_2CR4OZzsXLvu28tjsNQ&s=10",
      description: "Resolve engine performance issues with professional inspections, fault identification and expert repair recommendations.",
      features: ["Engine diagnostics", "Fuel Injection System", "Engine Head check", "Engine performance inspection", "Component inspection", "Timing Belt / Chain","Emission Control","Lubrication System","Turbocharger Support","Piston & Cylinder System"],
    },
    
    {
      id: 3,
      name: "AC and Electrical",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRge_Ze4vN4Lf3FEZzLDEK6AfVFIK6M--2DHM3wtyrUhQ&s=10",
      description: "Enjoy comfortable journeys with AC cooling checks, electrical inspections and system diagnostics.",
      features: ["AC performance check", "Cooling inspection", "AC cabin filter", "Radiator inspection", "Condensor inspection", "AC gas topup", "AC system diagnostics","AC Condenser Cleaning","AC Cooling Coil Cleaning","AC Leakage Detection","Blower Motor Inspection","AC Temperature Testing"],
      price: "Starting from ₹1,199",
    },
    {
      id: 4,
      name: "Suspension",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7KWuGXvAeTUCDbInw2FcCYAwQHg4qt7R22DehjQhKmQQrv7lnAFGhCg&s=10",
      description: "Improve driving comfort and road stability with suspension inspections that identify worn components and handling problems.",
      features: ["Shock Absorber Replacement", "Strut Replacement", "Suspension Bush Replacement", "Ball Joint Replacement", "Control Arm Repair","Spring Replacement","Suspension Noise Diagnosis","Power Steering Repair","Tie Rod Replacement","Steering Rack Inspection","Wheel Alignment"],
    },
    {
      id: 5,
      name: "Car Diagnostics",
      image: "https://t3.ftcdn.net/jpg/03/41/42/92/360_F_341429200_XZJ0Zsrzu8NCzpFzrOma73d3NyTSSH4p.jpg",
      description: "Discover hidden vehicle problems with computerized scanning, error code identification and a professional health report.",
      features: ["Engine Diagnostics","OBD Scanning","ABS & Airbag Diagnostics","Electrical System Diagnostics","Battery & Charging System Check","Transmission Diagnostics","Sensor Inspection"],
      price: "Starting from ₹499",
    },
    {
      id: 6,
      name: "Brake Pads and Disc",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpJb4RWcgxOYhCk5A1OvYG6ZxMHo8doNtq8nnPvwjKWw&s=10",
      description: "Maintain dependable stopping performance with brake pad and disc inspections, fluid checks and disc servicing.",
      features: ["Brake pad inspection", "Brake fluid check", "Brake Discs inspection", "Disc skimming"],
      price: "Starting from ₹1,499",
    },
    {
      id: 7,
      name: "Denting and Painting",
      image: "https://www.apnamechanic.com/uploads/2026/03/Gemini_Generated_Image_wlhwm6wlhwm6wlhw.png",
      description: "Refresh your car's appearance with professional dent removal, surface preparation and colour-matched painting.",
      features: ["Denting and Painting","Precision Dent Removal","Paintless Dent Repair (PDR)","Dust-Free Paint Booth","Rust & Scratch Treatment"],
      price: "Starting from ₹1,499",
    },
    {
      id: 8,
      name: "Clutch and Gear",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFnannelsl7O-fKY0c1eoRN5ecTdq_5O53Dilx3u-Im_BNHxSdway93qc&s=10",
      description: "Get smoother gear changes and reliable clutch performance with detailed inspections of clutch components.",
      features: ["Clutch plate (friction disc)", "Pressure plate", "Release bearing", "Flywheel", "Clutch cover", "Clutch fork", "Clutch master cylinder", "Clutch slave cylinder"],
      price: "Starting from ₹9,999",
    },
    {
      id: 9,
      name: "Windshields",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR12b-KZBSzpnFO6wAZPu2dhis7pdtKbuR1k6Xr3uV7xA&s=10",
      description: "Restore clear visibility and driving safety with professional windshield replacement and careful fitting.",
      features: ["Windshield replacement","OEM-Grade Safety Glass","Crack & Chip Repair","Leak-Proof Urethane Bonding","Fast Safe Drive-Away Time"],
      price: "Starting from ₹4,999",
    },
    {
      id: 10,
      name: "Car Washing",
      image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=700",
      description: "Restore your car's fresh appearance with exterior foam washing, interior vacuuming and careful cleaning.",
      features: ["Exterior foam wash", "Interior vacuum cleaning", "Dashboard cleaning", "Tyre and glass cleaning"],
      price: "Starting from ₹499",
    },
    {
      id: 11,
      name: "Teflon coating",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCerNNPUr0Yvlo7ck1DTSB-LDDFSAmq2cDoUrWv4FwkA&s=10",
      description: "Teflon coating is a protective PTFE sealant layer applied to your vehicle's paint to enhance shine, repel water, and shield against minor scratches.",
      features: ["High-Gloss Showroom Shine","Minor Scratch & Swirl Resistance","Cost-Effective Paint Care","UV & Oxidation Protection"],
      price: "Starting from ₹3,999",
    },
    {
      id: 12,
      name: "Head lights and Fog lamps",
      image: "https://media.istockphoto.com/id/2007315723/photo/side-view-of-a-car-wash-worker-polishing-car-at-station.jpg?s=612x612&w=0&k=20&c=L5p2DF_OWOnVe02LHXAnF6hQnS5_UWhsfehKhVkgTsU=",
      description: "Restore night visibility with expert headlight and fog lamp replacements, lens polishing, LED upgrades, and beam alignment.",
      features: ["Bulb & Assembly Replacement","Headlight Lens Restoration","Fog Lamp Installation & Repair","Electrical & Wiring Diagnostics"],
      price: "Starting from ₹1,999",
    },
  ];

  const toggleFeatures = (serviceId) => {
    setExpandedFeatures((prev) => ({
      ...prev,
      [serviceId]: !prev[serviceId],
    }));
  };

  return (
    <div className="services-page">

      {/* HERO */}
      <section className="services-page-hero">
        <div className="services-hero-content">
          <span className="hero-label">CAR CRAFT • OUR SERVICES</span>

          <h1>
            Complete Care for
            <strong>Your Vehicle</strong>
          </h1>

          <p>
            From routine maintenance to specialized repairs,
            discover professional automotive care designed
            to keep every journey smooth and safe.
          </p>

          <div className="services-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <strong>Services</strong>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="services-intro">
        <span className="services-label">EXPLORE OUR EXPERTISE</span>

        <h2>
          Automotive Services <span>Made Better</span>
        </h2>

        <p>
          Everything your car needs, all in one place.
          Choose from our professional maintenance,
          repair and vehicle care services.
        </p>
      </section>

      {/* SERVICES GRID */}
      <section className="services-list">
        <div className="services-list-container">

          {services.map((service, index) => (
            <div
              className="service-detail-card"
              key={service.id}
              style={{ "--card-index": index }}
            >

              <div className="service-detail-image">
                <img
                  src={service.image}
                  alt={service.name}
                  loading="lazy"
                />

                <span className="service-number">
                  {String(service.id).padStart(2, "0")}
                </span>

                <span className="image-overlay-label">
                  CAR CRAFT CARE
                </span>
              </div>

              <div className="service-detail-content">

                <div className="service-top-label">
                  <span className="service-dot"></span>
                  PROFESSIONAL SERVICE
                </div>

                <div className="service-title-row">
                  <h3>{service.name}</h3>
                  <span className="feature-count">
                    {service.features.length}
                  </span>
                </div>

                <p className="service-description">
                  {service.description}
                </p>

                <ul>
                  {service.features
                    .slice(
                      0,
                      expandedFeatures[service.id]
                        ? service.features.length
                        : 3
                    )
                    .map((feature, index) => (
                      <li key={index}>
                        <span className="feature-check">✓</span>
                        {feature}
                      </li>
                    ))}
                </ul>

                {service.features.length > 3 && (
                  <button
                    type="button"
                    className="view-features-btn"
                    onClick={() => toggleFeatures(service.id)}
                  >
                    {expandedFeatures[service.id]
                      ? "View Less ↑"
                      : "View More Features ↓"}
                  </button>
                )}

                <div className="service-card-bottom">

                  <div className="service-price">
                    {service.price ? (
                      <>
                        <small>STARTING PRICE</small>
                        <strong>{service.price}</strong>
                      </>
                    ) : (
                      <>
                        <small>PRICE</small>
                        <strong>Get a Quote</strong>
                      </>
                    )}
                  </div>

                  <Link
                    to="/get-started"
                    className="book-service-btn"
                  >
                    Book Now <span>→</span>
                  </Link>

                </div>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div className="cta-decoration"></div>

        <span>WE ARE HERE TO HELP</span>

        <h2>Not Sure Which Service Your Car Needs?</h2>

        <p>
          Talk to our team and get help choosing the right
          service for your vehicle.
        </p>

        <Link to="/contact">
          Contact Our Team <span>→</span>
        </Link>
      </section>

      <style>{`

        .services-page {
          font-family: Arial, sans-serif;
          color: #151b2b;
          overflow: hidden;
          background: #fff;
        }

        /* HERO */

        .services-page-hero {
          min-height: 270px;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 25px 5%;
          background:
            linear-gradient(
              120deg,
              rgba(13,19,32,0.92),
              rgba(21,27,43,0.78)
            ),
            url("https://thumbs.dreamstime.com/b/conceptual-hand-writing-showing-our-services-concept-meaning-occupation-function-serving-intangible-products-male-wear-160644151.jpg")
            center/cover;
        }

        .services-hero-content {
          max-width: 760px;
          color: white;
        }

        .hero-label {
          display: inline-block;
          color: #ff9567;
          font-weight: bold;
          font-size: 10px;
          letter-spacing: 2px;
          padding: 7px 14px;
          border: 1px solid rgba(234,101,44,0.5);
          border-radius: 30px;
          background: rgba(234,101,44,0.12);
        }

        .services-hero-content h1 {
          font-size: clamp(18px, 3vw, 35px);
          line-height: 1.2;
          margin: 14px 0 10px;
          font-weight: 850;
        }

        .services-hero-content h1 strong {
          color: #ea652c;
          display: block;
        }

        .services-hero-content p {
          color: #d5d9e1;
          font-size: 13px;
          line-height: 1.7;
          max-width: 600px;
          margin: auto;
        }

        .services-breadcrumb {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 15px;
          font-size: 11px;
        }

        .services-breadcrumb a {
          color: white;
          text-decoration: none;
        }

        .services-breadcrumb a:hover {
          color: #ea652c;
        }

        .services-breadcrumb strong {
          color: #ea652c;
        }

        /* INTRO */

        .services-intro {
          text-align: center;
          padding: 30px 5% 22px;
          max-width: 780px;
          margin: auto;
        }

        .services-label {
          color: #ea652c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .services-intro h2 {
          font-size: clamp(23px, 3vw, 31px);
          margin: 8px 0;
          color: #151b2b;
          font-weight: 850;
        }

        .services-intro h2 span {
          color: #ea652c;
        }

        .services-intro p {
          color: #747b88;
          font-size: 12px;
          line-height: 1.7;
          margin: 0;
        }

        /* GRID BACKGROUND */

        .services-list {
          padding: 25px 3% 38px;
          background:
            radial-gradient(
              circle at 5% 10%,
              rgba(234,101,44,0.12),
              transparent 28%
            ),
            radial-gradient(
              circle at 95% 90%,
              rgba(234,101,44,0.10),
              transparent 30%
            ),
            linear-gradient(135deg, #f5f6f9, #fffaf7, #f3f4f8);
        }

        .services-list-container {
          max-width: 1350px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 17px;
          align-items: stretch;
        }

        /* CARD */

        .service-detail-card {
          min-width: 0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border-radius: 13px;
          background: #fff;
          border: 1px solid #e9e9ed;
          box-shadow: 0 5px 18px rgba(21,27,43,0.07);
          opacity: 0;
          animation: serviceEntrance 0.65s ease forwards;
          animation-delay: calc(var(--card-index) * 0.06s);
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
        }

        .service-detail-card:hover {
          transform: translateY(-7px);
          border-color: #f2a47f;
          box-shadow: 0 14px 30px rgba(21,27,43,0.13),
                      0 0 15px rgba(234,101,44,0.10);
        }

        /* IMAGE */

        .service-detail-image {
          height: 135px;
          overflow: hidden;
          position: relative;
          background: #20283a;
        }

        .service-detail-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .service-detail-card:hover .service-detail-image img {
          transform: scale(1.1);
        }

        .service-detail-image::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(13,19,32,0.65),
            transparent 65%
          );
          pointer-events: none;
        }

        .service-number {
          position: absolute;
          z-index: 2;
          top: 10px;
          left: 10px;
          min-width: 31px;
          height: 29px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #ea652c;
          color: white;
          border-radius: 7px;
          font-size: 10px;
          font-weight: 850;
        }

        .image-overlay-label {
          position: absolute;
          bottom: 10px;
          left: 11px;
          z-index: 2;
          color: white;
          font-size: 8px;
          letter-spacing: 1.5px;
          font-weight: 800;
        }

        /* CARD CONTENT */

        .service-detail-content {
          padding: 12px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .service-top-label {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #9a9eaa;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .service-dot {
          height: 6px;
          width: 6px;
          background: #ea652c;
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* SERVICE NAME AND FEATURE COUNT */

        .service-title-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 6px;
          margin-bottom: 7px;
        }

        .service-title-row h3 {
          font-size: 14px;
          line-height: 1.35;
          margin: 0;
          color: #151b2b;
          font-weight: 850;
          transition: color 0.3s ease;
        }

        .service-detail-card:hover .service-title-row h3 {
          color: #ea652c;
        }

        .feature-count {
          min-width: 22px;
          height: 22px;
          padding: 0 5px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 20px;
          background: #fff0e9;
          color: #ea652c;
          font-size: 10px;
          font-weight: 850;
          flex-shrink: 0;
        }

        .service-description {
          color: #747b88;
          font-size: 10.5px;
          line-height: 1.6;
          min-height: 66px;
          margin: 0 0 10px;
        }

        /* FEATURE LIST */

        .service-detail-content ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .service-detail-content li {
          display: flex;
          align-items: flex-start;
          gap: 6px;
          margin-bottom: 7px;
          font-size: 10px;
          color: #626a78;
          line-height: 1.4;
        }

        .feature-check {
          color: #ea652c;
          background: #fff0e9;
          border-radius: 50%;
          min-width: 14px;
          height: 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          font-size: 9px;
          flex-shrink: 0;
        }

        /* VIEW MORE */

        .view-features-btn {
          align-self: flex-start;
          background: transparent;
          border: none;
          color: #ea652c;
          font-size: 10px;
          font-weight: 800;
          cursor: pointer;
          padding: 4px 0;
          margin-top: 2px;
        }

        .view-features-btn:hover {
          color: #151b2b;
          text-decoration: underline;
        }

        /* PRICE AND BOOKING */

        .service-card-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
          border-top: 1px solid #eceef2;
          padding-top: 10px;
          margin-top: auto;
        }

        .service-price {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .service-price small {
          color: #9a9eaa;
          font-size: 7px;
          letter-spacing: 0.8px;
          font-weight: 800;
        }

        .service-price strong {
          color: #ea652c;
          font-size: 10px;
          line-height: 1.4;
        }

        .book-service-btn {
          background: #151b2b;
          color: white;
          padding: 8px 9px;
          border-radius: 6px;
          text-decoration: none;
          font-size: 9px;
          font-weight: 800;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .book-service-btn:hover {
          background: #ea652c;
          transform: translateY(-2px);
        }

        .book-service-btn span {
          margin-left: 3px;
        }

        /* CTA */

        .services-cta {
          position: relative;
          overflow: hidden;
          text-align: center;
          padding: 38px 5%;
          background:
            radial-gradient(circle at 15% 50%, rgba(234,101,44,0.17), transparent 30%),
            linear-gradient(120deg, #111827, #202a3c);
          color: white;
        }

        .cta-decoration {
          position: absolute;
          width: 200px;
          height: 200px;
          border: 1px solid rgba(234,101,44,0.15);
          border-radius: 50%;
          right: -80px;
          top: -120px;
        }

        .services-cta > span {
          color: #ff9567;
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: 850;
        }

        .services-cta h2 {
          font-size: clamp(20px, 3vw, 27px);
          margin: 10px 0;
          font-weight: 850;
        }

        .services-cta p {
          color: #c4cbd6;
          font-size: 12px;
          margin: 0 0 18px;
          line-height: 1.6;
        }

        .services-cta a {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #ea652c;
          color: white;
          padding: 10px 20px;
          border-radius: 7px;
          text-decoration: none;
          font-size: 11px;
          font-weight: 850;
          transition: 0.3s ease;
        }

        .services-cta a:hover {
          background: white;
          color: #151b2b;
          transform: translateY(-3px);
        }

        /* ANIMATION */

        @keyframes serviceEntrance {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* TABLET */

        @media (max-width: 1050px) {
          .services-list-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .service-detail-image {
            height: 150px;
          }

          .service-description {
            min-height: 55px;
          }
        }

        /* MOBILE - TWO CARDS PER ROW */

        @media (max-width: 600px) {
          .services-page-hero {
            min-height: 225px;
            padding: 22px 5%;
          }

          .services-hero-content h1 {
            font-size: 27px;
          }

          .services-hero-content p {
            font-size: 11px;
          }

          .services-intro {
            padding: 25px 5% 18px;
          }

          .services-intro h2 {
            font-size: 21px;
          }

          .services-intro p {
            font-size: 11px;
          }

          .services-list {
            padding: 18px 3% 28px;
          }

          .services-list-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .service-detail-card {
            border-radius: 10px;
          }

          .service-detail-image {
            height: 105px;
          }

          .service-detail-content {
            padding: 9px;
          }

          .service-top-label {
            font-size: 7px;
            letter-spacing: 0.6px;
            margin-bottom: 6px;
          }

          .service-title-row {
            gap: 4px;
          }

          .service-title-row h3 {
            font-size: 11px;
          }

          .feature-count {
            min-width: 19px;
            height: 19px;
            font-size: 9px;
          }

          .service-description {
            font-size: 9px;
            line-height: 1.5;
            min-height: 68px;
            margin-bottom: 8px;
          }

          .service-detail-content li {
            font-size: 9px;
            gap: 4px;
            margin-bottom: 6px;
          }

          .feature-check {
            min-width: 12px;
            height: 12px;
            font-size: 8px;
          }

          .view-features-btn {
            font-size: 9px;
          }

          .service-card-bottom {
            gap: 5px;
            padding-top: 8px;
          }

          .service-price small {
            font-size: 6px;
          }

          .service-price strong {
            font-size: 8px;
          }

          .book-service-btn {
            padding: 7px 6px;
            font-size: 8px;
          }

          .services-cta {
            padding: 30px 5%;
          }

          .services-cta h2 {
            font-size: 19px;
          }
        }

        /* EXTRA SMALL MOBILE */

        @media (max-width: 360px) {
          .services-list-container {
            gap: 8px;
          }

          .service-detail-content {
            padding: 7px;
          }

          .service-title-row h3 {
            font-size: 10px;
          }

          .service-description {
            font-size: 8.5px;
          }

          .book-service-btn {
            padding: 6px 5px;
            font-size: 7px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .service-detail-card {
            animation: none;
            opacity: 1;
          }

          .service-detail-card,
          .service-detail-image img {
            transition: none;
          }
        }

      `}</style>
    </div>
  );
}

export default ServicesPage;