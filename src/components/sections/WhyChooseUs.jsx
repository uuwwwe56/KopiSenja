/*
  WhyChooseUs.jsx
  ---------------
  Fungsi:
  - Menampilkan 4 poin keunggulan Kopi Senja dalam grid ikon.
  - Datanya kecil & statis, jadi cukup didefinisikan langsung di komponen
    (tidak perlu dipisah ke file data/ seperti Menu/Testimonial/Gallery).
*/

import SectionTitle from "../ui/SectionTitle";
import "./WhyChooseUs.css";

const reasons = [
  {
    icon: "☕",
    title: "Biji Kopi Pilihan",
    desc: "Fresh roasted setiap minggu dari petani lokal terbaik.",
  },
  {
    icon: "🏠",
    title: "Suasana Nyaman",
    desc: "Tempat yang tenang untuk nongkrong maupun kerja.",
  },
  {
    icon: "📶",
    title: "Wifi & Colokan",
    desc: "Tersedia di setiap sudut ruangan, gratis untuk pelanggan.",
  },
  {
    icon: "💰",
    title: "Harga Bersahabat",
    desc: "Ramah di kantong mahasiswa maupun pekerja.",
  },
];

function WhyChooseUs() {
  return (
    <section id="why-us" className="why-us">
      <div className="container">
        <SectionTitle
          eyebrow="Keunggulan"
          title="Kenapa Harus Kopi Senja?"
          subtitle="Lebih dari sekadar kopi — kami menawarkan pengalaman."
        />

        <div className="why-us__grid">
          {reasons.map((reason) => (
            <div className="why-us__item" key={reason.title}>
              <span className="why-us__icon">{reason.icon}</span>
              <h3 className="why-us__title">{reason.title}</h3>
              <p className="why-us__desc">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
