
function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-image">
          <div className="about-image-box">
            <span className="image-label">STEELBIRD</span>
            <div className="steel-decoration">SS</div>
            <p>STRENGTH • QUALITY • PRECISION</p>
          </div>
          <div className="about-image-caption">
            Stainless Steel Fabrication
          </div>
        </div>

        <div className="about-content">
          <span className="section-label">ABOUT OUR COMPANY</span>

          <h2>
            Crafting Steel.
            <br />
            <span>Building Trust.</span>
          </h2>

          <p>
            Welcome to Steelbird, a stainless steel fabrication
            business based in Tirupur, Tamil Nadu.
          </p>

          <p>
            We focus on delivering fabrication solutions with
            attention to quality, finishing and precision.
            Our goal is to understand customer requirements
            and provide suitable fabrication work.
          </p>

          <div className="about-points">
            <div>
              <span>01</span>
              <p>Quality Focused Workmanship</p>
            </div>

            <div>
              <span>02</span>
              <p>Attention to Every Detail</p>
            </div>

            <div>
              <span>03</span>
              <p>Customer-Focused Solutions</p>
            </div>
          </div>

          <a href="#contact" className="about-btn">
            Discuss Your Project ↗
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;
