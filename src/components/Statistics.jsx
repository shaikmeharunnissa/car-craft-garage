
import React from "react";

function Statistics() {
  const stats = [
    {
      id: 1,
      number: "5,000+",
      title: "Completed Services",
      description: "Vehicles serviced with care",
      icon: "🔧",
    },
    {
      id: 2,
      number: "4,950+",
      title: "Happy Customers",
      description: "Customers who trust us",
      icon: "😊",
    },
    {
      id: 3,
      number: "20+",
      title: "Expert Technicians",
      description: "Skilled automotive specialists",
      icon: "👨‍🔧",
    },
    {
      id: 4,
      number: "4+",
      title: "Service Locations",
      description: "Convenient service access",
      icon: "📍",
    },
  ];

  return (
    <>
      <section className="statistics-section">

        <div className="statistics-overlay"></div>

        <div className="statistics-container">

          {/* HEADING */}
          <div className="statistics-heading">
            <span className="statistics-label">OUR ACHIEVEMENTS</span>

            <h2>
              Numbers That <span>Build Trust</span>
            </h2>

            <p>
              Our dedication to quality and customer satisfaction
              drives everything we do.
            </p>
          </div>

          {/* STATISTICS */}
          <div className="statistics-grid">
            {stats.map((stat) => (
              <div className="statistics-card" key={stat.id}>

                <div className="statistics-card-top">
                  <div className="statistics-icon">
                    {stat.icon}
                  </div>

                  <span className="statistics-number-label">
                    0{stat.id}
                  </span>
                </div>

                <h3>{stat.number}</h3>

                <h4>{stat.title}</h4>

                <p>{stat.description}</p>

                <div className="statistics-progress">
                  <span></span>
                </div>

              </div>
            ))}
          </div>

          {/* BOTTOM MESSAGE */}
          <div className="statistics-footer">
            <span>✦</span>
            Trusted service. Quality care. Better driving.
            <span>✦</span>
          </div>

        </div>
      </section>

      <style>{`

        /* MAIN BACKGROUND IMAGE */

        .statistics-section {
          width: 100%;
          padding: 55px 6%;
          position: relative;
          overflow: hidden;
          isolation: isolate;
          font-family: Arial, sans-serif;

          background-image: url("https://img.magnific.com/free-vector/magical-blue-bokeh-shimmer-lights-background_1017-25383.jpg?semt=ais_hybrid&w=740&q=80");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        /* DARK OVERLAY */

        .statistics-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(10, 16, 29, 0.94),
            rgba(21, 27, 43, 0.88),
            rgba(10, 16, 29, 0.94)
          );
          z-index: -1;
        }

        .statistics-container {
          max-width: 1200px;
          margin: auto;
          position: relative;
          z-index: 1;
        }

        /* HEADING */

        .statistics-heading {
          text-align: center;
          margin-bottom: 30px;
        }

        .statistics-label {
          display: inline-block;
          color: #ff9a70;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 8px;
        }

        .statistics-heading h2 {
          color: white;
          font-size: clamp(20px, 3vw, 24px);
          font-weight: 800;
          margin: 0 0 8px;
        }

        .statistics-heading h2 span {
          color: #ea652c;
        }

        .statistics-heading > p:last-child {
          color: #d0d3dc;
          font-size: 13px;
          line-height: 1.6;
          margin: 0;
        }

        /* GRID */

        .statistics-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        /* CARD */

        .statistics-card {
          position: relative;
          background: linear-gradient(
            145deg,
            rgba(34, 44, 65, 0.92),
            rgba(20, 29, 46, 0.94)
          );
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 14px;
          padding: 21px 17px 17px;
          overflow: hidden;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .statistics-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: linear-gradient(90deg, #ff9a70, #ea652c);
          transition: width 0.3s ease;
        }

        .statistics-card:hover {
          transform: translateY(-7px);
          border-color: rgba(234,101,44,0.8);
          box-shadow: 0 15px 35px rgba(0,0,0,0.35);
        }

        .statistics-card:hover::before {
          width: 100%;
        }

        .statistics-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 15px;
        }

        .statistics-icon {
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(234,101,44,0.16);
          border: 1px solid rgba(234,101,44,0.35);
          border-radius: 11px;
          font-size: 22px;
          transition: 0.3s;
        }

        .statistics-card:hover .statistics-icon {
          background: #ea652c;
          transform: rotate(-7deg) scale(1.05);
        }

        .statistics-number-label {
          color: rgba(255,255,255,0.4);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .statistics-card h3 {
          color: #ff7845;
          font-size: 32px;
          font-weight: 900;
          margin: 0 0 5px;
        }

        .statistics-card h4 {
          color: white;
          font-size: 14px;
          font-weight: 700;
          margin: 0 0 7px;
        }

        .statistics-card p {
          color: #c1c7d2;
          font-size: 11px;
          margin: 0;
          line-height: 1.5;
        }

        /* ACCENT LINE */

        .statistics-progress {
          width: 100%;
          height: 3px;
          background: rgba(255,255,255,0.12);
          border-radius: 10px;
          margin-top: 16px;
          overflow: hidden;
        }

        .statistics-progress span {
          display: block;
          width: 35%;
          height: 100%;
          background: #ea652c;
          border-radius: 10px;
          transition: width 0.4s ease;
        }

        .statistics-card:hover .statistics-progress span {
          width: 100%;
        }

        /* FOOTER */

        .statistics-footer {
          text-align: center;
          color: #e0e3e9;
          font-size: 12px;
          margin-top: 25px;
          letter-spacing: 0.5px;
        }

        .statistics-footer span {
          color: #ea652c;
          margin: 0 9px;
        }

        /* TABLET */

        @media(max-width: 900px) {
          .statistics-section {
            padding: 45px 5%;
          }

          .statistics-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 13px;
          }
        }

        /* MOBILE */

        @media(max-width: 500px) {
          .statistics-section {
            padding: 35px 5%;
            background-position: center;
          }

          .statistics-heading {
            margin-bottom: 20px;
          }

          .statistics-heading h2 {
            font-size: 25px;
          }

          .statistics-heading > p:last-child {
            font-size: 12px;
          }

          .statistics-grid {
            gap: 10px;
          }

          .statistics-card {
            padding: 15px 12px;
          }

          .statistics-card-top {
            margin-bottom: 10px;
          }

          .statistics-icon {
            width: 37px;
            height: 37px;
            font-size: 19px;
          }

          .statistics-card h3 {
            font-size: 25px;
          }

          .statistics-card h4 {
            font-size: 12px;
          }

          .statistics-card p {
            font-size: 10px;
          }

          .statistics-footer {
            font-size: 10px;
            margin-top: 17px;
          }
        }

      `}</style>
    </>
  );
}

export default Statistics;
