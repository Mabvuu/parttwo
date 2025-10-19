// src/components/Footer.jsx
import React from "react";
import logo from "/images/12.jpg";

export default function Footer() {
  const C = {
    dades: "#E5CBB5",
    berkane: "#C67154",
    rose: "#913C5E",
    souk: "#681F42",
    marrakech: "#61BC72",
    argan: "#0B4942",
    oceanMid: "#0f6b89",   // blue accent from products page
    oceanShore: "#1ea3b7", // blue accent from products page
  };

  return (
    <footer
      className="w-full text-white"
      style={{
        background: `linear-gradient(90deg, ${C.souk} 0%, ${C.berkane} 100%)`, // warm Morocco vibe (not blue)
      }}
    >
      {/* slim blue accent (keeps the product-page blue gradient as a trim) */}
      <div
        aria-hidden
        style={{
          height: 6,
          background: `linear-gradient(90deg, ${C.oceanMid}, ${C.oceanShore})`,
          boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* BRAND + LOGO (replaced middle circle with logo 2.png) */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <img
              src={logo}
              alt="OneDriveRealty logo"
              className="w-14 h-14 rounded-full object-cover shadow-lg"
              style={{ border: "3px solid rgba(255,255,255,0.06)" }}
            />
            <div>
              <div className="text-lg font-extrabold">OneDriveRealty</div>
              <div className="text-xs text-white/80">Morocco · Luxury · Build</div>
            </div>
          </div>

          <p className="text-sm text-white/85 max-w-sm">
            Luxury homes, exclusive marketing & Build-2-Suite plans. Bespoke designs inspired by Moroccan craftsmanship.
          </p>

          <div className="flex gap-3 mt-2">
            <a
              href="mailto:info@onedriverealty.com"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold"
              style={{ background: C.rose, color: C.dades }}
            >
              Email Us
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold"
              style={{ background: `linear-gradient(90deg, ${C.marrakech}, ${C.argan})`, color: "white" }}
            >
              Contact Team
            </a>
          </div>

          <div className="flex gap-3 mt-4">
            <a aria-label="LinkedIn" href="#linkedin" className="w-10 h-10 grid place-items-center rounded-md" style={{ background: "rgba(255,255,255,0.04)" }}>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 1 0-4 0v7h-4v-14h4v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a aria-label="Instagram" href="#instagram" className="w-10 h-10 grid place-items-center rounded-md" style={{ background: "rgba(255,255,255,0.04)" }}>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.4"/><path d="M16 11.37A4 4 0 1 1 12.63 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
            </a>
            <a aria-label="Twitter" href="#twitter" className="w-10 h-10 grid place-items-center rounded-md" style={{ background: "rgba(255,255,255,0.04)" }}>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"><path d="M23 4.5c-.7.3-1.4.5-2.2.6a3.7 3.7 0 0 0-6.6 2.6v.9A10.5 10.5 0 0 1 3 5.1a3.7 3.7 0 0 0 1.2 5 3.6 3.6 0 0 1-1.7-.5c0 1.6 1.1 3 2.6 3.3a3.6 3.6 0 0 1-1.7.1 3.7 3.7 0 0 0 3.4 2.6A7.5 7.5 0 0 1 2 19.5 10.5 10.5 0 0 0 8 21c6.1 0 9.4-5.1 9.4-9.5v-.4c.7-.5 1.5-1 2-1.7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="flex flex-col gap-4">
          <h5 className="font-semibold text-white/95">Quick Links</h5>
          <ul className="grid grid-cols-2 gap-2 text-sm text-white/85">
            <li><a href="#products" className="hover:underline">Our Products</a></li>
            <li><a href="#list" className="hover:underline">List Your Property</a></li>
            <li><a href="#commission" className="hover:underline">Agent Commission</a></li>
            <li><a href="#contact" className="hover:underline">Contact</a></li>

            <li className="col-span-2 mt-2">
              <div className="rounded-md p-3" style={{ background: "rgba(255,255,255,0.03)" }}>
                <div className="text-xs font-semibold text-white/90">Featured</div>
                <div className="text-sm text-white/80">Morocco Collection — limited availability</div>
              </div>
            </li>
          </ul>
        </div>

        {/* NEWSLETTER / CONTACT */}
        <div className="flex flex-col gap-4">
          <h5 className="font-semibold text-white/95">Stay in the loop</h5>
          <p className="text-sm text-white/85">Join our newsletter for new plans, launches and private viewings.</p>

          <form
            onSubmit={(e) => { e.preventDefault(); window.location.href = "mailto:info@onedriverealty.com?subject=Newsletter%20Sign%20Up"; }}
            className="flex gap-2"
          >
            <input
              aria-label="Email"
              type="email"
              required
              placeholder="you@domain.com"
              className="flex-1 px-3 py-2 rounded-md bg-white/6 placeholder-white/60 text-white outline-none"
              style={{ border: "1px solid rgba(255,255,255,0.06)" }}
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-md font-semibold"
              style={{ background: `linear-gradient(90deg, ${C.rose}, ${C.berkane})`, color: "white" }}
            >
              Subscribe
            </button>
          </form>

          <div className="mt-2 text-sm text-white/80">
            <div>Contact: <a href="mailto:info@onedriverealty.com" className="underline">info@onedriverealty.com</a></div>
            <div className="mt-1">Phone: <a href="tel:+1234567890" className="underline">+1 (234) 567-890</a></div>
          </div>
        </div>
      </div>

      {/* subtle bottom divider (keeps layout tidy without a full legal footer) */}
      <div style={{ height: 2, background: "rgba(255,255,255,0.03)" }} />
    </footer>
  );
}
