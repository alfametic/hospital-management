import "./Services.css";

function Services() {
  const services = [
    {
      title: "Patient Management",
      desc: "Easily manage patient details, medical history, and appointments in one place."
    },
    {
      title: "Doctor Management",
      desc: "Track doctor availability, schedules, and specialization efficiently."
    },
    {
      title: "Prescription Tracking",
      desc: "Maintain digital prescriptions and allow pharmacists to access them securely."
    },
    {
      title: "Billing & Records",
      desc: "Automate billing processes and securely store hospital records."
    }
  ];

  return (
    <div className="services">
      <h1>Our <span>Services</span></h1>
      <div className="service-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
