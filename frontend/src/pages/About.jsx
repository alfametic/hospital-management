import "./About.css";



function About() {
  return (
    <div className="about">
      <section className="about-section">
        <h1>About <span>HospitalCare</span></h1>
        <p>
          HospitalCare is a modern healthcare management system designed to simplify
          hospital operations and improve patient care.  
          Our goal is to connect doctors, patients, and hospital staff seamlessly — ensuring
          better management of appointments, prescriptions, and records.
        </p>
      </section>

      <section className="mission-vision">
        <div className="mission">
          <h2>Our Mission</h2>
          <p>
            To empower hospitals with technology-driven management tools that
            ensure efficiency, transparency, and accuracy in healthcare services.
          </p>
        </div>
        <div className="vision">
          <h2>Our Vision</h2>
          <p>
            To be a trusted digital partner for hospitals worldwide, promoting
            better healthcare experiences through innovation and care.
          </p>
        </div>
      </section>
    </div>
  );
}

export default About;
