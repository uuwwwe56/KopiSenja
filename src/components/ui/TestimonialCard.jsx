/*
  TestimonialCard.jsx
  --------------------
  Menampilkan 1 kartu testimoni pelanggan (avatar, nama, profesi, rating, kutipan).
  Dipakai oleh komponen Testimonial.jsx berdasarkan data di src/data/testimonialData.js.

  Props: data -> { avatar, name, role, rating, quote }
*/

import "./TestimonialCard.css";

function TestimonialCard({ data }) {
  const { avatar, name, role, rating, quote } = data;

  return (
    <div className="testimonial-card">
      <p className="testimonial-card__quote">&ldquo;{quote}&rdquo;</p>
      <div className="testimonial-card__rating" aria-label={`Rating ${rating} dari 5`}>
        {"★".repeat(rating)}
        {"☆".repeat(5 - rating)}
      </div>
      <div className="testimonial-card__person">
        <img src={avatar} alt={name} className="testimonial-card__avatar" />
        <div>
          <p className="testimonial-card__name">{name}</p>
          <p className="testimonial-card__role">{role}</p>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
