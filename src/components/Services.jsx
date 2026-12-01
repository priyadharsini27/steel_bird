
const services = [
  {
    number: "01",
    icon: "▤",
    title: "SS & MS Fabrication",
    description:
      "Stainless steel and mild steel fabrication solutions for different project requirements."
  },
  {
    number: "02",
    icon: "⌂",
    title: "Roofing Works",
    description:
      "Roofing fabrication and structural solutions designed to suit project requirements."
  },
  {
    number: "03",
    icon: "◇",
    title: "Pergola Works",
    description:
      "Custom pergola fabrication to enhance outdoor spaces with functional structures."
  },
  {
    number: "04",
    icon: "▥",
    title: "SS & MS Gate Works",
    description:
      "Stainless steel and mild steel gate fabrication based on customer designs."
  },
  {
    number: "05",
    icon: "⚙",
    title: "Fire Pipeline Works",
    description:
      "Fire pipeline installation and related fabrication work for project requirements."
  },
  {
    number: "06",
    icon: "☀",
    title: "Solar Works",
    description:
      "Solar-related structural fabrication and support work."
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
            Steel fabrication and project solutions
            for residential, commercial and industrial requirements.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.number}>

              <div className="service-top">
                <span className="service-icon">
                  {service.icon}
                </span>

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
