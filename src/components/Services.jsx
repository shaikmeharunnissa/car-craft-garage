import React from "react";
import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      id: 1,
      title: "General Car Service",
      description:
        "Complete car maintenance to keep your vehicle running smoothly, safely, and efficiently.",
      image:
        "https://media.istockphoto.com/id/1589417945/photo/hand-of-mechanic-holding-car-service-and-checking.jpg?s=612x612&w=0&k=20&c=02eGeLsQDyppYAK7k7WwxGUyxgG2a5n43yetegKvIfI=",
    },
    {
      id: 2,
      title: "Engine Repair",
      description:
        "Professional engine inspection and repair to improve performance and reliability.",
      image:
        "https://static.vecteezy.com/system/resources/thumbnails/087/174/445/small/mechanic-repairing-engine-with-wrench-in-auto-repair-shop-free-photo.jpg",
    },
    {
      id: 3,
      title: "Car Washing",
      description:
        "Give your vehicle a fresh look with our professional exterior and interior cleaning.",
      image:
        "https://img.magnific.com/free-photo/professional-washer-blue-uniform-washing-luxury-car-with-water-gun-open-air-car-wash_496169-333.jpg?semt=ais_hybrid&w=740&q=80",
    },
    {
      id: 4,
      title: "AC Service",
      description:
        "AC inspection, gas refilling, and maintenance for a comfortable driving experience.",
      image:
        "https://t3.ftcdn.net/jpg/05/81/43/18/360_F_581431869_tfNgrdx11WdyUtayqpA9aZlzcy6Fh0Gb.jpg",
    },
    {
      id: 5,
      title: "Brake & Suspension",
      description:
        "Expert brake and suspension checks to provide better control, stability, and safety.",
      image:
        "https://media.istockphoto.com/id/1358891362/photo/elements-of-modern-car-front-suspension-control-arm-tie-rod-drive-unit-wheel-bearing-housing.jpg?s=612x612&w=0&k=20&c=OqIHon0YDtcScEx-MhAIGyh5XMHQ4IJezzgiWSZPDGM=",
    },
    {
      id: 6,
      title: "Car Diagnostics",
      description:
        "Advanced vehicle diagnostics to identify problems and help prevent unexpected breakdowns.",
      image:
        "https://t3.ftcdn.net/jpg/03/41/42/92/360_F_341429200_XZJ0Zsrzu8NCzpFzrOma73d3NyTSSH4p.jpg",
    },
  ];

  return (
    <section className="services-section">
      <style>{`
        .services-section {
          position: relative;
          padding: 65px 5%;
          overflow: hidden;
          background:
            radial-gradient(circle at 10% 20%, rgba(234,101,44,0.16), transparent 30%),
            radial-gradient(circle at 90% 80%, rgba(255,255,255,0.07), transparent 30%),
            linear-gradient(135deg, #101522, #1b2435 55%, #111827);
          color: white;
        }

        .services-section::before {
          content: "";
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          border: 1px solid rgba(234,101,44,0.12);
          top: -180px;
          right: -100px;
          pointer-events: none;
        }

        .services-section::after {
          content: "";
          position: absolute;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          border: 1px solid rgba(234,101,44,0.1);
          bottom: -140px;
          left: -100px;
          pointer-events: none;
        }

        .services-container {
          max-width: 1400px;
          margin: auto;
          position: relative;
          z-index: 1;
        }

        .services-heading {
          text-align: center;
          margin-bottom: 42px;
          animation: headingReveal 0.8s ease both;
        }

        .services-tag {
          display: inline-block;
          padding: 8px 18px;
          border: 1px solid rgba(234,101,44,0.45);
          border-radius: 30px;
          background: rgba(234,101,44,0.1);
          color: #ff9a6d;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 13px;
        }

        .services-heading h2 {
          font-size: clamp(18px, 3vw, 32px);
          font-weight: 850;
          margin: 0 0 12px;
          color: white;
        }

        .services-heading h2 span {
          color: #ea652c;
        }

        .services-heading p {
          color: #b8c0ce;
          font-size: 15px;
          max-width: 620px;
          line-height: 1.7;
          margin: auto;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          perspective: 1200px;
        }

        .service-card {
          position: relative;
          min-width: 0;
          overflow: hidden;
          border-radius: 17px;
          background: linear-gradient(145deg, #ffffff, #f4f5f8);
          color: #171b26;
          border: 1px solid rgba(255,255,255,0.12);
          box-shadow: 0 12px 30px rgba(0,0,0,0.2);
          opacity: 0;
          animation: cardEntrance 0.75s cubic-bezier(.2,.8,.2,1) forwards;
          transition:
            transform 0.4s ease,
            box-shadow 0.4s ease,
            border-color 0.4s ease;
          transform-style: preserve-3d;
        }

        .service-card:nth-child(1) { animation-delay: 0.08s; }
        .service-card:nth-child(2) { animation-delay: 0.18s; }
        .service-card:nth-child(3) { animation-delay: 0.28s; }
        .service-card:nth-child(4) { animation-delay: 0.38s; }
        .service-card:nth-child(5) { animation-delay: 0.48s; }
        .service-card:nth-child(6) { animation-delay: 0.58s; }

        .service-card::before {
          content: "";
          position: absolute;
          z-index: 3;
          top: 0;
          left: -120%;
          width: 70%;
          height: 100%;
          background: linear-gradient(
            110deg,
            transparent,
            rgba(255,255,255,0.35),
            transparent
          );
          transform: skewX(-20deg);
          transition: left 0.7s ease;
          pointer-events: none;
        }

        .service-card:hover::before {
          left: 150%;
        }

        .service-card:hover {
          transform: translateY(-12px) rotateX(3deg) rotateY(-2deg);
          box-shadow:
            0 25px 45px rgba(0,0,0,0.35),
            0 0 22px rgba(234,101,44,0.22);
          border-color: #ea652c;
        }

        .service-image {
          height: 155px;
          overflow: hidden;
          position: relative;
        }

        .service-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.65s ease;
        }

        .service-card:hover .service-image img {
          transform: scale(1.13);
        }

        .service-image::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(10,15,25,0.55),
            transparent 65%
          );
        }

        .service-number {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 2;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          background: #ea652c;
          color: white;
          font-size: 13px;
          font-weight: 800;
          box-shadow: 0 5px 15px rgba(234,101,44,0.4);
          transition: transform 0.4s ease;
        }

        .service-card:hover .service-number {
          transform: rotate(360deg) scale(1.1);
        }

        .service-content {
          padding: 19px 17px 20px;
        }

        .service-label {
          color: #ea652c;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.5px;
          margin-bottom: 8px;
        }

        .service-content h3 {
          font-size: 17px;
          font-weight: 800;
          color: #151b2b;
          margin: 0 0 9px;
          transition: color 0.3s ease;
        }

        .service-card:hover .service-content h3 {
          color: #ea652c;
        }

        .service-content p {
          font-size: 12.5px;
          line-height: 1.65;
          color: #687080;
          margin: 0 0 17px;
          min-height: 62px;
        }

        .service-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
          border-top: 1px solid #e5e7eb;
          text-decoration: none;
          color: #151b2b;
          font-size: 12px;
          font-weight: 800;
          transition: color 0.3s ease;
        }

        .service-link span:last-child {
          width: 29px;
          height: 29px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff0e9;
          color: #ea652c;
          font-size: 17px;
          transition: all 0.35s ease;
        }

        .service-card:hover .service-link {
          color: #ea652c;
        }

        .service-card:hover .service-link span:last-child {
          background: #ea652c;
          color: white;
          transform: translateX(4px);
        }

        .services-bottom {
          text-align: center;
          margin-top: 38px;
          animation: headingReveal 1s ease 0.5s both;
        }

        .services-bottom p {
          color: #c3cad5;
          font-size: 14px;
          margin-bottom: 15px;
        }

        .services-button {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 27px;
          border-radius: 8px;
          background: linear-gradient(135deg, #ea652c, #ff8b50);
          color: white;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 8px 22px rgba(234,101,44,0.28);
          transition: all 0.3s ease;
        }

        .services-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 13px 28px rgba(234,101,44,0.4);
        }

        @keyframes cardEntrance {
          0% {
            opacity: 0;
            transform: translateY(45px) scale(0.94);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes headingReveal {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* TABLET */

        @media (max-width: 1050px) {
          .services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
          }

          .service-image {
            height: 175px;
          }
        }

        /* MOBILE - TWO CARDS PER ROW */

        @media (max-width: 600px) {
          .services-section {
            padding: 40px 5%;
          }

          .services-heading {
            margin-bottom: 25px;
          }

          .services-tag {
            font-size: 10px;
            padding: 7px 14px;
          }

          .services-heading h2 {
            font-size: 23px;
          }

          .services-heading p {
            font-size: 11px;
            line-height: 1.6;
          }

          .services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .service-card {
            border-radius: 12px;
          }

          .service-image {
            height: 115px;
          }

          .service-content {
            padding: 12px 10px 13px;
          }

          .service-label {
            font-size: 8px;
            letter-spacing: 1px;
            margin-bottom: 6px;
          }

          .service-content h3 {
            font-size: 12px;
            line-height: 1.35;
            margin-bottom: 7px;
          }

          .service-content p {
            font-size: 10px;
            line-height: 1.5;
            min-height: 75px;
            margin-bottom: 10px;
          }

          .service-link {
            font-size: 10px;
            padding-top: 9px;
          }

          .service-link span:last-child {
            width: 23px;
            height: 23px;
            font-size: 14px;
          }

          .service-number {
            width: 25px;
            height: 25px;
            font-size: 10px;
            top: 8px;
            left: 8px;
          }

          .services-bottom {
            margin-top: 25px;
          }

          .services-bottom p {
            font-size: 12px;
          }

          .services-button {
            padding: 11px 19px;
            font-size: 11px;
          }
        }

        /* EXTRA SMALL MOBILE */

        @media (max-width: 360px) {
          .services-grid {
            gap: 9px;
          }

          .service-image {
            height: 100px;
          }

          .service-content {
            padding: 10px 8px;
          }

          .service-content h3 {
            font-size: 11px;
          }

          .service-content p {
            font-size: 9px;
            min-height: 80px;
          }
        }

        /* MOBILE LANDSCAPE */

        @media (max-width: 950px) and (orientation: landscape) {
          .services-section {
            padding: 35px 5%;
          }

          .services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
          }

          .service-image {
            height: 130px;
          }

          .service-content {
            padding: 12px;
          }

          .service-content h3 {
            font-size: 13px;
          }

          .service-content p {
            font-size: 10px;
            min-height: 65px;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .service-card,
          .services-heading,
          .services-bottom {
            animation: none;
            opacity: 1;
          }

          .service-card,
          .service-card::before,
          .service-image img,
          .service-number,
          .service-link span:last-child {
            transition: none;
          }
        }
      `}</style>

      <div className="services-container">
        <div className="services-heading">
          <span className="services-tag">WHAT WE OFFER</span>

          <h2>
            Our Premium <span>Services</span>
          </h2>

          <p>
            Complete automotive care with expert technicians,
            modern equipment, and reliable service for your vehicle.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-image">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />

                <span className="service-number">
                  {String(service.id).padStart(2, "0")}
                </span>
              </div>

              <div className="service-content">
                <div className="service-label">
                  CAR CRAFT SERVICE
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <Link to="/services" className="service-link">
                  <span>Explore Service</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="services-bottom">
          <p>Looking for more services for your vehicle?</p>

          <Link to="/services" className="services-button">
            View All Services <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Services;