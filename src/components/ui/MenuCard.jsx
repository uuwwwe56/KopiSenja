/*
  MenuCard.jsx
  ------------
  Menampilkan 1 kartu menu kopi (foto, nama, deskripsi, harga).
  Dipakai berulang oleh komponen Menu.jsx lewat .map(), sesuai data
  yang diambil dari src/data/menuData.js. Dengan begini, menambah menu baru
  cukup menambah 1 baris data, tanpa menyentuh komponen ini.

  Props: item -> { image, name, description, price, isBestSeller }
*/

import "./MenuCard.css";

function MenuCard({ item }) {
  const { image, name, description, price, isBestSeller } = item;

  return (
    <div className="menu-card">
      <div className="menu-card__image-wrap">
        <img src={image} alt={name} className="menu-card__image" />
        {isBestSeller && <span className="menu-card__badge">Best Seller</span>}
      </div>
      <div className="menu-card__body">
        <h3 className="menu-card__name">{name}</h3>
        <p className="menu-card__desc">{description}</p>
        <span className="menu-card__price">{price}</span>
      </div>
    </div>
  );
}

export default MenuCard;
