
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <a href="#home" className="footer-brand">
          <span className="brand-icon">S</span>
          <span>
            STEELBIRD
            <small>STAINLESS STEEL FABRICATION</small>
          </span>
        </a>

        <p>
          Stainless steel fabrication business based in
          Tirupur, Tamil Nadu.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Steelbird. All Rights Reserved.</p>
        <a href="#home">Back to Top ↑</a>
      </div>
    </footer>
  );
}

export default Footer;
