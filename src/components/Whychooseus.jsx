
const reasons = [
  {
    number: "01",
    title: "Quality Focus",
    description: "Attention to material selection, fabrication quality and finishing."
  },
  {
    number: "02",
    title: "Custom Solutions",
    description: "Fabrication planned around individual customer requirements."
  },
  {
    number: "03",
    title: "Precision Work",
    description: "Careful attention to measurements and fabrication details."
  },
  {
    number: "04",
    title: "Customer Support",
    description: "Clear communication throughout the project enquiry process."
  }
];

function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">WHY STEELBIRD</span>
          <h2>
            Why Choose <span>Us?</span>
          </h2>
          <p>
            A customer-focused approach to stainless steel
            fabrication in Tirupur.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason) => (
            <div className="why-card" key={reason.number}>
              <span className="why-number">{reason.number}</span>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="why-banner">
          <div>
            <span>HAVE A PROJECT IN MIND?</span>
            <h3>Let's Build Something Strong Together.</h3>
          </div>
          <a href="#contact">Discuss Your Project ↗</a>
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
