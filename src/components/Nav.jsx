// src/components/nav.js
import React, { useState } from "react";
import logo from "/images/3.jpg";

export default function Nav() {
  const [hover, setHover] = useState(false);

  const baseBg = "linear-gradient(90deg,#ff6bd6 0%,#8a2be2 100%)"; // bright pink -> purple
  const hoverBg = "linear-gradient(90deg,#ff7a18 0%,#e34b00 100%)"; // burnt orange when hovered

  return (
    <nav
      className="fixed inset-x-0  z-50 px-4 lg:px-12 flex items-center justify-between"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? hoverBg : baseBg,
        transition: "background 240ms ease",
        padding: 10,
        borderRadius: 14,
        marginLeft: 12,
        marginRight: 12,
        boxShadow: "0 10px 30px rgba(11,60,93,0.14)",
        alignItems: "center",
        backdropFilter: "blur(6px)",
      }}
    >
      <div className="flex items-center gap-4">
        <img
          src={logo}
          alt="logo"
          className="w-14 h-14 rounded-full object-cover"
          style={{ border: "3px solid rgba(255,255,255,0.18)" }}
        />
        <div className="hidden md:block">
          <h1 style={{ color: "#0B3C5D" }} className="text-lg font-semibold">
            OneDriveRealty
          </h1>
          <p style={{ color: "#ffffff" }} className="text-s">
            Luxury Real Estate
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          style={{ backgroundColor: "#C6A15A", color: "#0B3C5D" }}
          className="hidden md:inline-block px-4 py-2 rounded-full font-semibold shadow-md"
        >
          List Your Property
        </button>

        {/* Cart button */}
        <button
          aria-label="Cart"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/85 shadow-lg"
          style={{ marginRight: 6 }}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M3 3h2l.9 2M7 13h10l3-8H6.2" stroke="#0B3C5D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="10" cy="20" r="1.4" fill="#0B3C5D"/>
            <circle cx="18" cy="20" r="1.4" fill="#0B3C5D"/>
          </svg>
        </button>

        {/* Hamburger / menu lines */}
        <button
          aria-label="Menu"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/70 backdrop-blur shadow-lg md:hidden"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M3 6h18" stroke="#0B3C5D" strokeWidth="2" strokeLinecap="round" />
            <path d="M3 12h18" stroke="#0B3C5D" strokeWidth="2" strokeLinecap="round" />
            <path d="M3 18h18" stroke="#0B3C5D" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {/* Desktop menu lines (right side) */}
        <div className="hidden md:flex items-center gap-2">
          <button className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/85 shadow-lg">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M4 6h16M4 12h16M4 18h16" stroke="#0B3C5D" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
