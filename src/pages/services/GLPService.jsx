import React from "react";
import GMP_BG from "../../assets/GLP-hero.jpg";
import AUDIT_CIRCLE from "../../assets/gmp-audit-circle.jpg";
import GMP_SECTION4 from "../../assets/GLP-img.jpg";
import SECTION5_BG from "../../assets/gmp-section5.png";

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
          <rect x="16" y="12" width="28" height="38" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M22 22H38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M22 28H38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M22 34H34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="42.5" cy="38.5" r="10.5" stroke="currentColor" strokeWidth="2" />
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
          <path d="M22 36l6 6c2 2 5.2 2 7.2 0l1.6-1.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M42 26l-6-6c-2-2-5.2-.7-7.2 0L26 22.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 34l10-10c2-2 5.2-2 7.2 0l1.8 1.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M48 30L38 40c-2 2-5.2 2-7.2 0L29 38.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 40l4 4" stroke="var(--accent-navy)" strokeWidth="3" strokeLinecap="round" />
          <path d="M44 20l4 4" stroke="var(--accent-navy)" strokeWidth="3" strokeLinecap="round" />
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
          <path d="M22 14h10v4l-2 3v24c0 3-2.5 5-5 5s-5-2-5-5V21l-2-3v-4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M36 18h10v4l-2 3v18c0 3-2.5 5-5 5s-5-2-5-5V25l-2-3v-4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 36h10" stroke="var(--accent-navy)" strokeWidth="3" strokeLinecap="round" />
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
          <path d="M26 46h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M28 50h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M30 30l2 2 4-6" stroke="var(--accent-navy)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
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

