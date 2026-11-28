
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Our Works", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="brand">
        <span className="brand-icon">S</span>
        <span>
          STEELBIRD
          <small>STAINLESS STEEL FABRICATION</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}

        <a
          href="#contact"
          className="nav-quote"
          onClick={() => setMenuOpen(false)}
        >
          Get a Quote
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
