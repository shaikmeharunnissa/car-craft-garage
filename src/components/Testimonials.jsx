import React, { useState } from "react";

function Testimonials() {
  const [showAll, setShowAll] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: "Rahul Sharma",
      vehicle: "Hyundai Creta",
      review:
        "Excellent service! The team handled my car professionally. The booking process was simple, and the service quality was outstanding.",
      rating: 5,
      initial: "R",
      color: "#ff7139",
    },
    {
      id: 2,
      name: "Priya Reddy",
      vehicle: "Honda City",
      review:
        "Very convenient experience. I received regular updates about my vehicle, and the technicians did a wonderful job.",
      rating: 5,
      initial: "P",
      color: "#8b5cf6",
    },
    {
      id: 3,
      name: "Arjun Kumar",
      vehicle: "Tata Nexon",
      review:
        "Professional staff, transparent pricing, and quick service. Car Craft made vehicle maintenance much easier for me.",
      rating: 5,
      initial: "A",
      color: "#0ea5e9",
    },
    {
      id: 4,
      name: "Sneha Patel",
      vehicle: "Maruti Baleno",
      review:
        "I loved the overall experience. The booking was easy, the staff were friendly, and my car was delivered on time.",
      rating: 5,
      initial: "S",
      color: "#ec4899",
    },
    {
      id: 5,
      name: "Vikram Singh",
      vehicle: "Kia Seltos",
      review:
        "Great experience from booking to delivery. The team explained everything clearly and provided quality service.",
      rating: 5,
      initial: "V",
      color: "#14b8a6",
    },
    {
      id: 6,
      name: "Ananya Rao",
      vehicle: "Toyota Innova",
      review:
        "The doorstep pickup option was very helpful. The entire process was smooth, convenient, and professional.",
      rating: 5,
      initial: "A",
      color: "#f59e0b",
    },
    {
      id: 7,
      name: "Karthik Reddy",
      vehicle: "Mahindra XUV700",
      review:
        "Excellent customer support and skilled technicians. I am happy with the service and would recommend Car Craft.",
      rating: 5,
      initial: "K",
      color: "#6366f1",
    },
    {
      id: 8,
      name: "Divya Sharma",
      vehicle: "Volkswagen Polo",
      review:
        "A reliable platform for car maintenance. The service updates and professional approach made the experience great.",
      rating: 5,
      initial: "D",
      color: "#e879a5",
    },
  ];

  const visibleReviews = showAll
    ? testimonials
    : testimonials.slice(0, 4);

  return (
    <section className="testimonials-section">
      <div className="testimonial-glow glow-one"></div>
      <div className="testimonial-glow glow-two"></div>

      <div className="testimonial-container">
        <div className="testimonial-heading">
          <span className="testimonial-label">
            <span className="label-dot"></span>
            CUSTOMER EXPERIENCES
          </span>

          <h2>
            What Our Customers <span>Say</span>
          </h2>

          <p>
            Real experiences that reflect our commitment to quality,
            trust, and excellent automobile care.
          </p>
        </div>

        <div className="testimonial-grid">
          {visibleReviews.map((item, index) => (
            <div
              className="testimonial-card"
              key={item.id}
              style={{ "--card-color": item.color }}
            >
              <div className="card-top">
                <div className="quote-icon">“</div>
                <div className="rating">
                  {"★".repeat(item.rating)}
                </div>
              </div>

              <p className="review-text">{item.review}</p>

              <div className="review-divider"></div>

              <div className="customer-info">
                <div className="customer-avatar">
                  {item.initial}
                </div>

                <div className="customer-details">
                  <h4>{item.name}</h4>
                  <span>{item.vehicle}</span>
                </div>

                <div className="customer-check">✓</div>
              </div>

              <div className="card-number">
                {String(index + 1).padStart(2, "0")}
              </div>
            </div>
          ))}
        </div>

        <div className="testimonial-button-area">
          <button
            className="view-reviews-btn"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show Less" : "View More Reviews"}
            <span>{showAll ? "↑" : "→"}</span>
          </button>
        </div>

        <div className="testimonial-bottom">
          <span>CAR CRAFT</span>
          <p>Every journey deserves excellent care.</p>
        </div>
      </div>

      <style>{`
        .testimonials-section {
          position: relative;
          overflow: hidden;
          padding: 55px 5%;
          background: linear-gradient(
            125deg,
            #111827 0%,
            #151b2b 50%,
            #202438 100%
          );
          font-family: Arial, sans-serif;
        }

        .testimonial-container {
          max-width: 1450px;
          margin: auto;
          position: relative;
          z-index: 2;
        }

        /* BACKGROUND GLOW */

        .testimonial-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          pointer-events: none;
          opacity: 0.22;
        }

        .glow-one {
          width: 300px;
          height: 300px;
          background: #ea652c;
          top: -100px;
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

        .testimonial-heading {
          text-align: center;
          margin-bottom: 38px;
        }

        .testimonial-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #ff956c;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 12px;
        }

        .label-dot {
          width: 8px;
          height: 8px;
          background: #ea652c;
          border-radius: 50%;
          box-shadow: 0 0 12px #ea652c;
        }

        .testimonial-heading h2 {
          color: #ffffff;
          font-size: clamp(26px, 3.5vw, 38px);
          font-weight: 800;
          margin: 0 0 12px;
        }

        .testimonial-heading h2 span {
          color: #ff7945;
        }

        .testimonial-heading p {
          color: #b7bdcb;
          font-size: 14px;
          line-height: 1.7;
          max-width: 570px;
          margin: auto;
        }

        /* TESTIMONIAL GRID */

        .testimonial-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        /* TESTIMONIAL CARD */

        .testimonial-card {
          position: relative;
          overflow: hidden;
          padding: 22px 18px;
          min-width: 0;
          min-height: 245px;
          display: flex;
          flex-direction: column;
          background: linear-gradient(
            145deg,
            rgba(255,255,255,0.12),
            rgba(255,255,255,0.045)
          );
          border: 1px solid rgba(255,255,255,0.13);
          border-radius: 17px;
          backdrop-filter: blur(12px);
          transition: 0.35s ease;
        }

        .testimonial-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: var(--card-color);
          box-shadow: 0 0 15px var(--card-color);
        }

        .testimonial-card::after {
          content: "";
          position: absolute;
          width: 110px;
          height: 110px;
          border-radius: 50%;
          background: var(--card-color);
          opacity: 0.08;
          filter: blur(35px);
          right: -45px;
          top: 35px;
          transition: 0.35s ease;
        }

        .testimonial-card:hover {
          transform: translateY(-9px);
          border-color: var(--card-color);
          box-shadow: 0 15px 35px rgba(0,0,0,0.25);
          background: linear-gradient(
            145deg,
            rgba(255,255,255,0.17),
            rgba(255,255,255,0.07)
          );
        }

        .testimonial-card:hover::after {
          opacity: 0.22;
          transform: scale(1.4);
        }

        /* CARD TOP */

        .card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 15px;
        }

        .quote-icon {
          color: var(--card-color);
          font-size: 52px;
          line-height: 35px;
          font-family: Georgia, serif;
          font-weight: bold;
        }

        .rating {
          color: #ffb547;
          font-size: 16px;
          letter-spacing: 2px;
        }

        /* REVIEW */

        .review-text {
          color: #e0e4ec;
          font-size: 13px;
          line-height: 1.8;
          margin: 0 0 20px;
          flex: 1;
          position: relative;
          z-index: 1;
        }

        .review-divider {
          height: 1px;
          background: rgba(255,255,255,0.13);
          margin-bottom: 15px;
        }

        /* CUSTOMER INFO */

        .customer-info {
          display: flex;
          align-items: center;
          gap: 11px;
          position: relative;
          z-index: 1;
        }

        .customer-avatar {
          width: 42px;
          height: 42px;
          min-width: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 17px;
          font-weight: 800;
          background: var(--card-color);
          box-shadow: 0 0 15px rgba(255,255,255,0.12);
        }

        .customer-details {
          flex: 1;
          min-width: 0;
        }

        .customer-details h4 {
          color: #fff;
          font-size: 13px;
          margin: 0 0 5px;
          font-weight: 700;
        }

        .customer-details span {
          color: #aeb7c7;
          font-size: 11px;
        }

        .customer-check {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(34,197,94,0.15);
          color: #4ade80;
          font-size: 12px;
          font-weight: bold;
          flex-shrink: 0;
        }

        .card-number {
          position: absolute;
          right: 12px;
          bottom: 55px;
          font-size: 43px;
          font-weight: 900;
          color: rgba(255,255,255,0.035);
          pointer-events: none;
        }

        /* VIEW MORE BUTTON */

        .testimonial-button-area {
          text-align: center;
          margin-top: 30px;
        }

        .view-reviews-btn {
          display: inline-flex;
          align-items: center;
          gap: 15px;
          padding: 12px 24px;
          border: none;
          border-radius: 30px;
          background: linear-gradient(135deg, #ea652c, #ff8a4c);
          color: white;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 7px 22px rgba(234,101,44,0.28);
          transition: 0.3s ease;
        }

        .view-reviews-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 28px rgba(234,101,44,0.45);
        }

        .view-reviews-btn span {
          font-size: 18px;
        }

        /* BOTTOM */

        .testimonial-bottom {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 35px;
          padding-top: 18px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        .testimonial-bottom span {
          color: #ff7945;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .testimonial-bottom p {
          color: #9ca3af;
          font-size: 12px;
          margin: 0;
        }

        /* TABLET */

        @media (max-width: 1050px) {
          .testimonial-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* MOBILE - TWO CARDS PER ROW */

        @media (max-width: 550px) {
          .testimonials-section {
            padding: 35px 4%;
          }

          .testimonial-heading {
            margin-bottom: 24px;
          }

          .testimonial-label {
            font-size: 9px;
            letter-spacing: 1.3px;
            gap: 6px;
          }

          .label-dot {
            width: 6px;
            height: 6px;
          }

          .testimonial-heading h2 {
            font-size: 23px;
          }

          .testimonial-heading p {
            font-size: 11px;
            line-height: 1.6;
          }

          .testimonial-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 11px;
          }

          .testimonial-card {
            min-height: 0;
            padding: 14px 10px;
            border-radius: 12px;
          }

          .card-top {
            margin-bottom: 10px;
          }

          .quote-icon {
            font-size: 36px;
            line-height: 27px;
          }

          .rating {
            font-size: 11px;
            letter-spacing: 1px;
          }

          .review-text {
            font-size: 10px;
            line-height: 1.6;
            margin-bottom: 13px;
          }

          .review-divider {
            margin-bottom: 10px;
          }

          .customer-info {
            gap: 7px;
          }

          .customer-avatar {
            width: 30px;
            height: 30px;
            min-width: 30px;
            font-size: 13px;
          }

          .customer-details h4 {
            font-size: 10px;
            line-height: 1.3;
            margin-bottom: 3px;
          }

          .customer-details span {
            font-size: 8px;
          }

          .customer-check {
            width: 16px;
            height: 16px;
            font-size: 9px;
          }

          .card-number {
            right: 7px;
            bottom: 43px;
            font-size: 30px;
          }

          .testimonial-button-area {
            margin-top: 22px;
          }

          .view-reviews-btn {
            padding: 10px 19px;
            gap: 10px;
            font-size: 11px;
          }

          .view-reviews-btn span {
            font-size: 15px;
          }

          .testimonial-bottom {
            flex-direction: column;
            gap: 6px;
            margin-top: 25px;
            padding-top: 14px;
          }

          .testimonial-bottom span {
            font-size: 10px;
          }

          .testimonial-bottom p {
            font-size: 10px;
            text-align: center;
          }
        }

        /* VERY SMALL MOBILE */

        @media (max-width: 360px) {
          .testimonial-grid {
            gap: 8px;
          }

          .testimonial-card {
            padding: 12px 8px;
          }

          .review-text {
            font-size: 9px;
          }

          .customer-details h4 {
            font-size: 9px;
          }

          .customer-details span {
            font-size: 7px;
          }

          .customer-avatar {
            width: 27px;
            height: 27px;
            min-width: 27px;
          }
        }

        /* MOBILE LANDSCAPE */

        @media (max-width: 950px) and (orientation: landscape) {
          .testimonial-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .testimonial-card {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .testimonial-card,
          .testimonial-card::after,
          .view-reviews-btn {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

export default Testimonials;