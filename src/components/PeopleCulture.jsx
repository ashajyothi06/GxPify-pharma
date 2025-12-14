// components/PeopleCulture.jsx
import pcImage from "../assets/gpvp-1.jpg";

export default function PeopleCulture({ imageSrc }) {
  const rightImg = imageSrc || pcImage;

  return (
    <section className="aq-section" aria-labelledby="aq-title">
      <style>{`
        .aq-section{
          position: relative;
          background: #eef6fb;
          overflow: hidden;
          padding: 64px 0;
        }

        /* soft pattern-ish background like the screenshot */
        .aq-section::before{
          content:"";
          position:absolute;
          inset:0;
          background:
            radial-gradient(circle at 20% 25%, rgba(0, 96, 160, 0.06), rgba(0,0,0,0) 55%),
            radial-gradient(circle at 80% 20%, rgba(0, 140, 255, 0.05), rgba(0,0,0,0) 60%),
            linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0.0));
          pointer-events:none;
        }

        .aq-wrap{
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 56px;
          align-items: center;
        }

        /* LEFT */
        .aq-title{
          margin: 0 0 14px;
          font-size: clamp(22px, 2.2vw, 30px);
          font-weight: 900;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          color: #0b4f7e;
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial;
        }

        .aq-intro{
          margin: 0 0 22px;
          color: #1f2937;
          font-size: 15.5px;
          line-height: 1.85;
          max-width: 720px;
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial;
        }

        .aq-list{
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          gap: 16px;
          max-width: 760px;
        }

        .aq-item{
          display: grid;
          grid-template-columns: 10px 1fr;
          gap: 14px;
          align-items: start;
        }

        /* vertical blue bar */
        .aq-bar{
          width: 4px;
          height: 100%;
          min-height: 24px;
          border-radius: 6px;
          background: linear-gradient(180deg, #0b7dc0, #0b4f7e);
          box-shadow: 0 10px 26px rgba(11,79,126,0.25);
          margin-top: 4px;
        }

        .aq-text{
          color: #111827;
          font-size: 15.5px;
          line-height: 1.75;
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial;
        }

        /* RIGHT */
        .aq-right{
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* ✅ UPDATED IMAGE STYLES */
        

        .aq-illustration{
  width: 100%;          /* full width */
  height: auto;         /* let height adjust naturally */
  max-height: 480px;    /* control visual size */
  object-fit: contain;  /* ✅ prevents cutting */
  filter: drop-shadow(0 22px 40px rgba(2,6,23,0.18));
  border-radius: 0px;   /* sharp edges */
}



        /* RESPONSIVE */
        @media (max-width: 980px){
  .aq-illustration{
    max-height: 320px;
  }
}

@media (max-width: 560px){
  .aq-illustration{
    max-height: 260px;
  }
}

        @media (max-width: 980px){
          .aq-wrap{
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .aq-right{
            order: 2;
          }

          /* ✅ keep image tall on mobile but not too huge */
          .aq-illustration{
            width: 100%;
            height: 420px;
          }
        }

        @media (max-width: 560px){
          .aq-section{ padding: 48px 0; }
          .aq-intro{ font-size: 14.8px; }
          .aq-text{ font-size: 14.8px; }

          .aq-illustration{
            height: 340px;
          }
        }
      `}</style>

      <div className="aq-wrap">
        {/* LEFT CONTENT */}
        <div>
          <h2 id="aq-title" className="aq-title">
            AUDITOR&apos;S QUALIFICATION
          </h2>

          <p className="aq-intro">
            At GxPify, we follow a structured and effective qualification process to ensure every
            auditor meets the highest standards of competence, integrity, and GxP compliance.
            Only after successful evaluation is a professional considered a qualified auditor.
            Below are the high-level steps we follow:
          </p>

          <ul className="aq-list">
            <li className="aq-item">
              <span className="aq-bar" />
              <span className="aq-text">Evaluate the received candidate’s profile and domain alignment.</span>
            </li>

            <li className="aq-item">
              <span className="aq-bar" />
              <span className="aq-text">Assess GxP experience and competency in quality auditing and compliance.</span>
            </li>

            <li className="aq-item">
              <span className="aq-bar" />
              <span className="aq-text">Conduct interviews with audit leadership and relevant subject matter experts.</span>
            </li>

            <li className="aq-item">
              <span className="aq-bar" />
              <span className="aq-text">Perform background verification through appropriate channels.</span>
            </li>

            <li className="aq-item">
              <span className="aq-bar" />
              <span className="aq-text">Complete required agreements and confidentiality documentation.</span>
            </li>

            <li className="aq-item">
              <span className="aq-bar" />
              <span className="aq-text">Observe 1–2 audits (if needed) to verify audit approach and reporting quality.</span>
            </li>

            <li className="aq-item">
              <span className="aq-bar" />
              <span className="aq-text">
                Qualify the auditor for specific audit type(s) based on proven experience and performance.
              </span>
            </li>

            <li className="aq-item">
              <span className="aq-bar" />
              <span className="aq-text">Maintain auditor status through routine monitoring and periodic re-evaluation.</span>
            </li>
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="aq-right">
          <img
            className="aq-illustration"
            src={rightImg}
            alt="Auditor qualification illustration"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
