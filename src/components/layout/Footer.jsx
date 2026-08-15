/*
  Footer.jsx
  ----------
  Fungsi:
  - Menampilkan info penutup: logo+tagline, navigasi cepat, kontak, jam buka, dan copyright.
  - Statis (tidak menerima props) karena isinya tetap sama di seluruh halaman.
*/

import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__logo">Kopi Senja</p>
          <p className="footer__tagline">Secangkir kehangatan di setiap senja.</p>
          <div className="footer__social">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://wa.me/6280000000000" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>

        <div>
          <h4 className="footer__heading">Navigasi</h4>
          <ul className="footer__list">
            <li><a href="#home">Beranda</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#gallery">Galeri</a></li>
            <li><a href="#cta">Kontak</a></li>
          </ul>
        </div>

        <div>
          <h4 className="footer__heading">Kontak</h4>
          <ul className="footer__list">
            <li>Jl. Senja Indah No. 12, Jakarta</li>
            <li>+62 800-0000-0000</li>
            <li>halo@kopisenja.com</li>
          </ul>
        </div>

        <div>
          <h4 className="footer__heading">Jam Buka</h4>
          <ul className="footer__list">
            <li>Senin - Jumat: 08.00 - 22.00</li>
            <li>Sabtu - Minggu: 09.00 - 23.00</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {year} Kopi Senja. Designed &amp; Developed by [Nama Kamu]</p>
      </div>
    </footer>
  );
}

export default Footer;
