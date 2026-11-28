
const services = [
  {
    number: "01",
    icon: "▤",
    title: "SS Fabrication",
    description:
      "Stainless steel fabrication solutions designed around project requirements."
  },
  {
    number: "02",
    icon: "⚙",
    title: "Custom Metal Work",
    description:
      "Custom fabrication work based on customer designs and specifications."
  },
  {
    number: "03",
    icon: "⌁",
    title: "Welding Solutions",
    description:
      "Welding and metal joining work with attention to finishing and quality."
  },
  {
    number: "04",
    icon: "◇",
    title: "Fabrication Finishing",
    description:
      "Finishing-focused fabrication work for a clean and professional appearance."
  }
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">WHAT WE DO</span>

          <h2>
            Our <span>Services</span>
          </h2>

          <p>
            Stainless steel fabrication solutions
            with quality and precision.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.number}>

              <div className="service-top">
                <span className="service-icon">{service.icon}</span>
                <span className="service-number">
                  {service.number}
                </span>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <a href="#contact" className="service-link">
                Enquire Now <span>↗</span>
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;
