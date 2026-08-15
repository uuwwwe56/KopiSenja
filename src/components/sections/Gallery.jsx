/*
  Gallery.jsx
  -----------
  Fungsi:
  - Menampilkan grid foto suasana kedai dari src/data/galleryData.js.
  - Klik salah satu foto akan membuka lightbox sederhana (modal fullscreen)
    lewat state lokal `selectedImage`.
*/

import { useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import galleryData from "../../data/galleryData";
import "./Gallery.css";

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <SectionTitle
          eyebrow="Galeri"
          title="Suasana di Kopi Senja"
          subtitle="Setiap sudut punya cerita, setiap cangkir punya momen."
        />

        <div className="gallery__grid">
          {galleryData.map((item) => (
            <button
              key={item.id}
              className="gallery__item"
              onClick={() => setSelectedImage(item)}
              aria-label={`Perbesar foto: ${item.alt}`}
            >
              <img src={item.image} alt={item.alt} />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox sederhana: muncul saat ada foto yang dipilih */}
      {selectedImage && (
        <div className="gallery__lightbox" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage.image} alt={selectedImage.alt} />
        </div>
      )}
    </section>
  );
}

export default Gallery;
