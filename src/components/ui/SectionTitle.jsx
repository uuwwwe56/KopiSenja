/*
  SectionTitle.jsx
  ----------------
  Setiap section (About, Menu, Gallery, dst) punya pola yang sama:
  label kecil (eyebrow) -> judul besar -> subjudul.
  Daripada menulis 3 elemen ini berulang-ulang di tiap section,
  kita bungkus jadi 1 komponen reusable.

  Props:
  - eyebrow : label kecil di atas judul (opsional)
  - title   : judul section
  - subtitle: deskripsi singkat di bawah judul (opsional)
  - align   : "left" | "center" (default: "center")
*/

function SectionTitle({ eyebrow, title, subtitle, align = "center" }) {
  return (
    <div
      className="section-heading"
      style={{ textAlign: align, marginLeft: align === "center" ? "auto" : 0, marginRight: align === "center" ? "auto" : 0 }}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle" style={{ marginInline: align === "center" ? "auto" : 0 }}>{subtitle}</p>}
    </div>
  );
}

export default SectionTitle;
