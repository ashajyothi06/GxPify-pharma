import React from "react";

export default function EnableBusiness({
  imgSrc,
  imgAlt = "Business strategy",
  title = "Empowering businesses through exceptional talent.",
  paragraphs = [],
  bullets = [],
  id = "enable-business",
}) {
  return (
    <section className="enableBusiness-section" id={id}>
      <style>{`
        /* =========================================
           ENABLE BUSINESS SECTION (Natural Image)
           ========================================= */

        .enableBusiness-section {
          background: #eaf2ff;
          padding: 3rem 1.5rem 4rem;
          color: #1a1a1a;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        .enableBusiness-shell {
          max-width: 1300px;
          margin: 0 auto;
        }

        /* ===== GRID ===== */
        .enableBusiness-grid {
          display: grid;
          grid-template-columns: minmax(420px, 560px) minmax(320px, 1fr);
          column-gap: 3rem;
          row-gap: 2rem;
          align-items: start;
        }

        /* ===== LEFT IMAGE ===== */
        .enableBusiness-left {
          display: flex;
          align-items: flex-start;
        }

        .enableBusiness-mediaCard {
          width: 100%;
          margin-top: 48px; /* ✅ MOVE IMAGE DOWN */
          box-shadow:
            0 40px 100px rgba(0,0,0,.14),
            0 10px 24px rgba(0,0,0,.08),
            0 2px 4px rgba(0,0,0,.04);
        }

        .enableBusiness-mediaCard img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: unset;
          background: transparent;
        }

        /* ===== RIGHT CONTENT ===== */
        .enableBusiness-right {
          max-width: 720px;
        }

        .enableBusiness-heading {
          margin: 0 0 2rem;
          font-weight: 700;
          font-size: clamp(2rem, 2.8vw, 2.75rem);
          letter-spacing: -0.02em;
        }

        .enableBusiness-heading-line {
          background-image: linear-gradient(90deg, #121158, #5AA4FF);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .enableBusiness-body {
          max-width: 650px;
          font-size: 1.05rem;
          line-height: 1.75;
          margin-bottom: 2rem;
        }

        .enableBusiness-body p {
          margin-bottom: 1rem;
        }

        .enableBusiness-list {
          margin-left: 1.25rem;
          font-size: 1.05rem;
        }

        .enableBusiness-list li {
          margin-bottom: .75rem;
        }

        /* ===== MOBILE IMAGE ===== */
        .enableBusiness-mobileMedia {
          display: none;
          margin: 2rem 0 1.5rem; /* ✅ slight down spacing on mobile */
        }

        .enableBusiness-mobileMedia img {
          width: 100%;
          height: auto;
          display: block;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 1024px) {
          .enableBusiness-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 768px) {
          .enableBusiness-grid {
            grid-template-columns: 1fr;
          }

          .enableBusiness-left {
            display: none;
          }

          .enableBusiness-mobileMedia {
            display: block;
          }

          .enableBusiness-heading {
            font-size: 1.9rem;
          }

          .enableBusiness-body {
            font-size: 0.95rem;
          }
        }

        @media (max-width: 480px) {
          .enableBusiness-heading {
            font-size: 1.7rem;
          }

          .enableBusiness-body {
            font-size: 0.9rem;
          }
        }
      `}</style>

      <div className="enableBusiness-shell">
        <div className="enableBusiness-grid">
          {/* LEFT IMAGE */}
          <div className="enableBusiness-left">
            {imgSrc && (
              <div className="enableBusiness-mediaCard">
                <img src={imgSrc} alt={imgAlt} />
              </div>
            )}
          </div>

          {/* RIGHT CONTENT */}
          <div className="enableBusiness-right">
            <h2 className="enableBusiness-heading">
              <span className="enableBusiness-heading-line">{title}</span>
            </h2>

            {/* MOBILE IMAGE */}
            {imgSrc && (
              <div className="enableBusiness-mobileMedia">
                <img src={imgSrc} alt={imgAlt} />
              </div>
            )}

            <div className="enableBusiness-body">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {bullets.length > 0 && (
              <ul className="enableBusiness-list">
                {bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
