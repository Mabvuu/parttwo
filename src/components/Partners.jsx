// src/components/Partners.jsx
import React from "react";
import logo from "/images/11.jpg";

export default function Partners() {
  const C = {
    oceanDeep: "#04263a",
    oceanMid: "#0f6b89",
    oceanShore: "#1ea3b7",
    dades: "#E5CBB5",
    berkane: "#C67154",
    rose: "#913C5E",
    souk: "#681F42",
    marrakech: "#61BC72",
    argan: "#0B4942",
  };

  const leftChips = [
    { label: "Board Members", color: C.souk },
    { label: "Advisory", color: C.berkane },
  ];

  const centerBadges = [
    { title: "GF Support", sub: "Community & Grants", color: C.rose },
    { title: "Partners", sub: "Strategic alliances", color: C.marrakech },
  ];

  const rightChips = [
    { label: "Connect With Us", color: C.rose },
    { label: "License Regulators", color: C.argan },
    { label: "Obtain Real Estate", color: C.berkane },
  ];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        minHeight: 420,
        padding: "48px 20px",
        background: `linear-gradient(180deg, ${C.oceanDeep} 0%, ${C.oceanMid} 45%, ${C.oceanShore} 100%)`,
      }}
    >
      {/* subtle decorative glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-12 -top-8 w-44 h-44 rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${C.rose}, ${C.souk})`,
          filter: "blur(18px)",
          opacity: 0.08,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-8 -top-6 w-36 h-36 rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${C.marrakech}, ${C.argan})`,
          filter: "blur(14px)",
          opacity: 0.06,
        }}
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-center relative z-10">
        {/* LEFT */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-3">
            {leftChips.map((c) => (
              <span
                key={c.label}
                className="px-4 py-2 rounded-full text-white font-semibold shadow-sm"
                style={{
                  background: `linear-gradient(90deg, ${c.color}, rgba(0,0,0,0.06))`,
                }}
              >
                {c.label}
              </span>
            ))}
          </div>

          <h3 className="mt-4 text-2xl md:text-3xl font-extrabold text-white">Our Network</h3>

          <p className="text-sm text-sky-100 max-w-sm">
            Trusted partners and local experts creating a Morocco-inspired luxury real estate experience —
            design, build and market.
          </p>

          <div className="mt-4 flex gap-3">
            <button
              className="px-4 py-2 rounded-md font-semibold shadow"
              style={{
                background: `linear-gradient(90deg, ${C.rose}, ${C.berkane})`,
                color: "white",
              }}
            >
              Become a Partner
            </button>

            <button
              className="px-4 py-2 rounded-md font-semibold shadow"
              style={{
                background: C.argan,
                color: "white",
              }}
            >
              Contact Team
            </button>
          </div>
        </div>

        {/* CENTER - logo (replaces the previous circle) */}
        <div className="flex flex-col items-center gap-5">
          <img
            src={logo}
            alt="OneDriveRealty logo"
            className="w-56 h-56 object-cover rounded-full shadow-2xl"
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              background: "transparent",
            }}
          />

          <div className="flex gap-4 items-center">
            {centerBadges.map((b) => (
              <div
                key={b.title}
                className="p-3 rounded-lg text-white font-extrabold text-center"
                style={{
                  background: `linear-gradient(135deg, ${b.color}, rgba(0,0,0,0.08))`,
                  minWidth: 140,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                }}
              >
                <div className="text-sm">{b.title}</div>
                <div className="text-xs opacity-90 mt-1 font-semibold">{b.sub}</div>
              </div>
            ))}
          </div>

          <div className="text-xs text-sky-100">Supported by global funds & local partners</div>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col items-start md:items-end gap-3">
          <div className="flex flex-col gap-3 w-full md:w-auto">
            {rightChips.map((r) => (
              <button
                key={r.label}
                className="px-5 py-2 rounded-full text-white font-semibold w-full md:w-auto text-center shadow"
                style={{
                  background: `linear-gradient(90deg, ${r.color}, rgba(0,0,0,0.06))`,
                }}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="mt-2 flex gap-3">
            <a
              href="#partners"
              className="text-sm font-semibold px-3 py-2 rounded-md"
              style={{
                background: C.dades,
                color: C.souk,
                border: `1px solid ${C.berkane}`,
              }}
            >
              Partner Portal
            </a>
            <a
              href="#apply"
              className="text-sm font-semibold px-3 py-2 rounded-md"
              style={{ background: C.berkane, color: "white" }}
            >
              Apply Now
            </a>
          </div>
        </div>
      </div>

      {/* subtle ocean wave SVG at bottom */}
      <div className="absolute left-0 right-0 bottom-0" aria-hidden>
        <svg viewBox="0 0 1440 120" className="w-full h-12" preserveAspectRatio="none">
          <path
            d="M0,32 C120,80 360,8 720,40 C1080,72 1320,16 1440,48 L1440 120 L0 120 Z"
            fill={C.oceanShore}
            opacity="0.28"
          />
          <path
            d="M0,56 C180,16 420,96 720,56 C1020,16 1260,88 1440,56 L1440 120 L0 120 Z"
            fill={C.oceanMid}
            opacity="0.18"
          />
        </svg>
      </div>
    </section>
  );
}
