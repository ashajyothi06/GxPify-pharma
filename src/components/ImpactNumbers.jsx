// components/ImpactNumbers.jsx


export default function ImpactNumbers() {
  return (
    <section className="impactExact">
      <style>{`
        /* ===== SECTION WRAPPER ===== */
        .impactExact{
          position: relative;
          /* background tone closely matching the screenshot */
          background: #F2F4F8;  /* soft grey-blue */
          overflow: hidden;
          padding: 96px 24px 110px;
          font-family: "Segoe UI", system-ui, -apple-system, Roboto, Helvetica, Arial, sans-serif;
        }

        /* ===== GIANT TRANSPARENT TITLE ===== */
        .impactExact::before{
          content: "Our Impact in Numbers";
          position:absolute;
          inset: 0 auto auto 0;
          width:100%;
          text-align:center;
          font-weight: 900;
          font-size: clamp(64px, 14vw, 160px);
          letter-spacing: -2px;
          color: rgba(14, 27, 64, 0.06);  /* translucent ink */
          line-height: 1.1;
          transform: translateY(-10px);   /* nudge up like screenshot */
          pointer-events:none;
        }

        /* ===== RIGHT CHEVRON WATERMARK ===== */
        .impactExact::after{
          content:"";
          position:absolute;
          right:-120px;
          top: 120px;
          width: 920px;
          height: 920px;
          /* two diagonals forming a large chevron ">" */
          background:
            linear-gradient(45deg,  transparent 47%, rgba(51,119,221,0.11) 47% 54%, transparent 54%) ,
            linear-gradient(-45deg, transparent 47%, rgba(51,119,221,0.11) 47% 54%, transparent 54%);
          background-repeat:no-repeat;
          background-size: 100% 100%, 72% 72%;
          background-position: center, center;
          filter: saturate(120%);
          pointer-events:none;
        }

        /* ===== CONTENT CONTAINER ===== */
        .impactWrap{
          position:relative;
          z-index:1;
          max-width: 1260px;
          margin: 0 auto;
        }

        /* Blue headline */
        .impactTitle{
          color: #0A5BFF;                 /* vivid blue like screenshot */
          font-weight: 700;
          font-size: clamp(22px, 3.1vw, 36px);
          line-height: 1.35;
          text-align: left;
          max-width: 980px;
          margin: 0 auto 36px;
        }

        /* ===== GRID ===== */
        .impactGrid{
          display:grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 26px;
          max-width: 1260px;
          margin: 0 auto;
        }

        /* ===== CARD ===== */
        .impactCard{
          background:#fff;
          border:1px solid #E6ECF7;       /* thin border, crisp like screenshot */
          border-radius: 8px;
          padding: 22px 22px 20px;
          text-align:left;
          box-shadow: 0 1px 0 rgba(0,0,0,0.02); /* nearly flat */
          transition: transform .2s ease, box-shadow .2s ease;
        }
        .impactCard:hover{
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(16,24,40,.06);
        }

        .impactH{
          margin:0 0 10px;
          font-size: 20px;
          font-weight: 700;
          color:#101828;
        }
        .impactUnderline{
          width: 28px; height: 3px; border-radius:2px;
          background:#0A5BFF;
          margin-bottom: 10px;
        }
        .impactSub{
          margin:0;
          color:#334155;                  /* slate text */
          font-size: 16px;
          line-height: 1.75;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 1100px){
          .impactGrid{ grid-template-columns: repeat(2, 1fr); }
          .impactExact::after{
            right:-220px; top: 180px; width: 820px; height: 820px;
          }
        }
        @media (max-width: 720px){
          .impactGrid{ grid-template-columns: 1fr; }
          .impactTitle{ text-align:center; }
          .impactExact::after{
            right:-280px; top: 260px; width: 760px; height: 760px;
          }
        }
      `}</style>

      <div className="impactWrap">
        <h2 className="impactTitle">
          Our impact is measured in the progress we’ve built, the trust we’ve earned,
          and the futures we continue to shape.
        </h2>

        <div className="impactGrid">
          <article className="impactCard">
            <h3 className="impactH">30+ years</h3>
            <div className="impactUnderline" />
            <p className="impactSub">
              Of guiding enterprise transformation with resilience and innovation.
            </p>
          </article>

          <article className="impactCard">
            <h3 className="impactH">23% of Fortune 500</h3>
            <div className="impactUnderline" />
            <p className="impactSub">
              Partner with Compunnel as their trusted execution backbone.
            </p>
          </article>

          <article className="impactCard">
            <h3 className="impactH">1,000+ digital solutions</h3>
            <div className="impactUnderline" />
            <p className="impactSub">
              Delivered with AI, security, and compliance at the core.
            </p>
          </article>

          <article className="impactCard">
            <h3 className="impactH">12× Inc. 5000 honoree</h3>
            <div className="impactUnderline" />
            <p className="impactSub">
              Recognized among the fastest-growing private companies in the U.S.
            </p>
          </article>

          <article className="impactCard">
            <h3 className="impactH">6,000+ professionals</h3>
            <div className="impactUnderline" />
            <p className="impactSub">
              Driving outcomes across talent, digital, and cybersecurity worldwide.
            </p>
          </article>

          <article className="impactCard">
            <h3 className="impactH">Global footprint</h3>
            <div className="impactUnderline" />
            <p className="impactSub">
              Spanning the U.S., Canada, the UK, and India with 30+ delivery centers.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
