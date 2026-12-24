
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
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="career-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="career-label">JOIN OUR TEAM</span>
                <h2>Job Application</h2>

                <p>
                  Applying for: <strong>{selectedJob.title}</strong>
                </p>
              </div>

              <button
                className="modal-close"
                onClick={() => setSelectedJob(null)}
                aria-label="Close application form"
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
                    value={application.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={application.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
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
                    value={application.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    required
                  />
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
                    <option value="Less than 1 year">
                      Less than 1 year
                    </option>
                    <option value="1–3 years">1–3 years</option>
                    <option value="3–5 years">3–5 years</option>
                    <option value="Above 5 years">
                      Above 5 years
                    </option>
                  </select>
                </div>
              </div>

              {/* DESIGNATION AND RESUME UPLOAD */}

              <div className="form-row">
                <div className="form-group">
                  <label>Designation *</label>

                  <select
                    name="designation"
                    value={application.designation}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Designation</option>

                    {jobs.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}

                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Upload Resume (Optional)</label>

                  <input
                    type="file"
                    name="resumeUpload"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleResumeUpload}
                  />

                  <small className="resume-help">
                    PDF, DOC or DOCX · Maximum 2 MB
                  </small>

                  {application.resumeFileName && (
                    <span className="resume-file-name">
                      ✓ {application.resumeFileName}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>Additional Information</label>

                <textarea
                  name="message"
                  value={application.message}
                  onChange={handleChange}
                  placeholder="Tell us about yourself..."
                  rows="3"
                />
              </div>

              <button type="submit" className="submit-application">
                Submit Application <span>→</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CTA */}

      <section className="career-cta">
        <div className="career-cta-glow"></div>

        <div className="career-cta-content">
          <span className="career-label">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h2>
            Ready to Start
            <span> Your Journey?</span>
          </h2>

          <p>
            Bring your passion, talent and ideas to a team
            that believes in growing together.
          </p>

          <a href="#openings" className="career-btn">
            View Job Openings <span>→</span>
          </a>
        </div>
      </section>

      {/* INLINE CSS */}

      <style>{`

        .careers-page {
          font-family: Arial, sans-serif;
          color: #151b2b;
          background: #fff;
          overflow: hidden;
        }

        .careers-page * {
          box-sizing: border-box;
        }

        .career-label {
          color: #ea652c;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        /* HERO */

        .careers-hero {
          min-height: 440px;
          position: relative;
          display: flex;
          align-items: center;
          padding: 55px 8%;
          background:
            url("https://thumbs.dreamstime.com/b/automobile-repair-service-center-out-focus-backdrop-car-blurred-no-background-auto-lift-mechanics-working-garage-419527867.jpg")
            center/cover no-repeat;
        }

        .career-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(12,18,32,.97) 0%,
            rgba(12,18,32,.88) 50%,
            rgba(12,18,32,.35) 100%
          );
        }

        .career-hero-content {
          position: relative;
          z-index: 2;
          max-width: 690px;
          color: white;
          animation: careerFadeUp .8s ease both;
        }

        .career-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #ff986c;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .career-eyebrow span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #ea652c;
          box-shadow: 0 0 12px #ea652c;
        }

        .careers-hero h1 {
          font-size: clamp(20px, 4vw, 37px);
          line-height: 1.13;
          margin: 19px 0 14px;
          font-weight: 800;
        }

        .careers-hero h1 span {
          color: #ea652c;
        }

        .careers-hero p {
          max-width: 570px;
          color: #d5d9e2;
          font-size: 14px;
          line-height: 1.8;
          margin-bottom: 23px;
        }

        .career-hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .career-btn,
        .career-secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 12px 20px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: bold;
          text-decoration: none;
          transition: .3s;
        }

        .career-btn {
          color: white;
          background: #ea652c;
          border: 1px solid #ea652c;
        }

        .career-btn:hover {
          background: white;
          color: #ea652c;
          transform: translateY(-3px);
        }

        .career-secondary-btn {
          color: white;
          border: 1px solid rgba(255,255,255,.45);
        }

        .career-secondary-btn:hover {
          color: #151b2b;
          background: white;
        }

        .career-hero-points {
          display: flex;
          gap: 30px;
          margin-top: 30px;
          padding-top: 17px;
          border-top: 1px solid rgba(255,255,255,.17);
          max-width: 480px;
        }

        .career-hero-points div {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .career-hero-points strong {
          color: #ff986c;
          font-size: 13px;
        }

        .career-hero-points span {
          color: #c7ccd6;
          font-size: 10px;
        }

        .career-hero-badge {
          position: absolute;
          z-index: 2;
          right: 7%;
          bottom: 35px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 17px;
          background: rgba(255,255,255,.12);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 10px;
          color: white;
        }

        .career-hero-badge > span {
          font-size: 27px;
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
          color: #d3d8e1;
          font-size: 10px;
        }

        /* INTRO */

        .careers-intro {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 50px;
          padding: 55px 8%;
          max-width: 1250px;
          margin: auto;
        }

        .career-intro-image {
          height: 285px;
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 12px 30px rgba(0,0,0,.12);
        }

        .career-intro-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: .5s;
        }

        .career-intro-image:hover img {
          transform: scale(1.05);
        }

        .intro-image-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 22px 18px 15px;
          color: white;
          background: linear-gradient(transparent, rgba(10,15,25,.9));
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .intro-image-caption span {
          color: #ff986c;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .intro-image-caption strong {
          font-size: 16px;
        }

        .career-intro-content h2 {
          font-size: clamp(27px, 3vw, 37px);
          margin: 12px 0;
          line-height: 1.2;
        }

        .career-intro-content h2 span {
          color: #ea652c;
        }

        .career-intro-content > p {
          color: #737987;
          font-size: 13px;
          line-height: 1.8;
        }

        .intro-features {
          display: flex;
          flex-direction: column;
          gap: 11px;
          margin: 19px 0;
        }

        .intro-features div {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          color: #3d4553;
        }

        .intro-features span {
          width: 21px;
          height: 21px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          background: #ea652c;
          border-radius: 50%;
          font-size: 11px;
          font-weight: bold;
        }

        .intro-link {
          color: #ea652c;
          text-decoration: none;
          font-size: 12px;
          font-weight: bold;
          display: inline-flex;
          gap: 10px;
          align-items: center;
        }

        .intro-link:hover {
          color: #151b2b;
        }

        /* WHY JOIN */

        .join-section {
          padding: 48px 7%;
          text-align: center;
          background: #f6f7f9;
          position: relative;
        }

        .join-heading {
          max-width: 650px;
          margin: 0 auto 28px;
        }

        .join-heading h2,
        .openings-heading h2 {
          font-size: clamp(25px, 3vw, 34px);
          margin: 10px 0;
          color: #151b2b;
        }

        .join-heading h2 span,
        .openings-heading h2 span {
          color: #ea652c;
        }

        .join-heading p,
        .openings-heading p {
          color: #737987;
          font-size: 12px;
          line-height: 1.7;
        }

        .join-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 17px;
          max-width: 1150px;
          margin: auto;
        }

        .join-card {
          text-align: left;
          padding: 22px 18px;
          background: white;
          border-radius: 10px;
          border: 1px solid #eceef2;
          box-shadow: 0 5px 18px rgba(20,28,45,.04);
          position: relative;
          overflow: hidden;
          transition: .3s;
        }

        .join-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: #ea652c;
          transition: .3s;
        }

        .join-card:hover {
          transform: translateY(-6px);
          border-color: rgba(234,101,44,.3);
          box-shadow: 0 12px 26px rgba(20,28,45,.09);
        }

        .join-card:hover::before {
          width: 100%;
        }

        .join-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .join-number {
          color: #d6d9df;
          font-size: 12px;
          font-weight: bold;
        }

        .join-icon {
          width: 48px;
          height: 48px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #fff0e9;
          border-radius: 12px;
          font-size: 23px;
          transition: .3s;
        }

        .join-card:hover .join-icon {
          background: #ea652c;
          transform: rotate(-6deg);
        }

        .join-card h3 {
          font-size: 15px;
          margin: 0 0 9px;
          color: #151b2b;
        }

        .join-card p {
          color: #737987;
          font-size: 11px;
          line-height: 1.7;
          margin: 0;
        }

        .join-card-line {
          width: 30px;
          height: 3px;
          border-radius: 5px;
          background: #ea652c;
          margin-top: 16px;
        }

        /* JOB OPENINGS - 3 CARDS PER ROW */

        .openings-section {
          padding: 52px 7%;
          background: white;
        }

        .openings-heading {
          text-align: center;
          max-width: 650px;
          margin: 0 auto 28px;
        }

        .jobs-container {
          max-width: 1150px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 15px;
        }

        .job-card {
          padding: 17px;
          background: white;
          border: 1px solid #e9ebef;
          border-radius: 10px;
          box-shadow: 0 5px 20px rgba(20,28,45,.045);
          transition: .3s;
          position: relative;
          overflow: hidden;
          min-width: 0;
        }

        .job-card::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          height: 3px;
          width: 0;
          background: #ea652c;
          transition: .3s;
        }

        .job-card:hover {
          transform: translateY(-5px);
          border-color: rgba(234,101,44,.4);
          box-shadow: 0 12px 28px rgba(20,28,45,.09);
        }

        .job-card:hover::after {
          width: 100%;
        }

        .job-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
          gap: 8px;
        }

        .job-icon {
          width: 39px;
          height: 39px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff0e9;
          border-radius: 10px;
          font-size: 20px;
        }

        .job-type {
          background: #eaf8ef;
          color: #269354;
          padding: 5px 9px;
          border-radius: 20px;
          font-size: 9px;
          font-weight: bold;
          white-space: nowrap;
        }

        .job-department {
          color: #ea652c;
          font-size: 9px;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .job-card h3 {
          color: #151b2b;
          font-size: 15px;
          line-height: 1.4;
          margin: 7px 0;
          min-height: 42px;
        }

        .job-description {
          color: #737987;
          font-size: 10px;
          line-height: 1.6;
          min-height: 64px;
          margin: 0 0 10px;
        }

        .job-details {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
          padding: 11px 0;
          border-top: 1px solid #eef0f3;
          border-bottom: 1px solid #eef0f3;
        }

        .job-details div {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #555e6c;
          font-size: 10px;
          overflow-wrap: anywhere;
        }

        .job-details div span:first-child {
          font-size: 12px;
        }

        .apply-btn {
          width: 100%;
          margin-top: 12px;
          padding: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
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

          .join-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .join-card {
            padding: 15px 12px;
          }

          .join-icon {
            width: 39px;
            height: 39px;
            font-size: 19px;
          }

          .join-card h3 {
            font-size: 12px;
          }

          .join-card p {
            font-size: 10px;
          }

          .jobs-container {
            grid-template-columns: 1fr;
            gap: 13px;
          }

          .job-card {
            padding: 17px;
          }

          .job-description {
            min-height: 0;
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

        @media(max-width: 360px) {
          .careers-hero h1 {
            font-size: 29px;
          }

          .career-hero-actions {
            flex-direction: column;
            align-items: flex-start;
          }

          .join-grid {
            grid-template-columns: 1fr;
          }

          .career-hero-points {
            gap: 12px;
          }
        }

      `}</style>
    </div>
  );
}

export default CareersPage;