/* ✅ icons for WHY IT MATTERS cards (replaces WarnIcon) */
function CardIcon({ type }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: { opacity: 0.8 },
  };

  switch (type) {
    case "library":
      return (
        <svg {...common}>
          <path d="M6 4h10a2 2 0 0 1 2 2v14H8a2 2 0 0 0-2 2V4Z" stroke="currentColor" strokeWidth="2" />
          <path d="M8 20h10" stroke="currentColor" strokeWidth="2" />
          <path d="M9 8h7M9 12h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "audit":
      return (
        <svg {...common}>
          <path d="M8 4h8l2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="2" />
          <path d="M9 11h6M9 15h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M9.5 8.5l1.5 1.5 3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "consult":
      return (
        <svg {...common}>
          <path
            d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H10l-4 4v-4H7a3 3 0 0 1-3-3V6Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M8 8h8M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "digital":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
          <path
            d="M19.4 13.2v-2.4l-2.1-.5a7 7 0 0 0-.9-1.7l1.2-1.8-1.7-1.7-1.8 1.2a7 7 0 0 0-1.7-.9L13.2 3h-2.4l-.5 2.1a7 7 0 0 0-1.7.9L6.8 4.8 5.1 6.5l1.2 1.8a7 7 0 0 0-.9 1.7L3 10.8v2.4l2.1.5a7 7 0 0 0 .9 1.7l-1.2 1.8 1.7 1.7 1.8-1.2a7 7 0 0 0 1.7.9l.5 2.1h2.4l.5-2.1a7 7 0 0 0 1.7-.9l1.8 1.2 1.7-1.7-1.2-1.8a7 7 0 0 0 .9-1.7l2.1-.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return null;
  }
}

export default function GMPService() {
  const whyCards = [
    { type: "quality", title: "Quality", text: "Comprehensive, high quality, customised, and fully independent reports." },
    { type: "confidentiality", title: "Confidentiality", text: "Your information managed securely is an integral part of our process." },
    { type: "compliance", title: "Compliance", text: "Reports accepted by Regulatory, Health, and Compliance Authorities." },
    { type: "time", title: "Time", text: "Reports delivered and live in days through the Audit Library." },
    { type: "expertise", title: "Expertise", text: "Carried out by specialised, highly experienced and qualified auditors." },
    { type: "coverage", title: "Coverage", text: "Designed specifically to cover whole sites; including QMS, facilities, and resources." },
  ];

  return (
    <div id="gmp-service-page">
      <style>{`
        :root{
          --nav-height: 72px;
          --page-width: 1200px;
          --accent-navy: #121158;
          --accent-blue: #7fb9ff;
          --accent-blue-dark: #5aa4ff;
          --blue-bg: #eef6ff;
          --text-navy: #111827;
          --icon-ink: #2f3a5a;

          --wm-bg: #081f3a;
          --wm-card: rgba(255,255,255,0.06);
          --wm-card-border: rgba(255,255,255,0.12);
          --wm-subtle: rgba(255,255,255,0.72);
          --wm-accent: #24c7a6;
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

        /* SECTION 2 */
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
        #gmp-service-page .gmp-audit-circle{
          width:100%;
          max-width:420px;
          aspect-ratio:1/1;
          border-radius:50%;
          border:8px solid var(--accent-blue);
          overflow:hidden;
          box-shadow: 0 18px 40px rgba(20, 60, 120, 0.14);
        }
        #gmp-service-page .gmp-audit-circle img{
          width:100%;
          height:100%;
          object-fit:cover;
          display:block;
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

        /* SECTION 3 */
        #gmp-service-page .gmp-why{
          padding: 80px 16px 92px;
          background: #f5f7ff;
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
          border: 2px solid rgba(18, 33, 88, 0.35);
          background: rgba(18, 33, 88, 0.04);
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

        /* SECTION 4 */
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
  max-width: 680px;
  height: 320px;        /* ✅ increase height here */
  object-fit: cover;    /* ✅ keeps it proportional, crops neatly */
  border-radius: 0;     /* ✅ sharp edges */
  box-shadow: 0 20px 45px rgba(18, 33, 88, 0.18);
  display: block;
}


        /* ✅ WHY IT MATTERS */
        .gmp-whyMatters{
          background: radial-gradient(1200px 700px at 20% 10%, rgba(255,255,255,0.05), transparent 60%),
                      radial-gradient(900px 600px at 85% 25%, rgba(255,255,255,0.04), transparent 65%),
                      var(--wm-bg);
          padding: 78px 16px 92px;
          color:#fff;
        }
        .gmp-whyMatters-inner{
          max-width: 1200px;
          margin: 0 auto;
          text-align:center;
        }
        .gmp-whyMatters-kicker{
          margin: 0 0 10px;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--wm-accent);
        }
        .gmp-whyMatters-title{
          margin: 0 0 14px;
          font-size: clamp(22px, 2.2vw, 28px);
          font-weight: 700;
          color:#fff;
        }
        .gmp-whyMatters-lead{
          margin: 0 auto 46px;
          max-width: 980px;
          font-size: 22px;
          line-height: 1.55;
          color: var(--wm-subtle);
        }
        .gmp-whyMatters-grid{
          display:grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 26px;
          text-align:left;
        }
        .gmp-wmCard{
          background: var(--wm-card);
          border: 1px solid var(--wm-card-border);
          border-radius: 10px;
          padding: 26px 28px;
          min-height: 132px;
          box-shadow: 0 18px 40px rgba(0,0,0,0.18);
        }
        .gmp-wmCard-row{
          display:flex;
          align-items:flex-start;
          gap: 16px;
        }
        .gmp-wmIcon{
          width: 34px;
          height: 34px;
          display:flex;
          align-items:center;
          justify-content:center;
          color: rgba(255,255,255,0.75);
          flex: 0 0 auto;
          transform: translateY(2px);
        }
        .gmp-wmCard h3{
          margin: 0 0 8px;
          font-size: 18px;
          font-weight: 700;
          color:#fff;
        }
        .gmp-wmCard p{
          margin: 0;
          color: rgba(255,255,255,0.72);
          font-size: 15px;
          line-height: 1.65;
        }

        /* RESPONSIVE */
        @media (max-width: 992px){
          #gmp-service-page .gmp-audit-intro-inner{
            grid-template-columns: 1fr;
            text-align:center;
          }
          #gmp-service-page .gmp-audit-text{ text-align:left; }
          #gmp-service-page .gmp-why-grid{ grid-template-columns: repeat(2, 1fr); }

          .gmp-whyMatters-grid{ grid-template-columns: 1fr; }
          .gmp-whyMatters-lead{ font-size: 18px; }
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
        @media (max-width: 900px) {
          .gmp-section4-inner {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .gmp-section4-title { text-align: center; }
          .gmp-section4-content { text-align: left; }
          .gmp-section4-image { max-width: 100%; }
        }
      `}</style>

      {/* HERO */}
      <section id="gmp" className="gmp-hero" style={{ backgroundImage: `url(${GMP_BG})` }}>
        <div className="gmp-hero-inner">
          <h1 className="gmp-hero-title">GLP Audit Services</h1>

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
      <section className="gmp-audit-intro">
        <div className="gmp-audit-intro-inner">
          <div className="gmp-audit-image-wrap">
            <div className="gmp-audit-circle">
              <img src={AUDIT_CIRCLE} alt="Auditing in laboratory" />
            </div>
          </div>

          <div className="gmp-audit-copy">
            <h2 className="gmp-audit-heading">Auditing Services</h2>
            <p className="gmp-audit-sub">
              Whatever your supply-chain inspection needs,
              <br />
              we&apos;ve got you covered.
            </p>

            <p className="gmp-audit-text">
              We have been auditing pharma manufacturers for more than 25 years.
              With our honed processes, attention to detail and report
              consistency, we are widely acknowledged to be a trusted partner
              for GMP compliance.
            </p>

            <p className="gmp-audit-text">
              Our teams perform GMP audits covering Active Pharmaceutical
              Ingredients (APIs), intermediates to ICH standards, excipients,
              packaging and a wide range of other suppliers.
            </p>

            <div className="gmp-audit-cta">
              <a href="#why-rephine" className="gmp-audit-btn">
                View our Audit Services
              </a>
            </div>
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

      {/* ✅ SECTION 5 (UPDATED ICONS) */}
      <section className="gmp-whyMatters">
        <div className="gmp-whyMatters-inner">
          <div className="gmp-whyMatters-kicker">WHY IT MATTERS</div>
          <h2 className="gmp-whyMatters-title">Understanding the Compliance Imperative</h2>
          <p className="gmp-whyMatters-lead">
            GLP compliance is mandatory for non-clinical safety studies submitted to regulatory
            authorities worldwide.
          </p>

          <div className="gmp-whyMatters-grid">
            <article className="gmp-wmCard">
              <div className="gmp-wmCard-row">
                <div className="gmp-wmIcon"><CardIcon type="library" /></div>
                <div>
                  <h3>Global Audit Library</h3>
                  <p>
                    Explore our extensive GMP audit library to see the range and scope of live reports we have in
                    stock, join a live audit, or commission a bespoke audit.
                  </p>
                </div>
              </div>
            </article>

            <article className="gmp-wmCard">
              <div className="gmp-wmCard-row">
                <div className="gmp-wmIcon"><CardIcon type="audit" /></div>
                <div>
                  <h3>GLP Audit Services</h3>
                  <p>
                    Maintain high standards of life sciences manufacturing supplier qualifications and GMP auditing
                    within the supply chain through our expertise.
                  </p>
                </div>
              </div>
            </article>

            <article className="gmp-wmCard">
              <div className="gmp-wmCard-row">
                <div className="gmp-wmIcon"><CardIcon type="consult" /></div>
                <div>
                  <h3>GxP Consultancy</h3>
                  <p>
                    Discover how we can help your product reach to market, fully and demonstrably complying with the
                    latest GxP standards.
                  </p>
                </div>
              </div>
            </article>

            <article className="gmp-wmCard">
              <div className="gmp-wmCard-row">
                <div className="gmp-wmIcon"><CardIcon type="digital" /></div>
                <div>
                  <h3>Digitalisation</h3>
                  <p>
                    From data integrity to implementing new systems, our experienced team with a digital mindset can
                    lead you to transformative achievements.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 4 */}
      <section className="gmp-section4">
        <div className="gmp-section4-inner">
          <div className="gmp-section4-content">
           <h3 className="gmp-section4-title">Conducting GLP Auditing Services Worldwide</h3>

<p className="gmp-section4-text">
  We deliver comprehensive Good Laboratory Practice (GLP) audits across the globe
  in alignment with international regulatory expectations, including OECD GLP,
  FDA 21 CFR Part 58, EMA, MHRA, and other applicable global standards.
</p>

<p className="gmp-section4-text">
  Our audits support non-clinical safety studies by assessing laboratory systems,
  data integrity, study conduct, and quality assurance processes to ensure
  regulatory acceptance and inspection readiness.
</p>

<ul className="gmp-section4-list">
  <li>Non-clinical safety and toxicology laboratories</li>
  <li>Pharmacology and efficacy testing facilities</li>
  <li>Analytical and bioanalytical laboratories</li>
  <li>Animal research and in vivo study facilities</li>
  <li>Quality assurance units and study monitoring systems</li>
  <li>Computerized systems and data integrity (CSV)</li>
  <li>Archiving, sample management, and documentation practices</li>
  <li>Contract research organizations (CROs)</li>
</ul>

          </div>

          <div className="gmp-section4-image-wrap">
            <img src={GMP_SECTION4} alt="GMP Auditing in pharmaceutical facility" className="gmp-section4-image" />
          </div>
        </div>
      </section>
    </div>
  );
}
