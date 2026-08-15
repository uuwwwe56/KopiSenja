/*
  Testimonial.jsx
  ---------------
  Fungsi:
  - Menampilkan testimoni pelanggan dalam bentuk carousel sederhana (1 kartu per tampilan).
  - State `activeIndex` menyimpan testimoni mana yang sedang aktif.
  - Tombol prev/next dan dot indicator mengubah `activeIndex`.
*/

import { useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import TestimonialCard from "../ui/TestimonialCard";
import testimonialData from "../../data/testimonialData";
import "./Testimonial.css";

function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goPrev = () =>
    setActiveIndex((prev) => (prev === 0 ? testimonialData.length - 1 : prev - 1));

  const goNext = () =>
    setActiveIndex((prev) => (prev === testimonialData.length - 1 ? 0 : prev + 1));

  return (
    <section id="testimonial" className="testimonial">
      <div className="container">
        <SectionTitle
          eyebrow="Testimoni"
          title="Apa Kata Mereka"
          subtitle="Pengalaman nyata dari para penikmat kopi di Kopi Senja."
        />

        <div className="testimonial__carousel">
          <button className="testimonial__arrow" onClick={goPrev} aria-label="Testimoni sebelumnya">
            ‹
          </button>

          <TestimonialCard data={testimonialData[activeIndex]} />

          <button className="testimonial__arrow" onClick={goNext} aria-label="Testimoni berikutnya">
            ›
          </button>
        </div>

        <div className="testimonial__dots">
          {testimonialData.map((item, index) => (
            <button
              key={item.id}
              className={`testimonial__dot ${index === activeIndex ? "is-active" : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Lihat testimoni ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
