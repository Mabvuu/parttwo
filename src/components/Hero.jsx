// src/components/Hero.jsx
import React, { useEffect, useState, useRef } from "react";
import heroImg from "/images/1.jpg";
import centerImg from "/images/3.jpg";

const ROTATING = [
  "Development",
  "Vacation",
  "Residential",
  "Commercial",
  "Apartment",
];

const Pill = ({ icon, title, subtitle, style = {} }) => (
  <div
    className="flex items-center gap-3 px-4 py-2 rounded-full font-semibold shadow-lg"
    style={{
      color: "#fff",
      paddingLeft: 14,
      paddingRight: 14,
      boxShadow: "0 12px 40px rgba(2,6,23,0.28)",
      backdropFilter: "blur(6px)",
      transform: "translateZ(0)",
      transition: "transform .28s ease, box-shadow .28s ease",
      cursor: "default",
      ...style,
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-6px) scale(1.02)";
      e.currentTarget.style.boxShadow = "0 20px 48px rgba(2,6,23,0.35)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0) scale(1)";
      e.currentTarget.style.boxShadow = "0 12px 40px rgba(2,6,23,0.28)";
    }}
  >
    {icon && <div style={{ width: 36, height: 36, display: "grid", placeItems: "center" }}>{icon}</div>}
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
      <span style={{ fontWeight: 800, fontSize: 13 }}>{title}</span>
      {subtitle && (
        <small style={{ fontSize: 11, opacity: 0.95, fontWeight: 600 }}>{subtitle}</small>
      )}
    </div>
  </div>
);

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1024);
  const rotatorRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % ROTATING.length), 2800);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onResize = () => setW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // spacing between items (px). smaller on very small screens.
  const gap = w < 420 ? 10 : 18;
  const step = w < 420 ? 96 : 120; // how far each word is from center (px)

  return (
    <header
      className="relative  w-full"
      style={{
        minHeight: w < 640 ? "620px" : "820px",
        backgroundImage: `url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <style>
        {`
        .hero-viewport { overflow: visible; display: flex; align-items: center; justify-content: center; }
        .rotator-outer { position: relative; height: 48px; width: min(92vw, 480px); overflow: visible; }
        .rotator-item { 
          position: absolute; 
          left: 50%; 
          top: 50%; 
          transform: translate(-50%,-50%); 
          white-space: nowrap;
          transition: transform .5s cubic-bezier(.2,.9,.2,1), opacity .4s;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          pointer-events: none;
        }
        /* responsive pills placement */
        @media (max-width: 840px) {
          .left-pills { left: 12px; top: auto; bottom: 12px; flex-direction: row; gap: 10px; }
          .right-pills { right: 12px; top: auto; bottom: 82px; flex-direction: row; gap: 10px; align-items: center; }
        }
        @media (max-width: 520px) {
          .left-pills, .right-pills { display: none; } /* simplify on very small screens */
        }
        `}
      </style>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,60,93,0.56) 0%, rgba(11,60,93,0.18) 45%, rgba(198,161,90,0.04) 100%)",
          zIndex: 5,
        }}
      />

      {/* center logo - circle only (no square background) */}
      <div className="relative z-20 flex items-start justify-center pt-25">
        <div style={{ width: "min(86vw,360px)", height: "min(86vw,360px)", position: "relative" }}>
          <img
            src={centerImg}
            alt="brand logo"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "50%",
              border: "8px solid rgba(246,235,221,0.9)",
              boxShadow: "0 30px 80px rgba(2,6,23,0.45), 0 8px 22px rgba(198,161,90,0.18)",
              position: "relative",
              zIndex: 20,
              display: "block",
              background: "transparent",
            }}
          />

          <div
            className="absolute left-1/2 transform -translate-x-1/2"
            style={{ bottom: -8, zIndex: 30 }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 9999,
                background: "linear-gradient(180deg,#ff6b6b,#e03434)",
                boxShadow: "0 8px 28px rgba(224,52,52,0.25)",
                border: "3px solid rgba(255,255,255,0.06)",
              }}
            />
          </div>
        </div>
      </div>

      {/* rotating descriptor - absolute-positioned items (prevents cut-off) */}
      <div
        className="absolute z-30 left-1/2 transform -translate-x-1/2 hero-viewport"
        style={{ top: w < 640 ? "68%" : "64%" }}
      >
        <div
          className="px-3 py-2 rounded-full text-white font-semibold shadow-lg"
          style={{
            background: "linear-gradient(90deg, rgba(139,94,60,0.95), rgba(198,161,90,0.85))",
            textTransform: "uppercase",
            letterSpacing: 0.8,
            overflow: "visible",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingLeft: 10,
            paddingRight: 10,
          }}
        >
          <div className="rotator-outer" ref={rotatorRef} aria-hidden>
            {ROTATING.map((word, i) => {
              const offset = i - index;
              const x = offset * (step + gap);
              const isActive = offset === 0;
              return (
                <span
                  key={word}
                  className="rotator-item"
                  style={{
                    transform: `translate(-50%,-50%) translateX(${x}px) scale(${isActive ? 1.18 : 0.92})`,
                    opacity: isActive ? 1 : 0.55,
                    fontSize: isActive ? (w < 420 ? 13 : 15) : (w < 420 ? 11 : 13),
                    color: "rgba(255,255,255,0.98)",
                    padding: isActive ? "8px 14px" : "6px 10px",
                    borderRadius: 999,
                    background: isActive ? "rgba(255,255,255,0.10)" : "transparent",
                    boxShadow: isActive ? "0 10px 24px rgba(2,6,23,0.28)" : "none",
                    transition: "transform .45s cubic-bezier(.2,.9,.2,1), opacity .35s",
                    pointerEvents: "none",
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* left floating pills (hide on very small screens via CSS above) */}
      <div className="absolute z-30 left-8 top-36 flex flex-col gap-6 left-pills">
        <Pill
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 2L12 22" stroke="rgba(255,255,255,0.95)" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="12" cy="7" r="2.2" fill="rgba(255,255,255,0.95)" />
              <circle cx="12" cy="14" r="2.2" fill="rgba(255,255,255,0.95)" />
            </svg>
          }
          title="Why OneDrive Realty"
          subtitle="Trusted since day one"
          style={{ background: "linear-gradient(135deg,#5b2f80,#7b4aa8)" }}
        />

        <Pill
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 3c-4.97 0-9 4.03-9 9 0 4.97 4.03 9 9 9s9-4.03 9-9c0-4.97-4.03-9-9-9z" fill="rgba(255,255,255,0.95)" />
              <path d="M8 12h8" stroke="rgba(11,60,93,0.96)" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          }
          title="Halal Funding"
          subtitle="Ethical, Shariah-compliant finance"
          style={{
            background: "linear-gradient(135deg,#7dbb6e,#5da24f)",
            transform: "skewX(-6deg)",
            boxShadow: "0 14px 42px rgba(93,162,79,0.12)",
          }}
        />

        <Pill
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <rect x="3" y="6" width="18" height="12" rx="2" fill="rgba(11,60,93,0.06)" />
              <path d="M6 10h12" stroke="rgba(11,60,93,0.9)" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          }
          title="Build 2 Suit"
          subtitle="Custom development solutions"
          style={{ background: "linear-gradient(135deg,#e3b24b,#d79a2e)", color: "#0B3C5D" }}
        />

        <Pill
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M3 12h18" stroke="rgba(255,255,255,0.95)" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M3 7h18" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          }
          title="List Your Property"
          subtitle="Reach thousands of buyers"
          style={{ background: "linear-gradient(135deg,#b34b4b,#8a2b2b)" }}
        />
      </div>

      {/* right floating pills */}
      <div className="absolute z-30 right-8 top-28 flex flex-col gap-6 items-end right-pills">
        <Pill
          title="CAP • ROR • REO"
          subtitle="Investment insights"
          style={{ background: "linear-gradient(135deg,#c83b58,#a32b45)" }}
        />

        <Pill
          title="R/E Blogs"
          subtitle="Market trends & tips"
          style={{ background: "linear-gradient(135deg,#7b2a64,#8b2c57)" }}
        />

        <Pill
          title="1031 Exchange"
          subtitle="Defer capital gains"
          style={{ background: "linear-gradient(135deg,#f6b6d8,#f097c3)", color: "#0B3C5D" }}
        />

        <div style={{ position: "relative", display: "inline-block", transform: "translateZ(0)" }}>
          <div style={{
            position: "absolute",
            right: -6,
            top: -6,
            width: 64,
            height: 64,
            borderRadius: 999,
            border: "2px dashed rgba(255,255,255,0.06)",
            pointerEvents: "none",
          }} />
          <Pill
            title="APL • LEADS • DFLX"
            subtitle="Lead generation tools"
            style={{
              background: "linear-gradient(135deg,#f77aa6,#f06499)",
              transform: "skewX(6deg)",
              boxShadow: "0 16px 46px rgba(247, 122, 166, 0.12)",
            }}
          />
        </div>
      </div>
    </header>
  );
}
