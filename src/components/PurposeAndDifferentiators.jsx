// components/PurposeAndDifferentiators.jsx
import purposeImg from "../assets/purpose.png";

export default function PurposeAndDifferentiators({
  purposeTitle = "Our Purpose at GxPify",
  purposeParagraphs = [],
  diffsTitle = "What Makes GxPify Different",
  differentiators = [],
  background = "#eaf2ff",
  purposeImage = purposeImg,
  purposeImageAlt = "GxP compliance and audit support",
}) {
  return (
    <section className="purpose" style={{ background }}>
      <style>{`
        .purpose .wrap{
          max-width:1200px;
          margin:0 auto;
          padding:72px 24px;
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:48px;
          position:relative;
          align-items:stretch;
          box-sizing:border-box;
        }

        .purpose .divider{
          position:absolute;
          left:50%;
          top:0;
          bottom:0;
          width:1px;
          background:#d5e4ff;
          transform:translateX(-0.5px);
        }

        .purpose h3{
          font-size:32px;
          color:#142033;
          margin:0 0 12px;
          font-weight:900;
          line-height:1.2;
          letter-spacing:-0.02em;
          font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
        }

        .purpose .bar{
          width:32px;
          height:4px;
          border-radius:2px;
          background:#3b82f6;
          margin:6px 0 18px;
          box-shadow:0 12px 32px rgba(59,130,246,.3);
        }

        .purpose p{
          color:#30465f;
          line-height:1.9;
          margin:10px 0;
          font-size:18px;
          font-weight:400;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
          max-width:820px;
        }

        .purpose-col{
          display:flex;
          flex-direction:column;
          gap:16px;
          min-height:0;
        }

        .purpose-text{
          max-width:820px;
        }

        .purpose-figure{
          margin:0;
          transform:none;
          width:100%;
          flex:1 1 auto;
          min-height:220px;
          max-height:560px;
          border-radius:18px;
          overflow:hidden;
          position:relative;
          box-shadow:0 18px 44px rgba(2,6,23,.14),
                     0 6px 16px rgba(2,6,23,.08);
          background:#eef5ff;
        }

        .purpose-figure img{
          position:absolute;
          inset:0;
          width:100%;
          height:100%;
          object-fit:cover;
          display:block;
          transition:transform .25s ease, filter .25s ease;
        }

        .purpose-figure:hover img{
          transform:scale(1.03);
          filter:saturate(1.06);
        }

        .diff-list{
          padding-left:16px;
        }

        .diff-item{
          display:grid;
          grid-template-columns:88px 1fr;
          align-items:start;
          gap:20px;
          padding:20px 0;
          border-bottom:1px solid #dbe7ff;
        }

        .diff-num{
          font-weight:800;
          font-size:64px;
          line-height:1;
          color:transparent;
          -webkit-text-stroke:2px #89aafc;
          text-stroke:2px #89aafc;
          font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
          letter-spacing:-0.02em;
        }

        .diff-title{
          margin:0 0 6px;
          font-weight:800;
          font-size:20px;
          color:#142033;
          line-height:1.3;
          font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
          letter-spacing:-0.02em;
        }

        .diff-desc{
          margin:0;
          color:#3a5470;
          line-height:1.8;
          max-width:720px;
          font-size:15px;
          font-weight:400;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        @media (max-width:900px){
          .purpose .wrap{
            grid-template-columns:1fr;
          }
          .purpose .divider{
            display:none;
          }
          .purpose-figure{
            max-height:420px;
            border-radius:16px;
            box-shadow:
              0 40px 100px rgba(0,0,0,.2),
              0 10px 24px rgba(0,0,0,.1),
              0 2px 4px rgba(0,0,0,.04);
          }
        }

        @media (max-width:768px){
          .purpose .wrap{
            padding:48px 16px 40px;
            gap:32px;
          }

          .purpose h3{
            font-size:28px;
            line-height:1.2;
            font-weight:700;
            color:#142033;
            margin:0 0 10px;
            font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
            letter-spacing:-0.02em;
            text-align:left;
          }

          .purpose p{
            font-size:0.95rem;
            line-height:1.55;
            color:#2a2f3a;
            margin:0 0 1rem 0;
            font-weight:400;
            font-family: Georgia, Cambria, "Times New Roman", Times, serif;
          }

          .diff-item{
            grid-template-columns:1fr;
            gap:12px;
            padding:20px 0;
          }

          .diff-num{
            font-size:40px;
            line-height:1;
            -webkit-text-stroke:2px #89aafc;
            text-stroke:2px #89aafc;
            color:transparent;
            font-weight:800;
            font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
            letter-spacing:-0.02em;
          }

          .diff-title{
            font-size:18px;
            line-height:1.3;
            font-weight:700;
            margin:0 0 4px;
            color:#142033;
            font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
            letter-spacing:-0.02em;
          }

          .diff-desc{
            font-size:0.9rem;
            line-height:1.55;
            color:#3a5470;
            font-weight:400;
            font-family: Georgia, Cambria, "Times New Roman", Times, serif;
          }
        }

        @media (max-width:480px){
          .purpose h3{
            font-size:24px;
            line-height:1.24;
          }

          .purpose p{
            font-size:0.9rem;
            line-height:1.5;
          }

          .diff-num{
            font-size:36px;
            line-height:1.1;
          }

          .diff-title{
            font-size:16px;
            line-height:1.3;
          }

          .diff-desc{
            font-size:0.9rem;
            line-height:1.5;
          }
        }
      `}</style>

      <div className="wrap">
        <div className="divider" aria-hidden="true" />

        <div className="purpose-col">
          <div className="purpose-text">
            <h3>{purposeTitle}</h3>
            <div className="bar" />
            {(purposeParagraphs.length
              ? purposeParagraphs
              : [
                  "At GxPify, our purpose is to help life sciences organizations deliver safer outcomes through strong GxP compliance, inspection readiness, and quality-driven execution.",
                  "We support pharmaceutical, biotechnology, and medical device teams across GCP, GLP, GVP, and GDP—strengthening systems, reducing compliance risk, and protecting patient safety and data integrity.",
                  "From proactive audits and gap assessments to remediation and quality system improvements, we bring clarity, confidence, and measurable progress across the product lifecycle.",
                ]
            ).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <figure className="purpose-figure">
            <img src={purposeImage} alt={purposeImageAlt} loading="lazy" />
          </figure>
        </div>

        <div className="diff-list">
          <h3>{diffsTitle}</h3>
          <div className="bar" />
          {(differentiators.length
            ? differentiators
            : [
                {
                  num: "01",
                  title: "Independent, Risk-Based Audits",
                  desc:
                    "Objective GxP audits and gap assessments aligned to global expectations—focused on what matters most for inspection readiness and quality.",
                },
                {
                  num: "02",
                  title: "Inspection Readiness & Remediation",
                  desc:
                    "Practical support to prepare teams, strengthen documentation, and close observations with clear CAPA plans and sustainable improvements.",
                },
                {
                  num: "03",
                  title: "Life Sciences Expertise Across GxP",
                  desc:
                    "Cross-functional expertise spanning GCP, GLP, GVP, and GDP—helping sponsors, CROs, labs, and manufacturers maintain compliance end-to-end.",
                },
              ]
          ).map((d, i) => (
            <div className="diff-item" key={i}>
              <div className="diff-num">{d.num}</div>
              <div>
                <p className="diff-title">{d.title}</p>
                <p className="diff-desc">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
