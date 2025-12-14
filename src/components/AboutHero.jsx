import React from "react";

export default function AboutHero({ bgImage }) {
  return (
    <section
      className="page-hero about-hero"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <style>{`
        :root {
          --brand-navy: #003c70;
          --brand-ink: #0b1f34;
          --brand-accent: #ff6a00;
          --nav-height: 96px; /* ✅ synced with navbar */
          --page-width: 1200px;
        }

        .page-hero,
        .page-hero * {
          box-sizing: border-box;
        }

        /* ================= HERO ================= */
        .page-hero {
          position: relative;
          min-height: 95vh; /* ✅ taller hero */
          padding-top: calc(var(--nav-height) + 48px);
          padding-bottom: 96px;
          background-size: cover;
          background-position: center right; /* ✅ better image framing */
          background-repeat: no-repeat;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          text-align: left;
          overflow: hidden;
        }

        /* 🔥 Gradient overlay */
        .page-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            120deg,
            rgba(255, 140, 0, 0.72) 0%,
            rgba(37, 99, 235, 0.65) 100%
          );
          z-index: 0;
        }

        /* Dark contrast fade */
        .page-hero::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(0, 0, 0, 0.45) 0%,
            rgba(0, 0, 0, 0.2) 45%,
            rgba(0, 0, 0, 0) 100%
          );
          z-index: 0;
        }

        .page-hero-inner {
          position: relative;
          z-index: 1;
          max-width: var(--page-width);
          width: 100%;
          margin: 0 auto;
          padding: 0 48px;
          display: flex;
          justify-content: flex-start;
        }

        .page-hero-heading {
          max-width: 720px;
        }

        .page-hero-title {
          margin: 0 0 22px;
          font-size: clamp(44px, 5vw, 66px);
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.1;
          color: #ffffff;
          text-shadow: 0 6px 22px rgba(0, 0, 0, 0.55);
        }

        .page-hero-title::after {
          content: "";
          display: block;
          width: 110px;
          height: 3px;
          margin-top: 18px;
          background: linear-gradient(
            90deg,
            rgba(255,255,255,0.95),
            rgba(255,255,255,0.35)
          );
          border-radius: 4px;
        }

        .page-hero-sub {
          font-size: 18px;
          line-height: 1.7;
          color: #f3f8ff;
          max-width: 560px;
          margin-top: 20px;
          text-shadow: 0 3px 10px rgba(0,0,0,0.35);
        }

        .page-hero-btn {
          display: inline-block;
          margin-top: 34px;
          padding: 14px 32px;
          font-weight: 600;
          font-size: 14px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          color: #fff;
          background: transparent;
          border: 2px solid #fff;
          border-radius: 50px;
          transition: all 0.3s ease;
        }

        .page-hero-btn:hover {
          background: #ffffff;
          color: var(--brand-ink);
          transform: translateY(-2px);
          box-shadow: 0 8px 26px rgba(0,0,0,0.2);
        }

        /* ---------- TABLET ---------- */
        @media (max-width: 768px) {
          .page-hero {
            min-height: 82vh;
            padding-bottom: 72px;
            background-position: center;
          }

          .page-hero-inner {
            padding-inline: 24px;
          }

          .page-hero-title {
            font-size: clamp(30px, 7vw, 40px);
          }

          .page-hero-sub {
            font-size: 15px;
          }
        }

        /* ---------- MOBILE ---------- */
        @media (max-width: 480px) {
          .page-hero {
            min-height: 72vh;
            padding-bottom: 56px;
            background-position: 50% 40%;
          }

          .page-hero-inner {
            padding-inline: 16px;
          }

          .page-hero-title {
            font-size: clamp(24px, 9vw, 32px);
          }

          .page-hero-sub {
            font-size: 14px;
          }
        }
      `}</style>

      <div className="page-hero-inner">
        <div className="page-hero-heading">
          <h1 className="page-hero-title">GxPify</h1>

<p className="page-hero-sub">
  Empowering Pharma, Biotech & Medical Device Excellence.
</p>

<p className="page-hero-sub" style={{ fontSize: "16px", color: "#e0ecff" }}>
  We partner with pharmaceutical, biotechnology, and medical device
  organizations to deliver compliant, high-impact talent and solutions
  across regulated environments.
</p>

<p className="page-hero-sub" style={{ fontSize: "16px", color: "#e0ecff" }}>
  Our expertise spans GxP compliance, quality assurance, validation,
  regulatory affairs, and clinical operations — helping companies
  accelerate innovation while meeting global regulatory standards.
</p>


          <a href="#explore" className="page-hero-btn">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
