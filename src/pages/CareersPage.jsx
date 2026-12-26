
import React, { useState } from "react";

function CareersPage() {
  const [selectedJob, setSelectedJob] = useState(null);

  const [application, setApplication] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    experience: "",
    resume: "",
    resumeFileName: "",
    message: "",
  });

  // JOB OPENINGS
  const jobs = [
    {
      id: 1,
      title: "Automobile Service Technician",
      department: "Technical",
      location: "Hyderabad",
      type: "Full Time",
      experience: "1–3 Years",
      salary: "₹15,000 – ₹25,000",
      description:
        "Perform vehicle inspections, maintenance and repairs while ensuring quality service.",
      icon: "🔧",
    },
    {
      id: 2,
      title: "Customer Support Executive",
      department: "Customer Support",
      location: "Hyderabad",
      type: "Full Time",
      experience: "Fresher / Experienced",
      salary: "₹12,000 – ₹20,000",
      description:
        "Assist customers with bookings, service enquiries and appointment updates.",
      icon: "🎧",
    },
    {
      id: 3,
      title: "Service Manager",
      department: "Management",
      location: "Hyderabad",
      type: "Full Time",
      experience: "3–5 Years",
      salary: "₹25,000 – ₹40,000",
      description:
        "Manage daily garage operations, technician performance and customer satisfaction.",
      icon: "📊",
    },
    {
      id: 4,
      title: "Digital Marketing Executive",
      department: "Marketing",
      location: "Hyderabad",
      type: "Full Time",
      experience: "1–2 Years",
      salary: "₹15,000 – ₹25,000",
      description:
        "Manage digital campaigns, social media activities and online brand promotion.",
      icon: "📱",
    },
    {
      id: 5,
      title: "AC & Electrical Technician",
      department: "Technical",
      location: "Hyderabad",
      type: "Full Time",
      experience: "1–2 Years",
      salary: "₹18,000 – ₹30,000",
      description:
        "Diagnose, repair and maintain vehicle AC systems, electrical components, wiring and batteries.",
      icon: "🔌",
    },
    {
      id: 6,
      title: "Denting & Painting",
      department: "Denting & Painting",
      location: "Hyderabad",
      type: "Full Time",
      experience: "1–3 Years",
      salary: "₹18,000 – ₹30,000",
      description:
        "Perform vehicle dent removal, body repairs, surface preparation and professional painting.",
      icon: "🎨",
    },
  ];

  // BENEFITS
  const benefits = [
    {
      icon: "🚀",
      title: "Career Growth",
      description:
        "Develop your skills and grow professionally with exciting opportunities.",
    },
    {
      icon: "🤝",
      title: "Team Environment",
      description:
        "Work with a supportive team that values collaboration and ideas.",
    },
    {
      icon: "📚",
      title: "Learning Opportunities",
      description:
        "Improve your knowledge through continuous learning and experience.",
    },
    {
      icon: "⭐",
      title: "Recognition",
      description:
        "Your hard work, dedication and contributions make a difference.",
    },
  ];

  // HANDLE FORM INPUTS
  const handleChange = (e) => {
    setApplication({
      ...application,
      [e.target.name]: e.target.value,
    });
  };

  // RESUME UPLOAD
  const handleResumeUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload your resume in PDF, DOC, or DOCX format.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Resume file size should not exceed 2 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setApplication((previous) => ({
        ...previous,
        resume: reader.result,
        resumeFileName: file.name,
      }));
    };

    reader.onerror = () => {
      alert("Unable to read this file. Please try again.");
      e.target.value = "";
    };

    reader.readAsDataURL(file);
  };

  // SUBMIT APPLICATION
  const handleSubmit = (e) => {
    e.preventDefault();

    const newApplication = {
      id: Date.now(),
      ...application,
      jobTitle: selectedJob.title,
      appliedDate: new Date().toLocaleDateString(),
      status: "Submitted",
    };

    const existingApplications =
      JSON.parse(
        localStorage.getItem("carCraftCareerApplications")
      ) || [];

    existingApplications.push(newApplication);

    localStorage.setItem(
      "carCraftCareerApplications",
      JSON.stringify(existingApplications)
    );

    alert("Your application has been submitted successfully!");

    setApplication({
      name: "",
      email: "",
      phone: "",
      designation: "",
      experience: "",
      resume: "",
      resumeFileName: "",
      message: "",
    });

    setSelectedJob(null);
  };

  return (
    <div className="careers-page">
      {/* HERO SECTION */}
      <section className="careers-hero">
        <div className="career-hero-overlay"></div>

        <div className="career-hero-content">
          <div className="career-eyebrow">
            <span></span>
            BUILD YOUR FUTURE WITH US
          </div>

          <h1>
            Drive Your Career
            <br />
            <span>Forward With Car Craft</span>
          </h1>

          <p>
            Be part of a team that turns passion for automobiles
            into exceptional customer experiences. Learn, grow and
            build your future with us.
          </p>

          <div className="career-hero-actions">
            <a href="#openings" className="career-btn">
              Explore Opportunities <span>→</span>
            </a>

            <a href="#why-join" className="career-secondary-btn">
              Why Car Craft?
            </a>
          </div>

          <div className="career-hero-points">
            <div>
              <strong>Growth</strong>
              <span>Build your career</span>
            </div>

            <div>
              <strong>Learning</strong>
              <span>Develop new skills</span>
            </div>

            <div>
              <strong>Teamwork</strong>
              <span>Grow together</span>
            </div>
          </div>
        </div>

        <div className="career-hero-badge">
          <span>🚘</span>
          <div>
            <strong>Drive Your Future</strong>
            <small>Grow With Car Craft</small>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="careers-intro">
        <div className="career-intro-image">
          <img
            src="https://www.shutterstock.com/image-photo/group-three-car-service-technician-260nw-2510234797.jpg"
            alt="Automobile service workshop"
          />

          <div className="intro-image-caption">
            <span>CAR CRAFT</span>
            <strong>Where Passion Meets Opportunity</strong>
          </div>
        </div>

        <div className="career-intro-content">
          <span className="career-label">CAREERS AT CAR CRAFT</span>

          <h2>
            Grow With
            <span> Our Team</span>
          </h2>

          <p>
            At Car Craft, we believe our people are our greatest strength.
            We provide opportunities to learn, develop skills and build
            a rewarding career in the automobile service industry.
          </p>

          <div className="intro-features">
            <div>
              <span>✓</span>
              Professional Work Environment
            </div>

            <div>
              <span>✓</span>
              Opportunities to Learn
            </div>

            <div>
              <span>✓</span>
              Supportive Team Culture
            </div>
          </div>

          <a href="#openings" className="intro-link">
            Discover Open Positions <span>→</span>
          </a>
        </div>
      </section>

      {/* WHY JOIN US */}
      <section className="join-section" id="why-join">
        <div className="join-heading">
          <span className="career-label">WHY WORK WITH US?</span>

          <h2>
            More Than a Job.
            <span> A Better Future.</span>
          </h2>

          <p>
            Discover a workplace where your skills, ideas and ambitions
            are valued.
          </p>
        </div>

        <div className="join-grid">
          {benefits.map((benefit, index) => (
            <div className="join-card" key={index}>
              <div className="join-card-top">
                <span className="join-number">0{index + 1}</span>
                <div className="join-icon">{benefit.icon}</div>
              </div>

              <h3>{benefit.title}</h3>

              <p>{benefit.description}</p>

              <div className="join-card-line"></div>
            </div>
          ))}
        </div>
      </section>

      {/* JOB OPENINGS */}
      <section className="openings-section" id="openings">
        <div className="openings-heading">
          <span className="career-label">FIND YOUR OPPORTUNITY</span>

          <h2>
            Current Job <span>Openings</span>
          </h2>

          <p>
            Explore our available positions and find the right
            opportunity to move your career forward.
          </p>
        </div>

        <div className="jobs-container">
          {jobs.map((job) => (
            <div className="job-card" key={job.id}>
              <div className="job-card-header">
                <div className="job-icon">{job.icon}</div>

                <span className="job-type">{job.type}</span>
              </div>

              <span className="job-department">
                {job.department}
              </span>

              <h3>{job.title}</h3>

              <p className="job-description">
                {job.description}
              </p>

              <div className="job-details">
                <div>
                  <span>📍</span>
                  <span>{job.location}</span>
                </div>

                <div>
                  <span>💼</span>
                  <span>{job.experience}</span>
                </div>

                <div>
                  <span>💰</span>
                  <span>{job.salary}</span>
                </div>
              </div>

              <button
                className="apply-btn"
                onClick={() => {
                  setApplication((previous) => ({
                    ...previous,
                    designation: job.title,
                  }));

                  setSelectedJob(job);
                }}
              >
                Apply Now <span>→</span>
              </button>
            </div>
          ))}
        </div>

        <div className="no-job-note">
          <span>💡</span>
          <p>
            Don't see a suitable role? Keep checking this page
            for future opportunities.
          </p>
        </div>
      </section>

      {/* APPLICATION MODAL */}
      {selectedJob && (
        <div
          className="career-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedJob(null);
            }
          }}
        >
          <div className="career-modal">
            <div className="modal-header">
              <div>
                <span className="career-label">JOIN OUR TEAM</span>
                <h2>Apply for this Position</h2>
                <p>
                  Applying for: <strong>{selectedJob.title}</strong>
                </p>
              </div>

              <button
                className="modal-close"
                onClick={() => setSelectedJob(null)}
                type="button"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={application.name}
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
                    value={application.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={application.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Applying For *</label>
                  <input
                    type="text"
                    name="designation"
                    value={application.designation}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Experience *</label>
                <select
                  name="experience"
                  value={application.experience}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Experience</option>
                  <option value="Fresher">Fresher</option>
                  <option value="Less than 1 Year">Less than 1 Year</option>
                  <option value="1–2 Years">1–2 Years</option>
                  <option value="3–5 Years">3–5 Years</option>
                  <option value="5+ Years">5+ Years</option>
                </select>
              </div>

              <div className="form-group">
                <label>Upload Resume *</label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeUpload}
                  required={!application.resume}
                />

                <span className="resume-help">
                  PDF, DOC or DOCX format. Maximum size: 2 MB.
                </span>

                {application.resumeFileName && (
                  <span className="resume-file-name">
                    Selected: {application.resumeFileName}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label>Additional Message</label>
                <textarea
                  name="message"
                  rows="3"
                  placeholder="Tell us something about yourself..."
                  value={application.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
                type="submit"
                className="submit-application"
              >
                Submit Application →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CAREER CTA */}
      <section className="career-cta">
        <div className="career-cta-glow"></div>

        <div className="career-cta-content">
          <span className="career-label">YOUR FUTURE STARTS HERE</span>

          <h2>
            Ready to Drive Your Career
            <span> Forward?</span>
          </h2>

          <p>
            Take the next step and become part of the Car Craft team.
            Explore our current openings and apply today.
          </p>

          <a href="#openings" className="career-btn">
            Explore Jobs <span>→</span>
          </a>
        </div>
      </section>

      <style>{`
        .careers-page {
          width: 100%;
          overflow: hidden;
          color: #151b2b;
          background: #ffffff;
          font-family: inherit;
        }

        .careers-page * {
          box-sizing: border-box;
        }

        /* HERO SECTION */

        .careers-hero {
          position: relative;
          min-height: 490px;
          display: flex;
          align-items: center;
          padding: 65px 8%;
          overflow: hidden;
          background:
            linear-gradient(90deg, rgba(10,17,31,.95), rgba(10,17,31,.5)),
            url("https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1800&q=85");
          background-size: cover;
          background-position: center;
        }

        .career-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(10,17,31,.5), transparent);
        }

        .career-hero-content {
          position: relative;
          z-index: 2;
          max-width: 650px;
          color: white;
          animation: careerFadeUp .7s ease;
        }

        .career-eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #ff986c;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 20px;
        }

        .career-eyebrow span {
          width: 28px;
          height: 2px;
          background: #ea652c;
        }

        .careers-hero h1 {
          font-size: clamp(37px, 5vw, 58px);
          line-height: 1.13;
          font-weight: 900;
          margin: 0 0 19px;
        }

        .careers-hero h1 span {
          color: #ff986c;
        }

        .careers-hero p {
          max-width: 520px;
          color: #d7dce5;
          font-size: 14px;
          line-height: 1.8;
          margin: 0 0 27px;
        }

        .career-hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 13px;
        }

        .career-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 13px 21px;
          border-radius: 5px;
          background: #ea652c;
          color: white;
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
          transition: .3s;
        }

        .career-btn:hover {
          background: white;
          color: #ea652c;
          transform: translateY(-3px);
        }

        .career-secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 20px;
          border: 1px solid rgba(255,255,255,.6);
          border-radius: 5px;
          color: white;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          transition: .3s;
        }

        .career-secondary-btn:hover {
          background: white;
          color: #151b2b;
        }

        .career-hero-points {
          display: flex;
          gap: 35px;
          margin-top: 38px;
        }

        .career-hero-points div {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .career-hero-points strong {
          font-size: 13px;
          color: white;
        }

        .career-hero-points span {
          font-size: 10px;
          color: #bfc7d4;
        }

        .career-hero-badge {
          position: absolute;
          right: 8%;
          bottom: 45px;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 15px 20px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 8px;
          background: rgba(20,29,45,.78);
          backdrop-filter: blur(10px);
          color: white;
        }

        .career-hero-badge > span {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border-radius: 7px;
          background: rgba(234,101,44,.2);
          font-size: 22px;
        }

        .career-hero-badge div {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .career-hero-badge strong {
          font-size: 12px;
        }

        .career-hero-badge small {
          color: #c4cad4;
          font-size: 10px;
        }

        /* COMMON LABEL */

        .career-label {
          display: inline-block;
          color: #ea652c;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.8px;
        }

        /* INTRODUCTION */

        .careers-intro {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
          padding: 75px 8%;
          background: #fff;
        }

        .career-intro-image {
          position: relative;
          height: 340px;
          overflow: hidden;
          border-radius: 10px;
          background: #e9edf2;
        }

        .career-intro-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .intro-image-caption {
          position: absolute;
          left: 18px;
          right: 18px;
          bottom: 18px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 15px;
          border-radius: 6px;
          color: white;
          background: rgba(15,23,39,.85);
        }

        .intro-image-caption span {
          color: #ff986c;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .intro-image-caption strong {
          font-size: 14px;
        }

        .career-intro-content h2 {
          margin: 12px 0 15px;
          color: #151b2b;
          font-size: clamp(28px, 3vw, 38px);
          line-height: 1.2;
        }

        .career-intro-content h2 span {
          display: block;
          color: #ea652c;
        }

        .career-intro-content > p {
          color: #737d8b;
          font-size: 13px;
          line-height: 1.9;
          margin: 0 0 20px;
        }

        .intro-features {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 22px;
        }

        .intro-features div {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #303b4c;
          font-size: 12px;
          font-weight: 700;
        }

        .intro-features div span {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 21px;
          height: 21px;
          border-radius: 50%;
          background: #fff0e9;
          color: #ea652c;
          font-size: 12px;
          flex-shrink: 0;
        }

        .intro-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #ea652c;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
        }

        .intro-link span {
          transition: .3s;
        }

        .intro-link:hover span {
          transform: translateX(5px);
        }

        /* WHY JOIN US */

        .join-section {
          padding: 70px 8%;
          background: #f6f7f9;
        }

        .join-heading,
        .openings-heading {
          max-width: 650px;
          margin: 0 auto 35px;
          text-align: center;
        }

        .join-heading h2,
        .openings-heading h2 {
          color: #151b2b;
          font-size: clamp(28px, 3vw, 37px);
          margin: 12px 0;
        }

        .join-heading h2 span,
        .openings-heading h2 span {
          color: #ea652c;
        }

        .join-heading p,
        .openings-heading p {
          color: #7a8390;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        .join-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 17px;
        }

        .join-card {
          position: relative;
          min-width: 0;
          overflow: hidden;
          padding: 23px 20px;
          border: 1px solid #eceef2;
          border-radius: 9px;
          background: white;
          transition: .3s;
        }

        .join-card:hover {
          transform: translateY(-5px);
          border-color: #ea652c;
          box-shadow: 0 12px 30px rgba(20,30,50,.08);
        }

        .join-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .join-number {
          color: #cbd0d8;
          font-size: 12px;
          font-weight: 900;
        }

        .join-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 47px;
          height: 47px;
          border-radius: 8px;
          background: #fff0e9;
          font-size: 23px;
        }

        .join-card h3 {
          color: #151b2b;
          font-size: 15px;
          margin: 0 0 9px;
        }

        .join-card p {
          color: #7c8491;
          font-size: 11px;
          line-height: 1.7;
          margin: 0;
        }

        .join-card-line {
          width: 35px;
          height: 3px;
          margin-top: 20px;
          border-radius: 5px;
          background: #ea652c;
        }

        /* JOB OPENINGS */

        .openings-section {
          padding: 75px 8%;
          background: white;
        }

        .jobs-container {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .job-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: 23px;
          overflow: hidden;
          border: 1px solid #e9ebef;
          border-radius: 9px;
          background: white;
          transition: .3s;
        }

        .job-card::after {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          width: 4px;
          height: 0;
          background: #ea652c;
          transition: .3s;
        }

        .job-card:hover {
          transform: translateY(-5px);
          border-color: #f1a17f;
          box-shadow: 0 12px 30px rgba(20,30,50,.08);
        }

        .job-card:hover::after {
          height: 100%;
        }

        .job-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 17px;
        }

        .job-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 43px;
          height: 43px;
          border-radius: 8px;
          background: #fff0e9;
          font-size: 21px;
        }

        .job-type {
          padding: 6px 9px;
          border-radius: 20px;
          background: #edf8f1;
          color: #269354;
          font-size: 9px;
          font-weight: 800;
        }

        .job-department {
          align-self: flex-start;
          padding: 5px 8px;
          border-radius: 4px;
          background: #fff4ef;
          color: #ea652c;
          font-size: 9px;
          font-weight: 800;
        }

        .job-card h3 {
          color: #151b2b;
          font-size: 16px;
          line-height: 1.4;
          margin: 12px 0 9px;
        }

        .job-description {
          min-height: 55px;
          color: #7a8390;
          font-size: 11px;
          line-height: 1.7;
          margin: 0 0 16px;
        }

        .job-details {
          display: flex;
          flex-direction: column;
          gap: 9px;
          margin-bottom: 18px;
        }

        .job-details div {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #657080;
          font-size: 10px;
          overflow-wrap: anywhere;
        }

        .job-details div span:first-child {
          flex-shrink: 0;
        }

        .apply-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          margin-top: auto;
          padding: 11px;
          border: none;
          border-radius: 6px;
          background: #ea652c;
          color: white;
          font-size: 11px;
          font-weight: bold;
          cursor: pointer;
          transition: .3s;
        }

        .apply-btn:hover {
          background: #151b2b;
        }

        .no-job-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin: 22px auto 0;
          color: #777f8c;
          font-size: 11px;
          text-align: center;
        }

        .no-job-note p {
          margin: 0;
        }

        /* APPLICATION MODAL */

        .career-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 18px;
          background: rgba(8,13,25,.78);
          backdrop-filter: blur(5px);
          overflow-y: auto;
          animation: modalFade .25s ease;
        }

        .career-modal {
          position: relative;
          width: 100%;
          max-width: 620px;
          max-height: 92vh;
          overflow-y: auto;
          background: white;
          border-radius: 13px;
          padding: 25px;
          box-shadow: 0 20px 60px rgba(0,0,0,.25);
          animation: modalSlide .3s ease;
        }

        .modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          padding-bottom: 17px;
          margin-bottom: 17px;
          border-bottom: 1px solid #eceef2;
        }

        .modal-header h2 {
          color: #151b2b;
          font-size: 24px;
          margin: 8px 0 5px;
        }

        .modal-header p {
          font-size: 11px;
          color: #747c89;
          margin: 0;
        }

        .modal-header p strong {
          color: #ea652c;
        }

        .modal-close {
          width: 32px;
          height: 32px;
          border: none;
          background: #fff0e9;
          color: #ea652c;
          border-radius: 50%;
          font-size: 22px;
          cursor: pointer;
          transition: .3s;
        }

        .modal-close:hover {
          background: #ea652c;
          color: white;
          transform: rotate(90deg);
        }

        .career-modal form {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 7px;
          min-width: 0;
        }

        .career-modal label {
          color: #303847;
          font-size: 11px;
          font-weight: bold;
        }

        .career-modal input,
        .career-modal select,
        .career-modal textarea {
          width: 100%;
          padding: 11px 12px;
          border: 1px solid #e1e4e9;
          border-radius: 6px;
          font-family: inherit;
          font-size: 12px;
          color: #151b2b;
          background: #fafbfc;
          outline: none;
          transition: .2s;
        }

        .career-modal input:focus,
        .career-modal select:focus,
        .career-modal textarea:focus {
          border-color: #ea652c;
          background: white;
          box-shadow: 0 0 0 3px rgba(234,101,44,.09);
        }

        .career-modal textarea {
          resize: vertical;
        }

        /* RESUME UPLOAD */

        .career-modal input[type="file"] {
          padding: 8px;
          cursor: pointer;
          background: #fff;
        }

        .career-modal input[type="file"]::file-selector-button {
          border: none;
          border-radius: 5px;
          padding: 7px 10px;
          margin-right: 9px;
          background: #fff0e9;
          color: #ea652c;
          font-size: 11px;
          font-weight: bold;
          cursor: pointer;
        }

        .resume-help {
          color: #858c98;
          font-size: 10px;
        }

        .resume-file-name {
          color: #269354;
          font-size: 10px;
          font-weight: bold;
          overflow-wrap: anywhere;
        }

        .submit-application {
          width: 100%;
          border: none;
          border-radius: 6px;
          padding: 12px;
          background: #ea652c;
          color: white;
          font-size: 12px;
          font-weight: bold;
          cursor: pointer;
          transition: .3s;
        }

        .submit-application:hover {
          background: #151b2b;
        }

        /* CTA */

        .career-cta {
          position: relative;
          overflow: hidden;
          text-align: center;
          color: white;
          padding: 48px 20px;
          background: linear-gradient(120deg, #111827, #202c43);
        }

        .career-cta-glow {
          position: absolute;
          width: 300px;
          height: 300px;
          left: 50%;
          top: -180px;
          transform: translateX(-50%);
          background: rgba(234,101,44,.2);
          filter: blur(80px);
          border-radius: 50%;
        }

        .career-cta-content {
          position: relative;
          z-index: 1;
          max-width: 650px;
          margin: auto;
        }

        .career-cta h2 {
          font-size: clamp(25px, 3.5vw, 35px);
          margin: 12px 0;
        }

        .career-cta h2 span {
          color: #ff986c;
        }

        .career-cta p {
          color: #c9ced8;
          font-size: 12px;
          line-height: 1.7;
          margin: 0 auto 20px;
        }

        /* ANIMATIONS */

        @keyframes careerFadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes modalFade {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        @keyframes modalSlide {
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

        @media(max-width: 950px) {
          .careers-intro {
            gap: 28px;
            padding: 45px 5%;
          }

          .join-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .career-hero-badge {
            right: 4%;
          }

          .jobs-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* MOBILE */

        @media(max-width: 650px) {
          .careers-hero {
            min-height: 390px;
            padding: 45px 6%;
            background-position: 60% center;
          }

          .career-hero-overlay {
            background: rgba(12,18,32,.87);
          }

          .careers-hero h1 {
            font-size: 34px;
          }

          .careers-hero p {
            font-size: 12px;
          }

          .career-hero-badge {
            display: none;
          }

          .career-hero-points {
            gap: 17px;
            margin-top: 23px;
          }

          .career-hero-points strong {
            font-size: 11px;
          }

          .career-hero-points span {
            font-size: 9px;
          }

          .careers-intro {
            grid-template-columns: 1fr;
            gap: 22px;
            padding: 35px 5%;
          }

          .career-intro-image {
            height: 210px;
          }

          .career-intro-content h2 {
            font-size: 27px;
          }

          .join-section,
          .openings-section {
            padding: 36px 5%;
          }

          .join-heading {
            margin-bottom: 22px;
          }

          .join-heading h2,
          .openings-heading h2 {
            font-size: 26px;
          }

          /* BENEFITS: TWO CARDS PER ROW */

          .join-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .join-card {
            min-width: 0;
            padding: 15px 12px;
          }

          .join-icon {
            width: 39px;
            height: 39px;
            font-size: 19px;
          }

          .join-card h3 {
            font-size: 12px;
            overflow-wrap: anywhere;
          }

          .join-card p {
            font-size: 10px;
          }

          /* JOB OPENINGS: TWO CARDS PER ROW */

          .jobs-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .job-card {
            min-width: 0;
            padding: 12px;
          }

          .job-icon {
            width: 35px;
            height: 35px;
            font-size: 17px;
          }

          .job-type {
            padding: 5px 6px;
            font-size: 8px;
          }

          .job-department {
            font-size: 8px;
            overflow-wrap: anywhere;
          }

          .job-card h3 {
            font-size: 12px;
            line-height: 1.4;
            overflow-wrap: anywhere;
          }

          .job-description {
            min-height: 0;
            font-size: 10px;
            line-height: 1.55;
          }

          .job-details {
            gap: 7px;
          }

          .job-details div {
            font-size: 9px;
          }

          .apply-btn {
            padding: 9px 5px;
            font-size: 10px;
          }

          .career-modal {
            padding: 20px 15px;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 13px;
          }

          .career-cta {
            padding: 38px 17px;
          }

          .career-cta h2 {
            font-size: 26px;
          }
        }

        /* SMALL MOBILE */

        @media(max-width: 360px) {
          .careers-hero h1 {
            font-size: 29px;
          }

          .career-hero-actions {
            flex-direction: column;
            align-items: flex-start;
          }

          /* Keep benefits in two columns */
          .join-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }

          .join-card {
            padding: 12px 9px;
          }

          .join-card h3 {
            font-size: 11px;
          }

          .join-card p {
            font-size: 9px;
          }

          /* Keep job cards in two columns */
          .jobs-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }

          .job-card {
            padding: 10px;
          }

          .job-card h3 {
            font-size: 11px;
          }

          .job-description,
          .job-details div {
            font-size: 9px;
          }

          .career-hero-points {
            gap: 12px;
          }
        }

        /* MOBILE LANDSCAPE */

        @media(max-width: 950px) and (orientation: landscape) {
          .careers-hero {
            min-height: 320px;
            padding: 35px 6%;
          }

          .careers-hero h1 {
            font-size: 32px;
          }

          .careers-hero p {
            max-width: 500px;
            font-size: 11px;
          }

          .career-hero-points {
            margin-top: 18px;
          }

          .careers-intro {
            grid-template-columns: 1fr 1fr;
            gap: 22px;
            padding: 35px 5%;
          }

          .career-intro-image {
            height: 230px;
          }

          .join-section,
          .openings-section {
            padding: 35px 5%;
          }

          .join-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .jobs-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .join-card {
            padding: 14px;
          }

          .job-card {
            padding: 14px;
          }

          .career-modal {
            max-height: 85vh;
          }
        }

        /* SHORT LANDSCAPE SCREENS */

        @media(max-width: 950px) and (orientation: landscape) and (max-height: 500px) {
          .careers-hero {
            min-height: 280px;
            padding-top: 25px;
            padding-bottom: 25px;
          }

          .career-hero-points {
            margin-top: 12px;
          }

          .career-hero-badge {
            display: none;
          }

          .career-intro-image {
            height: 190px;
          }

          .join-section,
          .openings-section {
            padding-top: 28px;
            padding-bottom: 28px;
          }
        }
      `}</style>
    </div>
  );
}

export default CareersPage;
