import React from "react";
import menuData from "../../data/menuData";
import { Link } from "react-router-dom";

const MenuDetail = () => {
  return (
    <section
      className="menu-detail-page"
      style={{ padding: "4rem 2rem", minHeight: "80vh" }}
    >
      <div
        className="container"
        style={{ maxWidth: "1200px", margin: "0 auto" }}
      >
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "#8D6E63",
            fontWeight: "bold",
          }}
        >
          &larr; Kembali ke Beranda
        </Link>

        <h1 style={{ marginTop: "1.5rem", marginBottom: "2rem" }}>
          Daftar Menu Lengkap
        </h1>

        <div
          className="menu-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {menuData.map((item) => (
            <div
              key={item.id}
              className="menu-card"
              style={{
                border: "1px solid #ddd",
                borderRadius: "12px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "270px",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
              <div style={{ padding: "1.25rem", flexGrow: 1 }}>
                <h3 style={{ marginBottom: "0.5rem" }}>{item.name}</h3>
                <p style={{ color: "#666", marginBottom: "1rem" }}>
                  {item.description}
                </p>
                <strong style={{ color: "#8D6E63", fontSize: "1.1rem" }}>
                  {item.price}
                </strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuDetail;
