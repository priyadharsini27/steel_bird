

import logo from "../assets/images/logo.png";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <img
          src={logo}
          alt="Steelbird Logo"
          className="hero-logo"
        />

        <div className="hero-tag">
          <span></span>
          STAINLESS STEEL FABRICATION
        </div>

        <h1>
          Strength in Steel.
          <br />
          <span>Precision in Every Detail.</span>
        </h1>

        <p>
          Welcome to Steelbird. We focus on stainless steel
          fabrication solutions with attention to quality,
          finishing and craftsmanship.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore Our Works <span>↗</span>
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Us
          </a>
        </div>

        <div className="hero-location">
          <span>⌖</span> Tirupur, Tamil Nadu
        </div>
      </div>

      <div className="hero-bottom">
        <span>BUILT WITH PRECISION</span>
        <span>STEELBIRD · TIRUPUR</span>
      </div>
    </section>
  );
}

export default Hero;
