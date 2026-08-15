/*
  Button.jsx
  ----------
  Komponen tombol reusable. Dipakai di Hero, Menu, CTA, dll,
  supaya gaya tombol konsisten di seluruh website dan mudah diubah dari 1 tempat.

  Props:
  - children  : teks/isi tombol
  - variant   : "primary" | "outline"  -> menentukan gaya warna
  - onClick   : fungsi saat tombol diklik (opsional)
  - href      : jika diisi, tombol akan dirender sebagai link <a> (misal ke section lain)
*/

import "./Button.css";

function Button({ children, variant = "primary", onClick, href }) {
  const className = `btn btn--${variant}`;

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
