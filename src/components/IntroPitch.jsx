import React from "react";

export default function IntroPitch({
  imgSrc,
  imgAlt,
  titleTop,
  titleBottom,
  paragraphs,
  ctaHref,
  ctaLabel,
}) {
  return (
    <section className="introPitch-section">
      <style>{`
        /* =========================================
           INTRO PITCH SECTION
           ========================================= */

        .introPitch-section {
          /* ✅ constant background color (no gradient) */
          background: #eaf2ff;
          padding: 3rem 1.5rem 4rem;
          color: #1a1a1a;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        .introPitch-shell {
          max-width: 1300px;
          margin: 0 auto;
        }

        /* Desktop layout */
        .introPitch-grid {
          display: grid;
          grid-template-columns: minmax(300px, 1fr) minmax(320px, 480px);
          column-gap: 3rem;
          row-gap: 2rem;
          align-items: start;
        }

        /* LEFT COLUMN (text block) */
        .introPitch-left {
          order: 1;
          max-width: 720px;
        }

        /* Heading */
        .introPitch-heading {
          margin: 0 0 2rem 0;
          line-height: 1.15;
          font-weight: 700;
          font-size: clamp(2rem, 0.6vw, 3rem);
          letter-spacing: -0.02em;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        /* Gradient heading text */
        .introPitch-heading-line {
          background-image: linear-gradient(
            90deg,
            #ff6a00 0%,
            #ff4c4c 25%,
            #d44bff 55%,
            #4b5bff 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          display: inline-block;
        }

        /* Body copy */
        .introPitch-body {
          max-width: 650px;
          font-size: 1rem;
          line-height: 1.7;
          color: #2a2a2a;
          font-weight: 400;
          margin-bottom: 2rem;
        }

        .introPitch-body p {
          margin: 0 0 1rem 0;
          color: #2a2a2a;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        /* CTA button */
        .introPitch-cta {
          display: inline-block;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Inter", Roboto, "Segoe UI", sans-serif;
          font-weight: 600;
          font-size: 0.9rem;
          line-height: 1.2;
          color: #003c89;
          background-color: #fff;
          border: 2px solid #003c89;
          border-radius: 6px;
          padding: 0.9rem 1.25rem;
          text-decoration: none;
          box-shadow:
            0 30px 80px rgba(0,0,0,.08),
            0 6px 18px rgba(0,0,0,.05);
          transition: all .16s ease;
          text-transform: uppercase;
          letter-spacing: .03em;
        }

        .introPitch-cta:hover {
          background-color: #003c89;
          color: #fff;
          box-shadow:
            0 36px 90px rgba(0,0,0,.12),
            0 8px 20px rgba(0,0,0,.08);
        }

        /* RIGHT COLUMN (desktop image card) */
        .introPitch-right {
          order: 2;
          display: flex;
          justify-content: flex-start;
          align-items: flex-start;
        }

        .introPitch-mediaCard {
          position: relative;
          border-radius: 12px;
          background: #ffffff;
          border: 1px solid rgba(0,0,0,0.06);
          box-shadow:
            0 40px 100px rgba(0,0,0,.14),
            0 10px 24px rgba(0,0,0,.08),
            0 2px 4px rgba(0,0,0,.04);
          overflow: hidden;
          width: 480px;
          max-width: 100%;
          height: 360px;
        }

        .introPitch-mediaCard img {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 12px;
        }

        /* MOBILE IMAGE */
        .introPitch-mobileMedia {
          display: none;
          width: 100%;
          margin: 0 0 1.5rem 0;
        }

        .introPitch-mobileCard {
          position: relative;
          width: 100%;
          height: 300px;
          border-radius: 12px;
          background: #ffffff;
          border: 1px solid rgba(0,0,0,0.06);
          box-shadow:
            0 40px 100px rgba(0,0,0,.2),
            0 10px 24px rgba(0,0,0,.1),
            0 2px 4px rgba(0,0,0,.04);
          overflow: hidden;
        }

        .introPitch-mobileCard img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 12px;
        }

        /* Gradient heading text */
.introPitch-heading-line {
  background-image: linear-gradient(
    90deg,
    #121158 0%,
    #5AA4FF 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  display: inline-block;
}


        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .introPitch-grid {
            grid-template-columns: minmax(0,1fr) minmax(0,1fr);
            column-gap: 2rem;
          }
          .introPitch-heading {
            font-size: clamp(2rem, 1vw, 2.5rem);
          }
          .introPitch-mediaCard {
            height: 320px;
          }
        }

        @media (max-width: 768px) {
          .introPitch-section {
            padding: 2.5rem 1rem 3rem;
          }

          .introPitch-grid {
            grid-template-columns: 1fr;
            row-gap: 2rem;
          }

          .introPitch-right {
            display: none;
          }

          .introPitch-left {
            order: 1;
            max-width: 100%;
          }

          .introPitch-heading {
            font-size: 1.9rem;
            line-height: 1.2;
            margin-bottom: 1.5rem;
            text-align: left;
          }

          .introPitch-mobileMedia {
            display: block;
          }

          .introPitch-body {
            font-size: 0.95rem;
            line-height: 1.55;
            margin-bottom: 1.5rem;
            color: #2a2f3a;
            text-align: left;
          }

          .introPitch-cta {
            font-size: 0.9rem;
            padding: 0.8rem 1rem;
            border-radius: 6px;
          }
        }

        @media (max-width: 480px) {
          .introPitch-heading {
            font-size: 1.7rem;
            line-height: 1.22;
          }

          .introPitch-body {
            font-size: 0.9rem;
            line-height: 1.5;
          }

          .introPitch-mobileCard {
            height: 260px;
          }
        }
      `}</style>

      <div className="introPitch-shell">
        <div className="introPitch-grid">
          <div className="introPitch-left">
            <h2 className="introPitch-heading">
              <span className="introPitch-heading-line">{titleTop}</span>
              <br />
              <span className="introPitch-heading-line">{titleBottom}</span>
            </h2>

            <div className="introPitch-mobileMedia">
              <div className="introPitch-mobileCard">
                <img src={imgSrc} alt={imgAlt} />
              </div>
            </div>

            <div className="introPitch-body">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <a className="introPitch-cta" href={ctaHref}>
              {ctaLabel}
            </a>
          </div>

          <div className="introPitch-right">
            <div className="introPitch-mediaCard">
              <img src={imgSrc} alt={imgAlt} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
