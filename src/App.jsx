import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Menu from "./components/sections/Menu";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Gallery from "./components/sections/Gallery";
import Testimonial from "./components/sections/Testimonial";
import CTA from "./components/sections/CTA"
import MenuDetail from "./components/sections/MenuDetail";

const Home = () => (
  <main>
    <Hero />
    <About />
    <Menu />
    <WhyChooseUs />
    <Gallery />
    <Testimonial />
    
  </main>
);

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Pastikan tag penutupnya lengkap dengan MenuDetail */}
        <Route path="/menu-lengkap" element={<MenuDetail />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
