import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import Button from "../ui/Button";
import "./Navbar.css";

const navLinks = [
  { label: "Beranda", href: "/#home" },
  { label: "Tentang", href: "/#about" },
  { label: "Menu", href: "/#menu" },
  { label: "Galeri", href: "/#gallery" },
  { label: "Testimoni", href: "/#testimonial" },
  { label: "Kontak", href: "/#cta" },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Mendeteksi posisi scroll untuk mengubah tampilan navbar
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        {/* Logo mengarah balik ke Beranda paling atas */}
        <HashLink smooth to="/#home" className="navbar__logo">
          Kopi Senja
        </HashLink>

        {/* Menu desktop */}
        <nav className="navbar__links navbar__links--desktop">
          {navLinks.map((link) => (
            <HashLink smooth key={link.href} to={link.href}>
              {link.label}
            </HashLink>
          ))}
        </nav>

        <div className="navbar__cta">
          <HashLink smooth to="/#cta">
            <Button variant="primary">Pesan Sekarang</Button>
          </HashLink>
        </div>

        {/* Tombol hamburger untuk mobile */}
        <button
          className="navbar__hamburger"
          aria-label="Buka menu navigasi"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <nav className="navbar__links navbar__links--mobile">
          {navLinks.map((link) => (
            <HashLink
              smooth
              key={link.href}
              to={link.href}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </HashLink>
          ))}
          <HashLink smooth to="/#cta" onClick={() => setIsMenuOpen(false)}>
            <Button variant="primary">Pesan Sekarang</Button>
          </HashLink>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
