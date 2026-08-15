/*
  menuData.js
  -----------
  Daftar menu unggulan Kopi Senja.
  Dipisah dari komponen supaya menambah/mengedit menu tidak perlu utak-atik JSX,
  cukup tambah/ubah object di array ini.

  Ganti "image" dengan path gambar asli di src/assets/images/ saat sudah ada asetnya.
*/

const menuData = [
  {
    id: 1,
    name: "Senja Latte",
    description: "Espresso lembut berpadu susu creamy dengan sentuhan karamel.",
    price: "Rp 25.000",
    image:
      "https://media-cdn.tripadvisor.com/media/photo-s/1c/91/8f/b6/es-kopi-latte-cold-brew.jpg",
    isBestSeller: true,
  },
  {
    id: 2,
    name: "Kopi Hitam Aren",
    description: "Kopi robusta lokal dengan manis alami gula aren.",
    price: "Rp 18.000",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.4LC0_Co2uLxu6fsqB-ED4wHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    isBestSeller: true,
  },
  {
    id: 3,
    name: "Cappuccino Senja",
    description:
      "Foam susu lembut dengan espresso premium dan taburan cinnamon.",
    price: "Rp 26.000",
    image:
      "https://www.handycookbook.com/wp-content/uploads/2023/04/Cappuccino-recipe-1024x683.jpg",
    isBestSeller: false,
  },
  {
    id: 4,
    name: "Caramel Macchiato",
    description: "Perpaduan espresso, susu segar, dan sirup karamel manis.",
    price: "Rp 30.000",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.aSYZ6eIEs1y0obTFNyBp0gHaLG?r=0&w=683&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3",
    isBestSeller: true,
  },
  {
    id: 5,
    name: "Americano",
    description:
      "Espresso dengan tambahan air panas, cita rasa kuat dan klasik.",
    price: "Rp 20.000",
    image:
      "https://img.freepik.com/premium-photo/americano-is-diluted-espresso-with-added-hot-water_71268-2940.jpg",
    isBestSeller: false,
  },
  {
    id: 6,
    name: "Mocha Latte",
    description: "Espresso berpadu cokelat premium dan susu creamy.",
    price: "Rp 29.000",
    image:
      "https://i.pinimg.com/originals/70/0f/11/700f116df1ff53ecc03ca6aa75404ee8.jpg",
    isBestSeller: true,
  },
  {
    id: 7,
    name: "Vanilla Latte",
    description: "Latte lembut dengan aroma vanilla yang manis dan harum.",
    price: "Rp 28.000",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.mscAAzHFNwdl7PHhWg_gWgHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    isBestSeller: false,
  },
  {
    id: 8,
    name: "Affogato",
    description: "Es krim vanilla disiram espresso hangat yang nikmat.",
    price: "Rp 32.000",
    image:
      "https://itsnotcomplicatedrecipes.com/wp-content/uploads/2024/08/Italian-Affogato-5.jpg",
    isBestSeller: true,
  },
  {
    id: 9,
    name: "Matcha Latte",
    description: "Matcha premium Jepang dipadukan susu segar yang creamy.",
    price: "Rp 30.000",
    image:
      "https://healthylittlevittles.com/wp-content/uploads/2023/06/Copycat-Starbucks-Dairy-Free-Iced-Matcha-Latte-3.jpg",
    isBestSeller: false,
  },
];

export default menuData;
