/*
  Menu.jsx
  --------
  Fungsi:
  - Menampilkan grid menu unggulan/best seller.
  - Mengambil data dari src/data/menuData.js lalu me-render MenuCard untuk tiap item.
  - Menambah/mengubah menu cukup edit menuData.js, komponen ini tidak perlu diubah.
*/

import SectionTitle from "../ui/SectionTitle";
import MenuCard from "../ui/MenuCard";
import Button from "../ui/Button";
import menuData from "../../data/menuData";
import "./Menu.css";
import { Link } from "react-router-dom";

function Menu() {
  return (
    <section id="menu" className="menu">
      <div className="container">
        <SectionTitle
          eyebrow="Signature Menu"
          title="Menu Favorit Pelanggan"
          subtitle="Pilihan terbaik dari racikan barista kami, dibuat dari biji kopi pilihan."
        />

        <div className="menu__grid">
          {menuData.slice(0, 3).map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <div className="menu__more">
          {/* Menggunakan Link sebagai Wrapper atau pasang prop as={Link} jika UI Button kamu mendukungnya */}
          <Link to="/menu-lengkap" style={{ textDecoration: "none" }}>
            <Button variant="outline">Lihat Menu Lengkap</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Menu;
