import React from "react";
import GMP_BG from "../../assets/gpvp-hero1.png";

import GPVP_AUDITS_IMG from "../../assets/gpvp-2nd.jpg"; // <-- put your screenshot image here

import GMP_SECTION4 from "../../assets/gmp-section4.jpg";
import SECTION5_BG from "../../assets/gmp-section5.png";
import RES_CARD1 from "../../assets/gpvp-1.jpg";
import RES_CARD2 from "../../assets/gpvp-2.jpg";
import RES_CARD3 from "../../assets/health.webp";




function WhyIcon({ type }) {
  const common = {
    width: 56,
    height: 56,
    viewBox: "0 0 64 64",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: "gmp-why-svg",
  };

  switch (type) {
    case "quality":
      return (
        <svg {...common}>
          <rect
            x="16"
            y="12"
            width="28"
            height="38"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M22 22H38"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M22 28H38"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M22 34H34"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="42.5"
            cy="38.5"
            r="10.5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M37.8 38.7L41.1 42L47.5 35.6"
            stroke="var(--accent-navy)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "confidentiality":
      return (
        <svg {...common}>
          <path
            d="M22 36l6 6c2 2 5.2 2 7.2 0l1.6-1.6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M42 26l-6-6c-2-2-5.2-2-7.2 0L26 22.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M16 34l10-10c2-2 5.2-2 7.2 0l1.8 1.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M48 30L38 40c-2 2-5.2 2-7.2 0L29 38.2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M20 40l4 4"
            stroke="var(--accent-navy)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M44 20l4 4"
            stroke="var(--accent-navy)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "compliance":
      return (
        <svg {...common}>
          <path
            d="M32 12l16 6v14c0 12-7.5 20-16 22C23.5 52 16 44 16 32V18l16-6z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M26 32l4.2 4.2L40 26.4"
            stroke="var(--accent-navy)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "time":
      return (
        <svg {...common}>
          <path
            d="M22 14h10v4l-2 3v24c0 3-2.5 5-5 5s-5-2-5-5V21l-2-3v-4z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M36 18h10v4l-2 3v18c0 3-2.5 5-5 5s-5-2-5-5V25l-2-3v-4z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M20 36h10"
            stroke="var(--accent-navy)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "expertise":
      return (
        <svg {...common}>
          <path
            d="M32 14c-7 0-12 5.4-12 12 0 4.3 2 7.7 5 10v4h14v-4c3-2.3 5-5.7 5-10 0-6.6-5-12-12-12z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M26 46h12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M28 50h8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M30 30l2 2 4-6"
            stroke="var(--accent-navy)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "coverage":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="6" stroke="currentColor" strokeWidth="2" />
          <circle cx="16" cy="20" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="48" cy="20" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="16" cy="44" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="48" cy="44" r="4" stroke="currentColor" strokeWidth="2" />
          <path d="M21 22l7 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M43 22l-7 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M21 42l7-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M43 42l-7-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="32" r="2.5" fill="var(--accent-navy)" />
        </svg>
      );

    default:
      return null;
  }
}

export default function GMPService() {
  const whyCards = [
    {
      type: "quality",
      title: "Quality",
      text: "Comprehensive, high quality, customised, and fully independent reports.",
    },
    {
      type: "confidentiality",
      title: "Confidentiality",
      text: "Your information managed securely is an integral part of our process.",
    },
    {
      type: "compliance",
      title: "Compliance",
      text: "Reports accepted by Regulatory, Health, and Compliance Authorities.",
    },
    {
      type: "time",
      title: "Time",
      text: "Reports delivered and live in days through the Audit Library.",
    },
    {
      type: "expertise",
      title: "Expertise",
      text: "Carried out by specialised, highly experienced and qualified auditors.",
    },
    {
      type: "coverage",
      title: "Coverage",
      text: "Designed specifically to cover whole sites; including QMS, facilities, and resources.",
    },
  ];

  return (
    <div id="gmp-service-page">
      <style>{`
        :root{
          --nav-height: 72px;
          --page-width: 1200px;

          /* ✅ section 3 new accent */
          --accent-navy: #121158;

          /* section 2 light blue */
          --accent-blue: #7fb9ff;
          --accent-blue-dark: #5aa4ff;
          --blue-bg: #eef6ff;

          --text-navy: #111827;
          --icon-ink: #2f3a5a;
        }

        #gmp-service-page, #gmp-service-page * { box-sizing: border-box; }

        /* HERO */
        #gmp-service-page .gmp-hero{
          position:relative;
          min-height:70vh;
          margin-top:calc(-1 * var(--nav-height));
          padding-top:calc(var(--nav-height) + 40px);
          padding-bottom:80px;
          background-size:cover;
          background-position:center;
          display:flex;
          align-items:center;
          color:#fff;
          overflow:hidden;
        }
        #gmp-service-page .gmp-hero::before{
          content:"";
          position:absolute;
          inset:0;
          background:linear-gradient(
            120deg,
            rgba(15, 23, 42, 0.9) 0%,
            rgba(15, 23, 42, 0.75) 40%,
            rgba(15, 23, 42, 0.4) 100%
          );
          z-index:0;
        }
        #gmp-service-page .gmp-hero-inner{
          position:relative;
          z-index:1;
          max-width:var(--page-width);
          width:100%;
          margin:0 auto;
          padding:0 48px;
        }
        #gmp-service-page .gmp-hero-title{
          margin:0 0 24px;
          font-size:clamp(40px, 5vw, 64px);
          font-weight:600;
          letter-spacing:0.02em;
          line-height:1.1;
        }
        #gmp-service-page .gmp-hero-text{
          max-width:640px;
          font-size:18px;
          line-height:1.7;
          color:#f4f7fb;
          margin:0 0 16px;
        }

        /* SECTION 2 (light blue) */
        #gmp-service-page .gmp-audit-intro{
          background: var(--blue-bg);
          padding: 76px 16px;
        }
        #gmp-service-page .gmp-audit-intro-inner{
          max-width:var(--page-width);
          margin:0 auto;
          display:grid;
          grid-template-columns:minmax(0, 1.1fr) minmax(0, 1.2fr);
          gap:56px;
          align-items:center;
        }
        #gmp-service-page .gmp-audit-image-wrap{
          display:flex;
          justify-content:center;
        }
        #gmp-service-page .gmp-audit-image-wrap{
  display:flex;
  justify-content:flex-end;
}



#gmp-service-page .gmp-audit-rect-img{
  width: 100%;
  max-width: 680px;      /* slightly wider */
  height: 420px;         /* ⬅️ increase height */
  object-fit: cover;     /* maintain crop nicely */
  border-radius: 0;      /* ⬅️ sharp edges */
  display: block;
  box-shadow: 0 26px 55px rgba(15, 23, 42, 0.22);
}


        #gmp-service-page .gmp-audit-heading{
          color:#1f2933;
          font-size:38px;
          font-weight:600;
          margin-bottom:12px;
        }
        #gmp-service-page .gmp-audit-sub{
          font-size:22px;
          font-weight:600;
          color: var(--accent-blue-dark);
          margin-bottom:18px;
        }
        #gmp-service-page .gmp-audit-text{
          font-size:16px;
          line-height:1.8;
          color:#374151;
          margin-bottom:12px;
        }
        #gmp-service-page .gmp-audit-cta{ margin-top:26px; }
        #gmp-service-page .gmp-audit-btn{
          display:inline-flex;
          align-items:center;
          justify-content:center;
          padding:14px 34px;
          border-radius:999px;
          background: var(--accent-blue);
          border:none;
          color:#0b1f34;
          font-weight:700;
          font-size:16px;
          text-decoration:none;
          box-shadow: 0 14px 30px rgba(90, 164, 255, 0.35);
          transition: transform .16s ease, box-shadow .16s ease, background .16s ease;
        }
        #gmp-service-page .gmp-audit-btn:hover{
          background: var(--accent-blue-dark);
          transform: translateY(-1px);
          box-shadow: 0 18px 40px rgba(90, 164, 255, 0.45);
        }

        /* ✅ SECTION 3 – more visible cards + navy accent */
        #gmp-service-page .gmp-why{
          padding: 80px 16px 92px;
          background: #f5f7ff; /* ✅ light bg so cards pop */
        }
        #gmp-service-page .gmp-why-inner{
          max-width:var(--page-width);
          margin:0 auto;
        }
        #gmp-service-page .gmp-why-title{
          text-align:center;
          font-size:32px;
          font-weight:700;
          color: var(--accent-navy);
          margin-bottom:44px;
        }
        #gmp-service-page .gmp-why-grid{
          display:grid;
          grid-template-columns: repeat(3, 1fr);
          gap:32px;
          justify-items:center;
        }
        #gmp-service-page .gmp-why-card{
          width:100%;
          max-width:340px;
          min-height:270px;
          background: #ffffff;
          border-radius: 10px;
          padding: 34px 28px 30px;
          text-align:center;

          /* ✅ stronger visibility */
          border: 1px solid rgba(18, 33, 88, 0.12);
          box-shadow:
            0 18px 40px rgba(15, 23, 42, 0.10),
            0 1px 0 rgba(18, 33, 88, 0.05);
        }

        #gmp-service-page .gmp-why-icon-wrap{
          width:92px;
          height:92px;
          margin:0 auto 18px;
          border-radius:999px;
          border: 2px solid rgba(18, 33, 88, 0.35); /* ✅ navy ring */
          background: rgba(18, 33, 88, 0.04);       /* ✅ slight fill */
          display:flex;
          align-items:center;
          justify-content:center;
          color: var(--icon-ink);
        }
        #gmp-service-page .gmp-why-svg{
          width:54px;
          height:54px;
          display:block;
        }

        /* ✅ titles now #121158 */
        #gmp-service-page .gmp-why-card-title{
          font-size:20px;
          font-weight:600;
          color: var(--accent-navy);
          margin-bottom:10px;
        }

        #gmp-service-page .gmp-why-card-text{
          font-size:15px;
          line-height:1.7;
          color:#46506b;
          max-width:260px;
          margin:0 auto;
        }

        /* ================= SECTION 4 ================= */
.gmp-section4 {
  background: #ffffff;
  padding: 90px 16px;
}

.gmp-section4-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 60px;
  align-items: center;
}

.gmp-section4-title {
  font-size: 28px;
  font-weight: 700;
  color: #121158;
  margin-bottom: 18px;
}

.gmp-section4-text {
  font-size: 15.5px;
  line-height: 1.7;
  color: #1f2937;
  margin-bottom: 14px;
}

.gmp-section4-list {
  list-style: none;
  padding: 0;
  margin-top: 22px;
}

.gmp-section4-list li {
  position: relative;
  padding-left: 16px;
  margin-bottom: 12px;
  font-size: 15px;
  line-height: 1.6;
  color: #1f2937;
  border-left: 3px solid #121158;
}

.gmp-section4-image-wrap {
  display: flex;
  justify-content: center;
}

.gmp-section4-image {
  width: 100%;
  max-width: 520px;
  border-radius: 18px;
  box-shadow: 0 20px 45px rgba(18, 33, 88, 0.18);
}

/* ======== MOBILE ======== */

@media (max-width: 992px){
  #gmp-service-page .gmp-audit-image-wrap{
    justify-content:center;
    order: 2;
  }
  #gmp-service-page .gmp-audit-copy{
    order: 1;
  }
}

@media (max-width: 900px) {
  .gmp-section4-inner {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .gmp-section4-title {
    text-align: center;
  }

  .gmp-section4-content {
    text-align: left;
  }

  .gmp-section4-image {
    max-width: 100%;
  }
}


        /* RESPONSIVE */
        @media (max-width: 992px){
          #gmp-service-page .gmp-audit-intro-inner{
            grid-template-columns: 1fr;
            text-align:center;
          }
          #gmp-service-page .gmp-audit-text{ text-align:left; }
          #gmp-service-page .gmp-why-grid{ grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 768px){
          #gmp-service-page .gmp-hero{
            min-height:60vh;
            padding-top:calc(var(--nav-height) + 24px);
            padding-bottom:56px;
          }
          #gmp-service-page .gmp-hero-inner{ padding:0 24px; }
          #gmp-service-page .gmp-hero-title{ font-size: clamp(32px, 7vw, 40px); }
          #gmp-service-page .gmp-hero-text{ font-size:15px; }

          #gmp-service-page .gmp-audit-heading{ font-size:32px; }
          #gmp-service-page .gmp-audit-sub{ font-size:18px; }
        }

        @media (max-width: 640px){
          #gmp-service-page .gmp-why-grid{ grid-template-columns: 1fr; }
          #gmp-service-page .gmp-why-card{ max-width: 380px; }
          #gmp-service-page .gmp-hero-inner{ padding:0 16px; }
        }
          /* ================= SECTION 5 (Help) ================= */
.gmp-section5{
  position: relative;
  padding: 78px 16px 92px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;
}

.gmp-section5-overlay{
  position:absolute;
  inset:0;
  background: linear-gradient(
    180deg,
    rgba(7, 20, 50, 0.78) 0%,
    rgba(7, 20, 50, 0.84) 55%,
    rgba(7, 20, 50, 0.88) 100%
  );
  z-index:0;
}

.gmp-section5-inner{
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
  color: #ffffff;
}

.gmp-section5-title{
  margin: 0 0 14px;
  font-size: clamp(28px, 3.2vw, 46px);
  font-weight: 500;
  letter-spacing: 0.2px;
}

.gmp-section5-subtitle{
  margin: 0 auto 14px;
  max-width: 980px;
  font-size: 20px;
  line-height: 1.45;
  font-weight: 400;
  opacity: 0.95;
}

.gmp-section5-caption{
  margin: 0 auto 40px;
  max-width: 980px;
  font-size: 13.5px;
  line-height: 1.6;
  opacity: 0.9;
}

/* grid */
.gmp-section5-grid{
  margin-top: 10px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 44px;
  align-items: start;
}

/* card */
.gmp-s5-card{
  display:flex;
  flex-direction:column;
  align-items:center;
  text-align:center;
}

/* icon bubble */
.gmp-s5-icon{
  width: 112px;
  height: 112px;
  border-radius: 999px;
  display:flex;
  align-items:center;
  justify-content:center;
  margin-bottom: 18px;
  color: #0b1f34; /* svg stroke */
}

.gmp-s5-icon.lime{ background: #c7d63a; }
.gmp-s5-icon.cyan{ background: #4bc5d9; }
.gmp-s5-icon.purple{ background: #8b59b5; }

.gmp-s5-svg{
  width: 56px;
  height: 56px;
  display:block;
}

.gmp-s5-card-title{
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 10px;
}

.gmp-s5-card-text{
  font-size: 14.5px;
  line-height: 1.6;
  opacity: 0.95;
  max-width: 280px;
  margin: 0 auto 18px;
}

/* buttons */
.gmp-s5-btn{
  border: none;
  border-radius: 999px;
  padding: 9px 18px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform .15s ease, filter .15s ease;
}

.gmp-s5-btn:hover{
  transform: translateY(-1px);
  filter: brightness(0.95);
}

.gmp-s5-btn.lime{ background:#c7d63a; color:#0b1f34; }
.gmp-s5-btn.cyan{ background:#4bc5d9; color:#0b1f34; }
.gmp-s5-btn.purple{ background:#8b59b5; color:#0b1f34; }

/* ================= SECTION 4 – Related Resources ================= */
#gmp-service-page .res-section {
  position: relative;
  padding: 84px 16px 96px;
  background: #ffffff;
  overflow: hidden;
}

#gmp-service-page .res-inner {
  max-width: var(--page-width);
  margin: 0 auto;
}

#gmp-service-page .res-title {
  text-align: center;
  font-size: 44px;
  font-weight: 500;
  color: #111827;
  margin: 0 0 44px;
}

/* arrows */
#gmp-service-page .res-arrow {
  position: absolute;
  top: 52%;
  transform: translateY(-50%);
  width: 62px;
  height: 62px;
  border-radius: 999px;
  border: none;
  background: #f2b400;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 18px 40px rgba(17, 24, 39, 0.18);
  transition: transform 0.15s ease, filter 0.15s ease;
  z-index: 2;
}

#gmp-service-page .res-arrow:hover {
  transform: translateY(-50%) scale(1.03);
  filter: brightness(0.95);
}

#gmp-service-page .res-arrow.left { left: 22px; }
#gmp-service-page .res-arrow.right { right: 22px; }

#gmp-service-page .res-arrow svg {
  width: 22px;
  height: 22px;
  display: block;
}

/* cards grid */
#gmp-service-page .res-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 34px;
  align-items: stretch;
}

/* card */
#gmp-service-page .res-card {
  background: #ffffff;
  border-radius: 30px;
  overflow: hidden;
  box-shadow: 0 22px 50px rgba(17, 24, 39, 0.16);
  border: 1px solid rgba(17, 24, 39, 0.06);
}

#gmp-service-page .res-thumb {
  position: relative;
  height: 210px;
  background: #f3f4f6;
}

#gmp-service-page .res-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* badge */
#gmp-service-page .res-badge {
  position: absolute;
  top: 14px;
  right: 14px;
  background: #f2b400;
  color: #111827;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 999px;
}

/* content */
#gmp-service-page .res-body {
  padding: 28px 26px 26px;
  text-align: center;
}

#gmp-service-page .res-card-title {
  margin: 0 0 14px;
  font-size: 32px;
  font-weight: 500;
  color: #111827;
  line-height: 1.15;
}

#gmp-service-page .res-card-text {
  margin: 0 auto 18px;
  max-width: 320px;
  font-size: 14px;
  line-height: 1.6;
  color: #6b7280;
}

#gmp-service-page .res-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: #f2b400;
  color: #111827;
  font-weight: 700;
  font-size: 14px;
  padding: 10px 18px;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 0.15s ease, filter 0.15s ease;
}

#gmp-service-page .res-btn:hover {
  transform: translateY(-1px);
  filter: brightness(0.95);
}

/* responsive */
@media (max-width: 1100px) {
  #gmp-service-page .res-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  #gmp-service-page .res-arrow.left { left: 12px; }
  #gmp-service-page .res-arrow.right { right: 12px; }
}

@media (max-width: 700px) {
  #gmp-service-page .res-title { font-size: 34px; }
  #gmp-service-page .res-grid {
    grid-template-columns: 1fr;
    gap: 26px;
  }
  #gmp-service-page .res-arrow { display: none; } /* hide arrows on mobile */
}

/* responsive */
@media (max-width: 1100px){
  .gmp-section5-grid{
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 36px 32px;
  }
}

@media (max-width: 640px){
  .gmp-section5{
    padding: 62px 14px 76px;
  }
  .gmp-section5-subtitle{
    font-size: 16px;
  }
  .gmp-section5-grid{
    grid-template-columns: 1fr;
    gap: 30px;
  }
  .gmp-s5-card-text{
    max-width: 320px;
  }
}

      `}</style>

      {/* HERO */}
      <section
        id="gmp"
        className="gmp-hero"
        style={{ backgroundImage: `url(${GMP_BG})` }}
      >
        <div className="gmp-hero-inner">
          <h1 className="gmp-hero-title">GPVP Audit Services</h1>

          <p className="gmp-hero-text">
            Life sciences manufacturing supplier qualification and supply chain
            GMP auditing is one of the capabilities we are best known for.
          </p>

          <p className="gmp-hero-text">
            We have been providing these services for many years and are known
            for our consistency, technical depth and for applying the highest
            standards of regulatory rigour.
          </p>
        </div>
      </section>

      {/* SECTION 2 */}
      {/* SECTION 2 */}
<section className="gmp-audit-intro">
  <div className="gmp-audit-intro-inner">
    {/* LEFT CONTENT */}
    <div className="gmp-audit-copy">
      <h2 className="gmp-audit-heading">GPvP (Good Pharmacovigilance Practice) Audits</h2>

      <p className="gmp-audit-text">
        PHARMALANE UK stands out for its unwavering commitment to quality and excellence in
        pharmacovigilance. Our commitment to patient safety and regulatory compliance is unbeatable.
        As part of our dedication to maintaining the highest standards of pharmacovigilance, we
        conduct thorough Good Pharmacovigilance Practices (GxP) audit services for our clients.
      </p>

      <p className="gmp-audit-text">
        Our GPvP audit services cover a wide range of activities, including comprehensive evaluations
        of pharmacovigilance systems and thorough assessments of the site against the regulatory
        requirements. Drawing on our extensive industry expertise and global expertise, we offer
        valuable insights that promote ongoing enhancement. Our team of experienced professionals is
        dedicated to conducting rigorous audits that surpass industry standards, ensuring that our
        clients’ pharmacovigilance systems are both resilient and effective.
      </p>
    </div>

    {/* RIGHT IMAGE */}
    <div className="gmp-audit-image-wrap">
      <img
        className="gmp-audit-rect-img"
        src={GPVP_AUDITS_IMG}
        alt="GPvP (Good Pharmacovigilance Practice) Audits"
      />
    </div>
  </div>
</section>


      {/* SECTION 3 */}
      <section id="why-rephine" className="gmp-why">
        <div className="gmp-why-inner">
          <h2 className="gmp-why-title">Why choose GxPify?</h2>

          <div className="gmp-why-grid">
            {whyCards.map((c) => (
              <div className="gmp-why-card" key={c.type}>
                <div className="gmp-why-icon-wrap">
                  <WhyIcon type={c.type} />
                </div>
                <div className="gmp-why-card-title">{c.title}</div>
                <div className="gmp-why-card-text">{c.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
{/* ================= SECTION 5 – Where do you Need our Help? ================= */}
<section
  className="gmp-section5"
  style={{ backgroundImage: `url(${SECTION5_BG})` }}
>
  <div className="gmp-section5-overlay" />

  <div className="gmp-section5-inner">
    <h2 className="gmp-section5-title">Where do you Need our Help?</h2>

    <p className="gmp-section5-subtitle">
      For GMP Auditing, Quality Assurance &amp; Digitalisation, we're the partner
      of choice for all the stakeholders we deal with.
    </p>

    <p className="gmp-section5-caption">
      We provide extensive GMP consulting services to help keep our clients ahead
      of the needs and expectations of regulators.
    </p>

    <div className="gmp-section5-grid">
      {/* 1 */}
      <div className="gmp-s5-card">
        <div className="gmp-s5-icon lime">
          {/* Library icon */}
          <svg viewBox="0 0 64 64" className="gmp-s5-svg" aria-hidden="true">
            <rect x="10" y="18" width="12" height="28" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
            <rect x="24" y="14" width="12" height="32" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
            <rect x="38" y="20" width="12" height="26" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
            <circle cx="18" cy="32" r="6" fill="none" stroke="currentColor" strokeWidth="2"/>
            <path d="M22.5 36.5L28 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="gmp-s5-card-title">Global Audit Library</div>
        <div className="gmp-s5-card-text">
          Explore our extensive GMP audit library to see the range and scope of
          live reports we have in stock, join a live audit, or commission a
          bespoke audit
        </div>

        <button className="gmp-s5-btn lime" type="button">
          Browse Audit Library
        </button>
      </div>

      {/* 2 */}
      <div className="gmp-s5-card">
        <div className="gmp-s5-icon lime">
          {/* Books icon */}
          <svg viewBox="0 0 64 64" className="gmp-s5-svg" aria-hidden="true">
            <path d="M14 16h16v34H14c-2 0-4-2-4-4V20c0-2 2-4 4-4z" fill="none" stroke="currentColor" strokeWidth="2"/>
            <path d="M30 16h16c2 0 4 2 4 4v26c0 2-2 4-4 4H30V16z" fill="none" stroke="currentColor" strokeWidth="2"/>
            <path d="M22 22h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M36 22h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M22 28h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M36 28h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="gmp-s5-card-title">GMP Audit Services</div>
        <div className="gmp-s5-card-text">
          Maintain high standards of life sciences manufacturing supplier
          qualifications and GMP auditing within the supply chain through our
          expertise
        </div>

        <button className="gmp-s5-btn lime" type="button">
          Learn More
        </button>
      </div>

      {/* 3 */}
      <div className="gmp-s5-card">
        <div className="gmp-s5-icon cyan">
          {/* Chat / idea icon */}
          <svg viewBox="0 0 64 64" className="gmp-s5-svg" aria-hidden="true">
            <path d="M14 18c0-4 4-8 10-8h16c6 0 10 4 10 8v16c0 4-4 8-10 8H28l-8 8v-8h-6c-2 0-4-2-4-4V18z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M32 22c-3 0-5 2-5 5h2c0-2 1-3 3-3s3 1 3 3c0 1-.5 2-1.5 2.7-.8.6-1.5 1.4-1.5 2.8v1h2v-1c0-.8.3-1.2 1-1.7 1.4-1 2-2.2 2-3.8 0-3-2-5-5-5z" fill="currentColor"/>
            <circle cx="32" cy="38" r="1.6" fill="currentColor"/>
          </svg>
        </div>

        <div className="gmp-s5-card-title">GxP Consultancy</div>
        <div className="gmp-s5-card-text">
          Discover how we can help your product reach to market, fully and
          demonstrably complying with the latest GxP standards
        </div>

        <button className="gmp-s5-btn cyan" type="button">
          Learn More
        </button>
      </div>

      {/* 4 */}
      <div className="gmp-s5-card">
        <div className="gmp-s5-icon purple">
          {/* Gear icon */}
          <svg viewBox="0 0 64 64" className="gmp-s5-svg" aria-hidden="true">
            <path d="M36 12l2 6a18 18 0 0 1 5 3l6-2 4 8-5 4a18 18 0 0 1 0 6l5 4-4 8-6-2a18 18 0 0 1-5 3l-2 6h-8l-2-6a18 18 0 0 1-5-3l-6 2-4-8 5-4a18 18 0 0 1 0-6l-5-4 4-8 6 2a18 18 0 0 1 5-3l2-6h8z"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            <circle cx="32" cy="32" r="7" fill="none" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>

        <div className="gmp-s5-card-title">Digitalisation</div>
        <div className="gmp-s5-card-text">
          From data integrity to implementing new systems, our experienced team
          with a digital mindset, can lead you to transformative achievements
        </div>

        <button className="gmp-s5-btn purple" type="button">
          Learn More
        </button>
      </div>
    </div>
  </div>
</section>
{/* SECTION 4 – Conducting GMP Auditing Services Worldwide */}
{/* SECTION 4 – Related Resources */}
{/* SECTION 4 – Related Resources */}
<section className="res-section">
  <div className="res-inner">
    <h2 className="res-title">Related Resources</h2>

    <div className="res-grid">
      {/* Card 1 */}
      <article className="res-card">
        <div className="res-thumb">
          <img
            src={RES_CARD1}
            alt="GMP & GDP: Ensuring Quality in Drug Storage and Transport"
          />
          <div className="res-badge">Blog</div>
        </div>
        <div className="res-body">
          <h3 className="res-card-title">
            GMP &amp; GDP: Ensuring Quality in Drug Storage and Transport
          </h3>
          <p className="res-card-text">
            Storage and transport aren’t just logistics — they’re critical GMP processes.
          </p>
          <button className="res-btn" type="button">Read More</button>
        </div>
      </article>

      {/* Card 2 */}
      <article className="res-card">
        <div className="res-thumb">
          <img
            src={RES_CARD2}
            alt="Rephine Partners with Scilife to Strengthen Digital Quality and Compliance Solutions"
          />
          <div className="res-badge">Company News</div>
        </div>
        <div className="res-body">
          <h3 className="res-card-title">
            Rephine Partners with Scilife to Strengthen Digital Quality and Compliance Solutions
          </h3>
          <p className="res-card-text">
            A partnership to deliver stronger compliance and smarter quality management.
          </p>
          <button className="res-btn" type="button">Read More</button>
        </div>
      </article>

      {/* Card 3 */}
      <article className="res-card">
        <div className="res-thumb">
          <img
            src={RES_CARD3}
            alt="Blockchain for GMP Documentation: Hype or Future Reality?"
          />
          <div className="res-badge">Blog</div>
        </div>
        <div className="res-body">
          <h3 className="res-card-title">
            Blockchain for GMP Documentation: Hype or Future Reality?
          </h3>
          <p className="res-card-text">
            Blockchain promises traceability and transparency — but is it really a game-changer?
          </p>
          <button className="res-btn" type="button">Read More</button>
        </div>
      </article>
    </div>
  </div>
</section>


    </div>
  );
}
