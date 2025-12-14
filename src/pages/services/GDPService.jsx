import React from "react";
import GMP_BG from "../../assets/gpvp-2.jpg";
import AUDIT_CIRCLE from "../../assets/gmp-audit-circle.jpg";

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
          <path d="M42 26l-6-6c-2-2-5.2-2-7.2 0L26 22.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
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

export default function GDPService() {
  const whyCards = [
    {
      type: "quality",
      title: "Digital Mindset",
      text: "We apply smart, modern audit practices and tools to streamline compliance and readiness.",
    },
    {
      type: "compliance",
      title: "High Industry Standard",
      text: "Aligned to global GxP expectations, ensuring audits meet regulator-ready standards.",
    },
    {
      type: "expertise",
      title: "Innovative and Flexible",
      text: "Risk-based auditing tailored to your organization’s complexity and operating model.",
    },
    {
      type: "confidentiality",
      title: "Long Term Relationships",
      text: "We act as a strategic partner focused on trust, transparency, and sustained improvement.",
    },
  ];

  const methodologySteps = [
    {
      title: "System Assessment",
      desc: "We evaluate your overall quality system design, governance structure, and critical documentation.",
    },
    {
      title: "Process Mapping",
      desc: "We map your end-to-end processes from operational intake through reporting and oversight.",
    },
    {
      title: "Case Review",
      desc: "We review samples for quality, timeliness, and regulatory compliance against requirements.",
    },
    {
      title: "Signal Evaluation",
      desc: "We assess your methodology and management approach for identifying and evaluating signals.",
    },
    {
      title: "Vendor Assessment",
      desc: "We evaluate oversight of outsourced activities and partner relationships to ensure compliance.",
    },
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

        /* SECTION 3 (Dark) */
        #gmp-service-page .gmp-why{
          background: #141a3a;
          padding: 92px 16px 100px;
        }
        #gmp-service-page .gmp-why-inner{
          max-width: var(--page-width);
          margin: 0 auto;
          text-align: center;
        }
        #gmp-service-page .gmp-why-title{
          margin: 0 0 46px;
          font-size: clamp(26px, 2.6vw, 42px);
          font-weight: 500;
          color: #ffffff;
        }
        #gmp-service-page .gmp-why-grid{
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 42px;
          max-width: 920px;
          margin: 0 auto;
        }
        #gmp-service-page .gmp-why-card{
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: 12px;
          padding: 42px 26px 30px;
          box-shadow: 0 26px 60px rgba(0,0,0,.22);
          min-height: 220px;
        }
        #gmp-service-page .gmp-why-icon-wrap{
          width: 72px;
          height: 72px;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 18px;
          background: rgba(90, 164, 255, 0.20);
          color: #8fd0ff;
          border: 1px solid rgba(90, 164, 255, 0.35);
        }
        #gmp-service-page .gmp-why-svg{
          width: 42px;
          height: 42px;
        }
        #gmp-service-page .gmp-why-card-title{
          font-size: 20px;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 10px;
        }
        #gmp-service-page .gmp-why-card-text{
          margin: 0 auto;
          max-width: 360px;
          font-size: 13.5px;
          line-height: 1.6;
          color: rgba(255,255,255,0.82);
        }

        /* SECTION 4 (Methodology) */
        #gmp-service-page .gmp-methodology{
          background: #ffffff;
          padding: 80px 16px 92px;
        }
        #gmp-service-page .gmp-methodology-inner{
          max-width: var(--page-width);
          margin: 0 auto;
        }
        #gmp-service-page .gmp-methodology-kicker{
          text-align: center;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .14em;
          color: #0ea5a4;
          margin-bottom: 10px;
          text-transform: uppercase;
        }
        #gmp-service-page .gmp-methodology-title{
          text-align: center;
          margin: 0 0 10px;
          font-size: 34px;
          font-weight: 700;
          color: #121158;
        }
        #gmp-service-page .gmp-methodology-sub{
          text-align: center;
          margin: 0 auto 34px;
          max-width: 900px;
          font-size: 18px;
          line-height: 1.7;
          color: #4b5563;
        }
        #gmp-service-page .gmp-steps{
          display: grid;
          gap: 18px;
          position: relative;
          max-width: 980px;
          margin: 0 auto;
          padding-left: 62px;
        }
        #gmp-service-page .gmp-steps::before{
          content:"";
          position:absolute;
          left: 28px;
          top: 8px;
          bottom: 8px;
          width: 2px;
          background: #e5efff;
        }
        #gmp-service-page .gmp-step{
          display: grid;
          grid-template-columns: 56px 1fr;
          gap: 16px;
          align-items: start;
        }
        #gmp-service-page .gmp-step-num{
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #0ea5a4;
          color: #ffffff;
          font-weight: 900;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 14px 28px rgba(14,165,164,.25);
          position: relative;
          left: -6px;
        }
        #gmp-service-page .gmp-step-card{
          background: #ffffff;
          border: 1px solid rgba(17,24,39,0.10);
          border-radius: 10px;
          padding: 18px 18px;
          box-shadow: 0 16px 30px rgba(17,24,39,0.06);
        }
        #gmp-service-page .gmp-step-title{
          margin: 0 0 6px;
          font-size: 15px;
          font-weight: 800;
          color: #121158;
        }
        #gmp-service-page .gmp-step-desc{
          margin: 0;
          font-size: 16px;
          line-height: 1.6;
          color: #55657a;
        }

        /* ===================== SECTION 5 (UPDATED WHITE + NAVY) ===================== */
        .gmp-section5{
          background: #ffffff;
          padding: 78px 16px 92px;
        }

        .gmp-section5-inner{
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          color: #121158;
        }

        .gmp-section5-title{
          margin: 0 0 14px;
          font-size: clamp(28px, 3.2vw, 46px);
          font-weight: 600;
          letter-spacing: 0.2px;
          color: #121158;
        }

        .gmp-section5-subtitle{
          margin: 0 auto 14px;
          max-width: 980px;
          font-size: 18px;
          line-height: 1.55;
          font-weight: 500;
          color: #121158;
          opacity: 0.95;
        }

        .gmp-section5-caption{
          margin: 0 auto 40px;
          max-width: 980px;
          font-size: 13.5px;
          line-height: 1.6;
          color: rgba(18, 17, 88, 0.85);
        }

        .gmp-section5-grid{
          margin-top: 10px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 32px;
          align-items: start;
        }

        .gmp-s5-card{
          display:flex;
          flex-direction:column;
          align-items:center;
          text-align:center;
          background: #ffffff;
          border: 1px solid rgba(18, 17, 88, 0.12);
          border-radius: 14px;
          padding: 26px 18px 22px;
          box-shadow: 0 18px 40px rgba(18, 17, 88, 0.08);
        }

        /* ✅ icon bubble: navy background */
        .gmp-s5-icon{
          width: 112px;
          height: 112px;
          border-radius: 999px;
          display:flex;
          align-items:center;
          justify-content:center;
          margin-bottom: 18px;
          background: #121158;
          color: #ffffff; /* svg stroke/fill */
          box-shadow: 0 18px 40px rgba(18, 17, 88, 0.18);
        }

        .gmp-s5-svg{
          width: 56px;
          height: 56px;
          display:block;
        }

        .gmp-s5-card-title{
          font-size: 20px;
          font-weight: 700;
          margin: 0 0 10px;
          color: #121158;
        }

        .gmp-s5-card-text{
          font-size: 14.5px;
          line-height: 1.6;
          color: rgba(18, 17, 88, 0.88);
          max-width: 280px;
          margin: 0 auto 18px;
        }

        /* ✅ buttons: navy */
        .gmp-s5-btn{
          border: 2px solid #121158;
          background: #121158;
          color: #ffffff;
          border-radius: 999px;
          padding: 10px 18px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: transform .15s ease, filter .15s ease, background .15s ease;
        }

        .gmp-s5-btn:hover{
          transform: translateY(-1px);
          filter: brightness(0.95);
        }

        /* responsive section 5 */
        @media (max-width: 1100px){
          .gmp-section5-grid{
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 22px;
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
            gap: 18px;
          }
          .gmp-s5-card-text{
            max-width: 320px;
          }
        }

        /* RESPONSIVE (general) */
        @media (max-width: 992px){
          #gmp-service-page .gmp-audit-intro-inner{
            grid-template-columns: 1fr;
            text-align:center;
          }
          #gmp-service-page .gmp-audit-text{ text-align:left; }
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

          #gmp-service-page .gmp-why-grid{
            grid-template-columns: 1fr;
            gap: 26px;
          }
        }

        @media (max-width: 640px){
          #gmp-service-page .gmp-hero-inner{ padding:0 16px; }
        }
      `}</style>

      {/* HERO */}
      <section id="gmp" className="gmp-hero" style={{ backgroundImage: `url(${GMP_BG})` }}>
        <div className="gmp-hero-inner">
          <h1 className="gmp-hero-title">GDP Audit Services</h1>

          <p className="gmp-hero-text">
            Life sciences manufacturing supplier qualification and supply chain GMP auditing
            is one of the capabilities we are best known for.
          </p>

          <p className="gmp-hero-text">
            We have been providing these services for many years and are known for our
            consistency, technical depth and for applying the highest standards of regulatory rigour.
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
              We have been auditing pharma manufacturers for more than 25 years. With our honed processes,
              attention to detail and report consistency, we are widely acknowledged to be a trusted partner
              for GDP compliance.
            </p>

            <p className="gmp-audit-text">
              Our teams perform GDP audits covering Active Pharmaceutical Ingredients (APIs), intermediates
              to ICH standards, excipients, packaging and a wide range of other suppliers.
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
            {whyCards.slice(0, 4).map((c) => (
              <div className="gmp-why-card" key={c.type}>
                <div className="gmp-why-icon-wrap">
                  <WhyIcon type={c.type} />
                </div>
                <div className="gmp-why-card-title">{c.title}</div>
                <p className="gmp-why-card-text">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 */}
      <section className="gmp-methodology">
        <div className="gmp-methodology-inner">
          <div className="gmp-methodology-kicker">OUR METHODOLOGY</div>
          <h2 className="gmp-methodology-title">Our Audit & Compliance Approach</h2>
          <p className="gmp-methodology-sub">
            We follow a systematic, risk-based methodology that delivers actionable insights while
            respecting your operational realities.
          </p>

          <div className="gmp-steps">
            {methodologySteps.map((s, idx) => (
              <div className="gmp-step" key={s.title}>
                <div className="gmp-step-num">{idx + 1}</div>

                <div className="gmp-step-card">
                  <div className="gmp-step-title">{s.title}</div>
                  <p className="gmp-step-desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 (UPDATED) */}
      <section className="gmp-section5">
        <div className="gmp-section5-inner">
          <h2 className="gmp-section5-title">Where do you Need our Help?</h2>

          <p className="gmp-section5-subtitle">
            For GDP Auditing, Quality Assurance &amp; Digitalisation, we're the partner of choice
            for all the stakeholders we deal with.
          </p>

          <p className="gmp-section5-caption">
            We provide extensive GDP consulting services to help keep our clients ahead of the needs
            and expectations of regulators.
          </p>

          <div className="gmp-section5-grid">
            {/* 1 */}
            <div className="gmp-s5-card">
              <div className="gmp-s5-icon">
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
                Explore our extensive GDP audit library to see the range and scope of live reports we have
                in stock, join a live audit, or commission a bespoke audit.
              </div>

              <button className="gmp-s5-btn" type="button">
                Browse Audit Library
              </button>
            </div>

            {/* 2 */}
            <div className="gmp-s5-card">
              <div className="gmp-s5-icon">
                <svg viewBox="0 0 64 64" className="gmp-s5-svg" aria-hidden="true">
                  <path d="M14 16h16v34H14c-2 0-4-2-4-4V20c0-2 2-4 4-4z" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <path d="M30 16h16c2 0 4 2 4 4v26c0 2-2 4-4 4H30V16z" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <path d="M22 22h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M36 22h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M22 28h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M36 28h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>

              <div className="gmp-s5-card-title">GDP Audit Services</div>
              <div className="gmp-s5-card-text">
                Maintain high standards of life sciences supplier qualification and GDP auditing within the
                supply chain through our expertise.
              </div>

              <button className="gmp-s5-btn" type="button">
                Learn More
              </button>
            </div>

            {/* 3 */}
            <div className="gmp-s5-card">
              <div className="gmp-s5-icon">
                <svg viewBox="0 0 64 64" className="gmp-s5-svg" aria-hidden="true">
                  <path d="M14 18c0-4 4-8 10-8h16c6 0 10 4 10 8v16c0 4-4 8-10 8H28l-8 8v-8h-6c-2 0-4-2-4-4V18z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  <path d="M32 22c-3 0-5 2-5 5h2c0-2 1-3 3-3s3 1 3 3c0 1-.5 2-1.5 2.7-.8.6-1.5 1.4-1.5 2.8v1h2v-1c0-.8.3-1.2 1-1.7 1.4-1 2-2.2 2-3.8 0-3-2-5-5-5z" fill="currentColor"/>
                  <circle cx="32" cy="38" r="1.6" fill="currentColor"/>
                </svg>
              </div>

              <div className="gmp-s5-card-title">GxP Consultancy</div>
              <div className="gmp-s5-card-text">
                Discover how we can support inspection readiness and help you comply with the latest GxP standards.
              </div>

              <button className="gmp-s5-btn" type="button">
                Learn More
              </button>
            </div>

            {/* 4 */}
            <div className="gmp-s5-card">
              <div className="gmp-s5-icon">
                <svg viewBox="0 0 64 64" className="gmp-s5-svg" aria-hidden="true">
                  <path
                    d="M36 12l2 6a18 18 0 0 1 5 3l6-2 4 8-5 4a18 18 0 0 1 0 6l5 4-4 8-6-2a18 18 0 0 1-5 3l-2 6h-8l-2-6a18 18 0 0 1-5-3l-6 2-4-8 5-4a18 18 0 0 1 0-6l-5-4 4-8 6 2a18 18 0 0 1 5-3l2-6h8z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <circle cx="32" cy="32" r="7" fill="none" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>

              <div className="gmp-s5-card-title">Digitalisation</div>
              <div className="gmp-s5-card-text">
                From data integrity to system implementation, we help you modernize while staying compliant.
              </div>

              <button className="gmp-s5-btn" type="button">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
