/*
  About.jsx
  ---------
  Fungsi:
  - Menceritakan latar belakang & filosofi Kopi Senja (split layout: gambar + teks).
  - Menampilkan statistik kecil (tahun berdiri, jumlah menu, pelanggan) sebagai trust signal.
*/

import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="container about__grid">
        <div className="about__image-wrap">
          <img
            src="https://images.squarespace-cdn.com/content/v1/5f9bdbe0209d9a7ee6ea8797/12c74020-647f-4285-95ed-087def4c1255/helio-coffee+2.jpeg?format=1500w"
            alt="Suasana kedai Kopi Senja"
            className="about__image"
          />
        </div>

        <div className="about__content">
          <span className="eyebrow">Tentang Kami</span>
          <h2 className="section-title">Cerita di Balik Secangkir Senja</h2>
          <p className="about__text">
            Sejak 2020, kami percaya bahwa kopi terbaik lahir dari proses yang
            jujur dan penuh perhatian. Berawal dari kecintaan pada kopi lokal,
            Kopi Senja hadir sebagai tempat singgah bagi siapa saja yang ingin
            menikmati waktu senja dengan secangkir kopi berkualitas dan suasana
            yang menenangkan.
          </p>

          <div className="about__stats">
            <div>
              <p className="about__stat-number">2020</p>
              <p className="about__stat-label">Berdiri Sejak</p>
            </div>
            <div>
              <p className="about__stat-number">50+</p>
              <p className="about__stat-label">Menu Pilihan</p>
            </div>
            <div>
              <p className="about__stat-number">1000+</p>
              <p className="about__stat-label">Pelanggan Puas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
