// src/pages/Landing.jsx
import React from "react";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Products from "../components/Products";
import Partners from "../components/Partners";
import Footer from "../components/Footer";

export default function Landing() {
  return (
    <div>
      <Nav />
      <Hero />
     <Products />
      <Partners />
      <Footer />
    </div>
  );
}
