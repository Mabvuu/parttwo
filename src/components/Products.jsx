// src/components/Products.jsx
import React from "react";
import resImg from "/images/16.jpg";
import marinaImg from "/images/2.jpg";
import agriImg from "/images/7.jpg";
import mixImg from "/images/4.jpg";
import highriseImg from "/images/5.jpg";
import plansImg from "/images/8.jpg";

export default function Products() {
  const PALETTE = {
    light: "#E8D3C0",
    terracotta: "#CD7E60",
    rose: "#9B4369",
    berry: "#74244B",
    green: "#6C997C",
    teal: "#0B544B",
  };

  const features = [
    { key: "AGRI", title: "Agriculture", sub: "Sustainable land & agri solutions", img: agriImg, grad: `linear-gradient(135deg, ${PALETTE.green}, ${PALETTE.teal})` },
    { key: "MARINA", title: "Marina", sub: "Waterfront lifestyle & berthing", img: marinaImg, grad: `linear-gradient(135deg, ${PALETTE.terracotta}, ${PALETTE.rose})` },
    { key: "RES", title: "Residential", sub: "Premium homes & communities", img: resImg, grad: `linear-gradient(135deg, ${PALETTE.light}, ${PALETTE.terracotta})`, textDark: true },
    { key: "MIX", title: "Mix-Use Development", sub: "Retail, work & living in one", img: mixImg, grad: `linear-gradient(135deg, ${PALETTE.rose}, ${PALETTE.berry})` },
    { key: "HIGH", title: "Highrise Building", sub: "Skyline-defining towers", img: highriseImg, grad: `linear-gradient(135deg, ${PALETTE.berry}, ${PALETTE.teal})` },
  ];

  return (
    <section className="relative z-10 mx-auto ">
      <div
        className=" p-6 shadow-xl"
        style={{ backgroundColor: PALETTE.light, border: `5px solid ${PALETTE.green}` }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="px-4 py-2 rounded-full font-extrabold text-white" style={{ background: `linear-gradient(90deg, ${PALETTE.rose}, ${PALETTE.terracotta})` }}>
            Our Products
          </div>
          <div className="hidden md:block w-28 h-12 rounded-md" style={{ backgroundColor: PALETTE.terracotta }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* LEFT: feature list */}
          <div className="flex flex-col gap-4">
            {features.map((f) => (
              <article key={f.key} className="flex items-center gap-4 bg-white/90 rounded-lg p-3 shadow-sm border border-transparent hover:translate-x-0.5 transition-transform">
                <div
                  className="w-20 h-20 rounded-md flex items-center justify-center text-white font-extrabold text-sm"
                  style={{
                    background: f.grad,
                    boxShadow: "0 10px 30px rgba(2,6,23,0.08)",
                    flexShrink: 0,
                  }}
                >
                  {f.key}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[#0B3C5D] font-bold text-sm uppercase tracking-wider">{f.title}</h3>
                    <img src={f.img} alt={f.title} className="w-16 h-12 object-cover rounded-sm hidden sm:block" />
                  </div>
                  <p className="text-xs text-[#123] opacity-70 mt-1">{f.sub}</p>
                </div>
              </article>
            ))}
          </div>

          {/* RIGHT: luxury plans */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border">
            <div className="md:flex md:gap-4">
              <img src={plansImg} alt="Luxury plans" className="w-full md:w-2/3 h-56 md:h-auto object-cover" />

              <div className="p-5 flex flex-col justify-center gap-3 md:w-1/3">
                <h2 className="text-2xl font-extrabold uppercase" style={{ color: PALETTE.berry }}>
                  Luxury Homes Plans
                </h2>
                <p className="text-sm text-slate-700 font-semibold">Exclusive designs & turnkey build packages</p>

                <div className="flex gap-3 mt-2">
                  <button className="px-3 py-2 rounded-md font-bold text-white" style={{ background: `linear-gradient(90deg, ${PALETTE.rose}, ${PALETTE.terracotta})` }}>
                    View Plans
                  </button>
                  <button className="px-3 py-2 rounded-md font-bold text-white" style={{ background: PALETTE.teal }}>
                    Contact
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between rounded-md p-3" style={{ background: `linear-gradient(90deg, ${PALETTE.rose}, ${PALETTE.terracotta})` }}>
                <div>
                  <div className="uppercase font-extrabold text-white text-sm">Luxur Home</div>
                  <div className="text-xs text-white/90">Exclusive marketing and build 2 suit plans</div>
                </div>
                <div className="flex gap-2">
                  <div className="w-9 h-9 rounded-md" style={{ background: PALETTE.terracotta }} />
                  <div className="w-9 h-9 rounded-md" style={{ background: PALETTE.rose }} />
                  <div className="w-9 h-9 rounded-md" style={{ background: PALETTE.green }} />
                </div>
              </div>

              <p className="mt-3 text-sm text-slate-700">
                Handpicked luxury home plans, bespoke marketing and Build-2-Suit development options. Browse floor layouts, finishes and exclusive packages.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
