
import React from "react";
import { Link } from "react-router-dom";

function SuccessStoriesPage() {
  const stories = [
    {
      id: 1,
      name: "Rahul Sharma",
      vehicle: "Jaguar XJL",
      service: "Complete Engine Repair",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCRu87oA_u5K_yTqZ-BYPjFpLMEhhyLTScATWWcaGQy2T5Ii0Z9vGhs8Q&s=10",
      rating: 5,
      review:
        "The technicians explained the repair before starting. I appreciated the clear updates and the way the team handed my car back.",
      result:
        "“A prestigious Jaguar XJL, a challenging engine repair, and a successful comeback! Another milestone achieved with dedication, expertise, and precision at our garage. We don't just repair cars; we conquer challenges!”",
      icon: "⚙️",
    },
    {
      id: 2,
      name: "Priya Reddy",
      vehicle: "BMW X5",
      service: "Electrical Issue",
      image:
        "https://www.autofay.ae/cdn/bmw-x5-common-problems-uae/large/image.jpg",
      rating: 5,
      review:
        "The team explained the electrical issue clearly and kept me informed. They were patient with all my questions, and the experience was smooth.",
      result:
        "BMW X5 electrical issues diagnosed and resolved successfully at our garage.",
      icon: "🔌",
    },
    {
      id: 3,
      name: "Arjun Kumar",
      vehicle: "Mercedes Benz GLE 350D",
      service: "Accident Repair",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4OHCclW_ZvWDqMEHUZyF8eLG8rKXZJ-FxGbIxuKeHbbIdpMqzFLL9lGg&s=10",
      rating: 5,
      review:
        "The team explained the restoration process and kept me updated. I was happy with the attention given to the vehicle.",
      result:
        "From accident damage to a stunning restoration! Successfully completed the complete repair and restoration of the Mercedes-Benz GLE 350d, including engine repairs, denting, painting, and sensor-related issues.",
      icon: "🚘",
    },
    {
      id: 4,
      name: "VW Tiguan",
      vehicle: "Volkswagen Tiguan",
      service: "Electrical & Sensor",
      image:
        "https://southsideeuro.com/wp-content/uploads/2025/02/European-car-electric-diagnostic-service.webp",
      rating: 5,
      review:
        "The manager discussed the inspection findings with me, and the technicians showed care throughout the repair. I left feeling informed.",
      result:
        "Successfully diagnosed and rectified multiple electrical and sensor-related issues in the Volkswagen Tiguan with proper troubleshooting, technical expertise, and precision.",
      icon: "🔧",
    },
    {
      id: 5,
      name: "Sneha Varma",
      vehicle: "BMW X5",
      service: "Accident Issue",
      image:
        "https://images.squarespace-cdn.com/content/v1/57eecf2e8419c23ff36a77ec/1488207800109-IK21N8Y44IWMLTSSVV8Z/bmw-x5-repair-before-and-after.jpg",
      rating: 5,
      review:
        "The staff explained the repair process and answered my questions. The finished vehicle looked neat, and the experience was organised.",
      result:
        "The BMW X5 accident vehicle has been completely restored with full-body denting and painting, bringing back its premium look and elegant finish.",
      icon: "🎨",
    },
    {
      id: 6,
      name: "Vikram Rao",
      vehicle: "Skoda Octavia",
      service: "Electrical and Sensor",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ1kqrHvwKvM_zoHGoBPys2_M5Ue6PYm21K_dlI6brApdS5M-byRO7sb_i&s=10",
      rating: 5,
      review:
        "The team shared the inspection findings and explained what needed attention. I valued the straightforward discussion.",
      result:
        "The Skoda Octavia was facing complex sensor-related issues. With detailed diagnosis, advanced troubleshooting, and technical expertise, our team successfully identified and rectified the problems.",
      icon: "🛠️",
    },
  ];

  const benefits = [
    {
      icon: "👨‍🔧",
      title: "Experienced Technicians",
      description:
        "Professional technicians who understand vehicle problems and deliver quality repairs.",
    },
    {
      icon: "💰",
      title: "Affordable Charges",
      description:
        "Quality repairs at reasonable prices compared with other service providers.",
    },
    {
      icon: "🔩",
      title: "Quality Spare Parts",
      description:
        "Carefully selected spare parts for dependable vehicle performance.",
    },
    {
      icon: "🛡️",
      title: "Reliable Workmanship",
      description:
        "Attention to detail, proper inspection and a focus on customer satisfaction.",
    },
  ];

  return (
    <div className="success-page">

      {/* HERO SECTION */}
      <section className="success-hero">
        <div className="success-hero-overlay"></div>

        <div className="success-hero-content">
          <span className="success-tag">
            <span className="tag-dot"></span>
            CUSTOMER SATISFACTION • QUALITY SERVICE
          </span>

          <h1>
            Every Repair Has
            <br />
            A <span>Success Story.</span>
          </h1>

          <p>
            From engine repairs to accident restoration, we bring
            vehicles back to life with expert workmanship,
            affordable charges and care you can trust.
          </p>

          <div className="hero-buttons">
            <Link to="/get-started" className="success-btn">
              Book Your Service <span>→</span>
            </Link>

            <a href="#customer-stories" className="success-outline-btn">
              Explore Our Work
            </a>
          </div>

          <div className="hero-trust">
            <div>
              <strong>Expert</strong>
              <span>Technicians</span>
            </div>

            <div>
              <strong>Fair</strong>
              <span>Pricing</span>
            </div>

            <div>
              <strong>Quality</strong>
              <span>Repairs</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="success-intro">
        <span className="section-label">
          DRIVEN BY CUSTOMER TRUST
        </span>

        <h2>
          Happy Customers,
          <br />
          <span>Better Journeys</span>
        </h2>

        <p>
          A damaged vehicle, an engine problem or regular maintenance —
          every customer deserves dependable service. At Car Craft,
          we focus on professional repairs, transparent pricing and
          a satisfying service experience.
        </p>

        <div className="intro-line"></div>
      </section>

      {/* SERVICE HIGHLIGHTS */}
      <section className="service-highlights">
        <div className="highlight-item">
          <div className="highlight-icon">⚙️</div>
          <div>
            <h3>Engine Repair</h3>
            <p>Expert engine inspection and repair.</p>
          </div>
        </div>

        <div className="highlight-item">
          <div className="highlight-icon">🚘</div>
          <div>
            <h3>Accident Repair</h3>
            <p>Bodywork, denting and painting.</p>
          </div>
        </div>

        <div className="highlight-item">
          <div className="highlight-icon">✨</div>
          <div>
            <h3>Car Detailing</h3>
            <p>Interior and exterior restoration.</p>
          </div>
        </div>

        <div className="highlight-item">
          <div className="highlight-icon">🔧</div>
          <div>
            <h3>General Service</h3>
            <p>Maintenance and vehicle inspection.</p>
          </div>
        </div>
      </section>

      {/* CUSTOMER SUCCESS STORIES */}
      <section className="stories-section" id="customer-stories">

        <div className="stories-heading">
          <div>
            <div className="stories-eyebrow">
              <span className="eyebrow-icon">✦</span>
              <span>OUR WORK</span>
              <span className="eyebrow-dot">•</span>
              <span>CUSTOMER EXPERIENCES</span>
            </div>

            <h2>
              Repairs That Make
              <span> A Difference</span>
            </h2>

            <p>
              Explore examples of vehicle services, repairs and
              customer experiences.
            </p>
          </div>

          <div className="stories-heading-badge">
            <span>★</span>
            <div>
              <strong>Quality First</strong>
              <small>Every Vehicle Matters</small>
            </div>
          </div>
        </div>

        <div className="stories-grid">
          {stories.map((story) => (
            <div className="story-card" key={story.id}>

              <div className="story-image">
                <img
                  src={story.image}
                  alt={`${story.service} at Car Craft Garage`}
                  loading="lazy"
                />

                <span className="story-service">
                  {story.icon} {story.service}
                </span>

                <div className="image-number">
                  0{story.id}
                </div>
              </div>

              <div className="story-content">

                <div className="story-top">
                  <span className="story-category">
                    SERVICE SUCCESS
                  </span>

                  <div className="story-rating">
                    {"★".repeat(story.rating)}
                  </div>
                </div>

                <h3 className="story-vehicle">
                  {story.vehicle}
                </h3>

                {/* REPAIR RESULT */}
                <div className="story-result">
                  <div className="result-check">✓</div>

                  <div>
                    <small>WORK COMPLETED</small>
                    <strong>{story.result}</strong>
                  </div>
                </div>

                {/* CUSTOMER DETAILS */}
                <div className="story-customer">
                  <div className="customer-avatar">
                    {story.name.charAt(0)}
                  </div>

                  <div>
                    <h4>{story.name}</h4>
                    <p>Customer Experience</p>
                  </div>

                  <span className="verified-mark">✓</span>
                </div>

                {/* CUSTOMER REVIEW AT BOTTOM */}
                <div className="story-review-box">
                  <span className="review-quote">“</span>
                  <p className="story-review">
                    {story.review}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

        <p className="stories-disclaimer">
          Note: The photos are illustrative stock images, and the
          customer names and experiences are sample content. Replace
          them with approved real customer photos and verified feedback
          before publishing.
        </p>
      </section>

      {/* WHY CUSTOMERS CHOOSE US */}
      <section className="success-benefits">
        <div className="benefits-heading">
          <span className="section-label">
            THE CAR CRAFT DIFFERENCE
          </span>

          <h2>
            Quality Repairs.
            <span> Honest Pricing.</span>
          </h2>

          <p>
            We believe great vehicle care should be professional,
            dependable and affordable.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div className="benefit-card" key={index}>
              <div className="benefit-number">
                0{index + 1}
              </div>

              <div className="benefit-icon">
                {benefit.icon}
              </div>

              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>

              <div className="benefit-bottom-line"></div>
            </div>
          ))}
        </div>
      </section>

      {/* SHOWROOM EXPERIENCE */}
      <section className="showroom-section">
        <div className="showroom-image">
          <img
            src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=85"
            alt="Automobile service workshop"
            loading="lazy"
          />

          <div className="showroom-image-label">
            <span>CAR CRAFT</span>
            <strong>Professional Vehicle Care</strong>
          </div>
        </div>

        <div className="showroom-content">
          <span className="section-label">
            MORE THAN JUST A GARAGE
          </span>

          <h2>
            Your Car Deserves
            <span> Professional Care.</span>
          </h2>

          <p>
            From the first inspection to the final quality check,
            we aim to make every service experience comfortable and
            transparent. Our goal is to help customers get dependable
            vehicle care without unnecessary expenses.
          </p>

          <div className="showroom-points">
            <div><span>✓</span> Clear service estimates</div>
            <div><span>✓</span> Professional repair process</div>
            <div><span>✓</span> Quality-focused inspection</div>
            <div><span>✓</span> Customer-first approach</div>
          </div>

          <Link to="/services" className="showroom-btn">
            Explore Our Services →
          </Link>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="success-cta">
        <div className="cta-glow"></div>

        <div className="cta-content">
          <span className="section-label">
            LET'S TAKE CARE OF YOUR CAR
          </span>

          <h2>
            Your Car's Next
            <span> Success Story Starts Here.</span>
          </h2>

          <p>
            Need an engine repair, accident service or regular
            maintenance? Get professional vehicle care at reasonable prices.
          </p>

          <Link to="/get-started" className="success-btn">
            Book Your Service <span>→</span>
          </Link>
        </div>
      </section>

      {/* PAGE CSS */}
      <style>{`
        .success-page {
          font-family: Arial, sans-serif;
          color: #151b2b;
          background: #fff;
          overflow: hidden;
        }

        .success-page * {
          box-sizing: border-box;
        }

        /* HERO */

        .success-hero {
          min-height: 390px;
          position: relative;
          display: flex;
          align-items: center;
          padding: 45px 8%;
          background: url("https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=85") center/cover no-repeat;
        }

        .success-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(10,16,30,.96),
            rgba(10,16,30,.78) 48%,
            rgba(10,16,30,.25)
          );
        }

        .success-hero-content {
          position: relative;
          z-index: 2;
          max-width: 650px;
          color: white;
          animation: successFadeUp .8s ease both;
        }

        .success-tag {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #ff9a6d;
          font-weight: bold;
          letter-spacing: 1.5px;
          font-size: 10px;
        }

        .tag-dot {
          width: 7px;
          height: 7px;
          background: #ea652c;
          border-radius: 50%;
          box-shadow: 0 0 12px #ea652c;
        }

        .success-hero h1 {
          font-size: clamp(20px, 3vw, 30px);
          line-height: 1.12;
          margin: 16px 0 12px;
          font-weight: 800;
        }

        .success-hero h1 span {
          color: #ea652c;
        }

        .success-hero p {
          font-size: 13px;
          line-height: 1.65;
          color: #d7dce5;
          max-width: 560px;
          margin: 0 0 18px;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .success-btn,
        .success-outline-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 10px 17px;
          text-decoration: none;
          border-radius: 6px;
          font-size: 12px;
          font-weight: bold;
          transition: .3s;
        }

        .success-btn {
          background: #ea652c;
          color: white;
          border: 1px solid #ea652c;
        }

        .success-btn:hover {
          background: white;
          color: #ea652c;
          transform: translateY(-2px);
        }

        .success-btn span {
          font-size: 16px;
        }

        .success-outline-btn {
          border: 1px solid rgba(255,255,255,.55);
          color: white;
        }

        .success-outline-btn:hover {
          background: white;
          color: #151b2b;
        }

        .hero-trust {
          display: flex;
          gap: 30px;
          margin-top: 25px;
          padding-top: 14px;
          border-top: 1px solid rgba(255,255,255,.2);
          max-width: 420px;
        }

        .hero-trust div {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .hero-trust strong {
          color: #ff9a6d;
          font-size: 14px;
        }

        .hero-trust span {
          color: #d2d5dc;
          font-size: 10px;
        }

        /* INTRODUCTION */

        .success-intro {
          max-width: 850px;
          margin: auto;
          padding: 65px 20px 35px;
          text-align: center;
        }

        .section-label {
          color: #ea652c;
          font-weight: bold;
          letter-spacing: 2px;
          font-size: 11px;
        }

        .success-intro h2 {
          font-size: clamp(28px, 4vw, 40px);
          line-height: 1.25;
          margin: 15px 0;
          color: #151b2b;
        }

        .success-intro h2 span,
        .stories-heading h2 span,
        .benefits-heading h2 span {
          color: #ea652c;
        }

        .success-intro p {
          color: #687080;
          line-height: 1.8;
          font-size: 15px;
        }

        .intro-line {
          width: 65px;
          height: 4px;
          background: #ea652c;
          border-radius: 10px;
          margin: 25px auto 0;
        }

        /* SERVICE HIGHLIGHTS */

        .service-highlights {
          background: #151b2b;
          padding: 27px 7%;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .highlight-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 10px;
          border-right: 1px solid rgba(255,255,255,.12);
        }

        .highlight-item:last-child {
          border-right: none;
        }

        .highlight-icon {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: rgba(234,101,44,.15);
          color: #ff9a6d;
          font-size: 24px;
        }

        .highlight-item h3 {
          color: white;
          font-size: 15px;
          margin: 0 0 7px;
        }

        .highlight-item p {
          color: #aeb5c3;
          font-size: 12px;
          line-height: 1.5;
          margin: 0;
        }

        /* CUSTOMER STORIES */

        .stories-section {
          padding: 48px 6%;
          background: #f6f7f9;
        }

        .stories-heading {
          max-width: 1150px;
          margin: 0 auto 25px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 15px;
        }

        /* REDESIGNED SECTION LABEL */

        .stories-eyebrow {
          display: inline-flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 9px;
          padding: 10px 16px;
          margin-bottom: 10px;
          color: #151b2b;
          background: #fff0e9;
          border: 1px solid #ffd8c7;
          border-radius: 30px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.2px;
          box-shadow: 0 5px 15px rgba(234,101,44,.07);
        }

        .eyebrow-icon {
          color: #ea652c;
          font-size: 15px;
        }

        .eyebrow-dot {
          color: #ea652c;
          font-size: 15px;
        }

        .stories-heading h2 {
          font-size: clamp(24px, 3vw, 32px);
          margin: 8px 0;
          color: #151b2b;
        }

        .stories-heading p {
          color: #727987;
          line-height: 1.5;
          margin: 0;
          font-size: 12px;
        }

        .stories-heading-badge {
          display: flex;
          align-items: center;
          gap: 9px;
          background: white;
          padding: 9px 13px;
          border-radius: 9px;
          box-shadow: 0 4px 15px rgba(0,0,0,.05);
          flex-shrink: 0;
        }

        .stories-heading-badge > span {
          color: #ea652c;
          font-size: 22px;
        }

        .stories-heading-badge div {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .stories-heading-badge strong {
          color: #151b2b;
          font-size: 11px;
        }

        .stories-heading-badge small {
          color: #777;
          font-size: 9px;
        }

        /* STORY GRID */

        .stories-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          max-width: 1150px;
          margin: auto;
        }

        .story-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #eceef2;
          box-shadow: 0 4px 16px rgba(20,28,45,.05);
          transition: .3s;
          animation: successFadeUp .6s ease both;
          display: flex;
          flex-direction: column;
        }

        .story-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 28px rgba(20,28,45,.11);
          border-color: rgba(234,101,44,.3);
        }

        .story-image {
          height: 175px;
          position: relative;
          overflow: hidden;
          background: #ddd;
        }

        .story-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .5s;
        }

        .story-card:hover .story-image img {
          transform: scale(1.06);
        }

        .story-image::after {
          content: "";
          position: absolute;
          inset: 35% 0 0;
          background: linear-gradient(
            transparent,
            rgba(10,15,25,.65)
          );
          pointer-events: none;
        }

        .story-service {
          position: absolute;
          z-index: 2;
          bottom: 10px;
          left: 10px;
          background: #ea652c;
          color: white;
          padding: 6px 9px;
          border-radius: 5px;
          font-size: 9px;
          font-weight: bold;
        }

        .image-number {
          position: absolute;
          z-index: 2;
          top: 9px;
          right: 10px;
          color: white;
          font-size: 11px;
          font-weight: bold;
          background: rgba(10,15,25,.55);
          padding: 5px 7px;
          border-radius: 5px;
        }

        .story-content {
          padding: 15px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .story-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .story-category {
          font-size: 9px;
          letter-spacing: .8px;
          color: #ea652c;
          font-weight: bold;
        }

        .story-rating {
          color: #f5a623;
          font-size: 13px;
          letter-spacing: 1px;
        }

        .story-vehicle {
          font-size: 16px;
          margin: 10px 0 8px;
          color: #151b2b;
        }

        /* REPAIR RESULT */

        .story-result {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          background: #fff2ec;
          border: 1px solid #ffe0d2;
          padding: 10px;
          border-radius: 7px;
          margin: 5px 0 12px;
        }

        .result-check {
          width: 23px;
          height: 23px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #ea652c;
          color: white;
          border-radius: 50%;
          font-weight: bold;
          flex-shrink: 0;
          font-size: 12px;
        }

        .story-result div:last-child {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .story-result small {
          font-size: 8px;
          color: #8c7064;
          letter-spacing: .8px;
          font-weight: bold;
        }

        .story-result strong {
          color: #151b2b;
          font-size: 10px;
          line-height: 1.5;
          font-weight: 600;
        }

        /* CUSTOMER DETAILS */

        .story-customer {
          display: flex;
          align-items: center;
          gap: 8px;
          padding-top: 10px;
          border-top: 1px solid #eee;
        }

        .customer-avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ea652c, #f89b6e);
          color: white;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 14px;
          font-weight: bold;
        }

        .story-customer h4 {
          font-size: 11px;
          margin: 0 0 3px;
          color: #151b2b;
        }

        .story-customer p {
          color: #89909c;
          font-size: 9px;
          margin: 0;
        }

        .verified-mark {
          margin-left: auto;
          background: #e9f8ef;
          color: #219653;
          width: 19px;
          height: 19px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 10px;
          font-weight: bold;
        }

        /* CUSTOMER REVIEW AT THE BOTTOM */

        .story-review-box {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          margin-top: 12px;
          padding: 11px;
          border-radius: 8px;
          background: #f8f9fb;
          border-left: 3px solid #ea652c;
          flex: 1;
        }

        .review-quote {
          color: #ea652c;
          font-size: 27px;
          line-height: .9;
          font-weight: 800;
        }

        .story-review {
          color: #626b79;
          line-height: 1.6;
          font-size: 11px;
          margin: 0;
        }

        .stories-disclaimer {
          max-width: 1150px;
          margin: 18px auto 0;
          color: #858b96;
          font-size: 9px;
          line-height: 1.5;
          text-align: center;
        }

        /* BENEFITS */

        .success-benefits {
          padding: 45px 6%;
          text-align: center;
          background: white;
        }

        .benefits-heading h2 {
          font-size: clamp(24px, 3vw, 32px);
          margin: 9px 0;
          color: #151b2b;
        }

        .benefits-heading p {
          color: #777f8d;
          font-size: 12px;
          margin-bottom: 25px;
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          max-width: 950px;
          margin: auto;
        }

        .benefit-card {
          width: 180px;
          min-height: 180px;
          margin: auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 16px;
          border-radius: 50%;
          background: #fff7f3;
          border: 1px solid #ffd9c9;
          transition: .3s;
        }

        .benefit-card:hover {
          transform: translateY(-4px);
          background: #fff0e9;
          box-shadow: 0 8px 22px rgba(234,101,44,.12);
        }

        .benefit-number {
          display: none;
        }

        .benefit-icon {
          width: 43px;
          height: 43px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          border-radius: 50%;
          font-size: 22px;
          margin-bottom: 8px;
        }

        .benefit-card h3 {
          font-size: 12px;
          margin: 0 0 6px;
          color: #151b2b;
        }

        .benefit-card p {
          color: #737b89;
          line-height: 1.4;
          font-size: 9px;
          margin: 0;
        }

        .benefit-bottom-line {
          width: 24px;
          height: 2px;
          background: #ea652c;
          border-radius: 5px;
          margin-top: 8px;
        }

        /* SHOWROOM */

        .showroom-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 35px;
          padding: 45px 7%;
          background: #f6f7f9;
        }

        .showroom-image {
          height: 300px;
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 12px 28px rgba(0,0,0,.1);
        }

        .showroom-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: .5s;
        }

        .showroom-image:hover img {
          transform: scale(1.04);
        }

        .showroom-image-label {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          color: white;
          background: linear-gradient(
            transparent,
            rgba(10,15,25,.9)
          );
        }

        .showroom-image-label span {
          color: #ff9a6d;
          font-size: 9px;
          font-weight: bold;
          letter-spacing: 1.5px;
        }

        .showroom-image-label strong {
          font-size: 17px;
        }

        .showroom-content h2 {
          font-size: clamp(25px, 3vw, 34px);
          line-height: 1.2;
          margin: 10px 0;
          color: #151b2b;
        }

        .showroom-content h2 span {
          color: #ea652c;
        }

        .showroom-content > p {
          color: #707987;
          font-size: 12px;
          line-height: 1.65;
        }

        .showroom-points {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 11px;
          margin: 18px 0;
        }

        .showroom-points div {
          color: #343b49;
          font-size: 11px;
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .showroom-points span {
          background: #fff0e9;
          color: #ea652c;
          width: 19px;
          height: 19px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-weight: bold;
          flex-shrink: 0;
        }

        .showroom-btn {
          display: inline-block;
          background: #151b2b;
          color: white;
          padding: 10px 17px;
          text-decoration: none;
          border-radius: 6px;
          font-size: 11px;
          font-weight: bold;
          transition: .3s;
        }

        .showroom-btn:hover {
          background: #ea652c;
          transform: translateY(-2px);
        }

        /* CTA */

        .success-cta {
          position: relative;
          overflow: hidden;
          background: linear-gradient(120deg, #111827, #202b42);
          color: white;
          text-align: center;
          padding: 48px 20px;
        }

        .cta-glow {
          position: absolute;
          width: 300px;
          height: 300px;
          background: rgba(234,101,44,.15);
          filter: blur(90px);
          border-radius: 50%;
          top: -150px;
          left: 50%;
          transform: translateX(-50%);
        }

        .cta-content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: auto;
        }

        .success-cta h2 {
          font-size: clamp(24px, 3.5vw, 34px);
          line-height: 1.25;
          margin: 12px 0;
        }

        .success-cta h2 span {
          color: #ff8752;
        }

        .success-cta p {
          color: #c5cad4;
          line-height: 1.6;
          font-size: 12px;
          margin: 0 auto 18px;
          max-width: 600px;
        }

        /* ANIMATION */

        @keyframes successFadeUp {
          from {
            opacity: 0;
            transform: translateY(15px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* TABLET */

        @media(max-width: 1000px) {
          .stories-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .service-highlights {
            grid-template-columns: repeat(2, 1fr);
          }

          .highlight-item:nth-child(2) {
            border-right: none;
          }

          .benefits-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .showroom-section {
            gap: 24px;
            padding: 40px 5%;
          }
        }

        /* MOBILE */

        @media(max-width: 600px) {
          .success-hero {
            min-height: 350px;
            padding: 38px 6%;
            background-position: 60% center;
          }

          .success-hero-overlay {
            background: rgba(10,16,30,.84);
          }

          .success-hero h1 {
            font-size: 31px;
            margin: 13px 0 10px;
          }

          .success-hero p {
            font-size: 12px;
          }

          .hero-buttons {
            gap: 8px;
          }

          .hero-trust {
            gap: 20px;
            margin-top: 20px;
          }

          .hero-trust strong {
            font-size: 12px;
          }

          .hero-trust span {
            font-size: 9px;
          }

          .success-intro {
            padding: 55px 20px 35px;
          }

          .service-highlights {
            padding: 27px 5%;
            gap: 10px;
          }

          .highlight-item {
            padding: 10px 5px;
            gap: 9px;
          }

          .highlight-icon {
            width: 38px;
            height: 38px;
            font-size: 19px;
          }

          .highlight-item h3 {
            font-size: 12px;
          }

          .highlight-item p {
            font-size: 10px;
          }

          .stories-section {
            padding: 32px 4%;
          }

          .stories-heading {
            flex-direction: column;
            align-items: flex-start;
            margin-bottom: 18px;
          }

          .stories-eyebrow {
            gap: 6px;
            padding: 8px 10px;
            font-size: 8px;
            letter-spacing: .7px;
          }

          .stories-heading h2 {
            font-size: 25px;
          }

          .stories-heading p {
            font-size: 11px;
          }

          .stories-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .story-image {
            height: 115px;
          }

          .story-service {
            font-size: 8px;
            left: 6px;
            bottom: 6px;
            padding: 4px 5px;
          }

          .story-content {
            padding: 9px;
          }

          .story-vehicle {
            font-size: 13px;
            margin: 7px 0 5px;
          }

          .story-result {
            gap: 6px;
            padding: 6px;
            margin: 8px 0;
          }

          .story-result strong {
            font-size: 9px;
          }

          .story-review-box {
            margin-top: 9px;
            padding: 7px;
            gap: 5px;
          }

          .review-quote {
            font-size: 21px;
          }

          .story-review {
            font-size: 10px;
            line-height: 1.45;
          }

          .story-customer {
            gap: 6px;
            padding-top: 8px;
          }

          .customer-avatar {
            width: 26px;
            height: 26px;
            font-size: 11px;
          }

          .story-customer h4 {
            font-size: 10px;
          }

          .stories-disclaimer {
            font-size: 8px;
          }

          .success-benefits {
            padding: 32px 4%;
          }

          .benefits-heading h2 {
            font-size: 24px;
          }

          .benefits-heading p {
            font-size: 11px;
            line-height: 1.5;
          }

          .benefits-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .benefit-card {
            width: 145px;
            min-height: 145px;
            padding: 12px;
          }

          .benefit-icon {
            width: 34px;
            height: 34px;
            font-size: 18px;
            margin-bottom: 6px;
          }

          .benefit-card h3 {
            font-size: 10px;
          }

          .benefit-card p {
            font-size: 8px;
          }

          .showroom-section {
            grid-template-columns: 1fr;
            padding: 32px 5%;
            gap: 18px;
          }

          .showroom-image {
            height: 210px;
          }

          .showroom-content h2 {
            font-size: 25px;
          }

          .showroom-content > p {
            font-size: 11px;
          }

          .showroom-points {
            gap: 9px;
            margin: 14px 0;
          }

          .showroom-points div {
            font-size: 10px;
          }

          .success-cta {
            padding: 38px 16px;
          }

          .success-cta h2 {
            font-size: 24px;
          }

          .success-cta p {
            font-size: 11px;
          }
        }

        @media(max-width: 360px) {
          .benefit-card {
            width: 130px;
            min-height: 130px;
          }

          .hero-trust {
            gap: 13px;
          }

          .stories-grid {
            gap: 8px;
          }

          .stories-eyebrow {
            font-size: 7px;
            gap: 5px;
          }
        }
      `}</style>
    </div>
  );
}

export default SuccessStoriesPage;
