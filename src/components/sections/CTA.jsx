/*
  CTA.jsx
  -------
  Fungsi:
  - Section penutup sebelum Footer, ajakan langsung untuk berkunjung/memesan.
  - Background gelap kontras agar menonjol sebagai penutup yang kuat.
*/

import Button from "../ui/Button";
import "./CTA.css";

function CTA() {
  return (
    <section id="cta" className="cta">
      <div className="container cta__content">
        <h2 className="cta__title">Saatnya Nikmati Senja Bersama Kami</h2>
        <p className="cta__subtitle">
          Kunjungi Kopi Senja hari ini dan rasakan pengalaman ngopi yang berbeda.
        </p>
        <div className="cta__actions">
          <Button variant="primary" href="https://wa.me/6280000000000">
            Pesan Sekarang
          </Button>
          <Button variant="outline" href="#footer">
            Lihat Lokasi
          </Button>
        </div>
      </div>
    </section>
  );
}

export default CTA;
