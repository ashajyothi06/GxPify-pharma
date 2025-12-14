import React from "react";
import HERO_BG from "../../assets/gcp-image.png"; // ✅ GCP hero bg
import GCP_AUDITS_IMG from "../../assets/GLP-hero.jpg";
import GCP_second from"../../assets/hero11.jpg";// ✅ section 4 image (change if needed)

export default function GCPService() {
  const whyMattersCards = [
    {
      title: "Data Rejection",
      text:
        "Non-compliant study data may be rejected by regulatory authorities, invalidating years of research investment.",
    },
    {
      title: "Subject Safety",
      text:
        "Protocol deviations and inadequate oversight can put trial participants at risk of harm.",
    },
    {
      title: "Approval Delays",
      text:
        "GCP deficiencies can significantly delay drug approval timelines and market access.",
    },
    {
      title: "Criminal Liability",
      text:
        "Serious GCP violations involving fraud or subject harm can result in criminal prosecution.",
    },
  ];

  const auditTypes = [
    {
      title: "FULL CLINICAL TRIAL AUDITS",
      text:
        "In-depth assessment of clinical trial sites to ensure compliance with GCP guidelines and regulatory standards.",
    },
    {
      title: "CRO AUDITS",
      text:
        "Comprehensive assessments of Contract Research Organizations (CROs) managing trials on behalf of sponsors to ensure they adhere to all necessary regulations and standards.",
    },
    {
      title: "CRO QUALIFICATION AUDITS",
      text:
        "Detailed audits to qualify and select the most suitable CROs for your clinical trials, ensuring they possess the necessary compliance and capabilities to conduct high-quality research.",
    },
    {
      title: "SYSTEM AUDITS",
      text:
        "Review of systems and processes used in clinical trials, such as electronic data capture (EDC) systems, quality management systems (QMS), and trial master file (TMF) system. Verification of system validation, data security, and compliance with regulatory requirements.",
    },
    {
      title: "INVESTIGATOR SITE AUDITS",
      text:
        "Evaluation of the compliance of investigator sites with GCP guidelines, protocols, and regulatory requirements. Review of site facilities, documentation, informed consent process, and data integrity.",
    },
    {
      title: "MOCK INSPECTIONS",
      text:
        "Preparation and training for upcoming inspections. Practice inspections to simulate real scenarios, ensuring that teams are well-prepared. Assistance and coordination during actual inspections to facilitate a smooth process.",
    },
    {
      title: "DOCUMENT AUDITS",
      text:
        "Detailed review of various critical documents to ensure compliance. This includes checking protocols, case report forms, informed consent forms, investigator handbooks, clinical study reports, and safety update reports throughout the development process.",
    },
    {
      title: "VENDOR AUDITS",
      text:
        "Inspection of third-party vendors providing services such as data management, laboratory analysis, or equipment which provide the assurance that vendors adhere to GCP and relevant regulatory standards.",
    },
    {
      title: "QUALITY ASSURANCE (QA) AUDITS",
      text:
        "Comprehensive assessment of the overall quality assurance framework within an organization. Evaluation of QA processes, SOPs, and adherence to quality standards.",
    },
    {
      title: "FOR-CAUSE AUDITS",
      text:
        "Targeted audits initiated in response to specific concerns or issues identified during a clinical trial are conducted by the experts to ensure issues are identified and rectified. Focused investigation to address and resolve identified problems.",
    },
    {
      title: "ROUTINE AUDITS",
      text:
        "Regularly scheduled audits to ensure ongoing compliance with GCP and regulatory requirements. Continuous monitoring and improvement of clinical trial processes and practices.",
    },
    {
      title: "CONSULTANCY SERVICES",
      text:
        "Expert support in developing Standard Operating Procedures (SOPs) tailored to the specific needs. Thorough evaluations of Quality Management System (QMS) to identify areas for improvement and ensure adherence to industry standards. Keeping informed about the latest developments and changes in regulations.",
    },
  ];

  return (
    <div id="gcp-service-page">
      <style>{`
        :root{
          --nav-height: 72px;
          --page-width: 1200px;

          --ink: #0b1f34;
          --muted: #516071;
          --accent: #0ea5a4;
          --accent2: #0b4a7a;
          --soft: #f6f8fb;

          --dark: #071a33;
          --dark2: #0b2346;
          --cardDark: rgba(255,255,255,0.06);
          --cardDarkBorder: rgba(255,255,255,0.10);
        }

        #gcp-service-page, #gcp-service-page * { box-sizing: border-box; }
        #gcp-service-page { width: 100%; overflow-x: hidden; }

        /* HERO */
        #gcp-service-page .gmp-hero{
          position: relative;
          min-height: 70vh;
          margin-top: 0;
          padding-top: calc(var(--nav-height) + 40px);
          padding-bottom: 80px;
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          color: #fff;
          overflow: hidden;
        }

        #gcp-service-page .gmp-hero::before{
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

        #gcp-service-page .gmp-hero-inner{
          position:relative;
          z-index:1;
          max-width:var(--page-width);
          width:100%;
          margin:0 auto;
          padding:0 48px;
        }

        #gcp-service-page .gmp-hero-title{
          margin:0 0 24px;
          font-size:clamp(40px, 5vw, 64px);
          font-weight:600;
          letter-spacing:0.02em;
          line-height:1.1;
        }

        #gcp-service-page .gmp-hero-text{
          max-width:640px;
          font-size:18px;
          line-height:1.7;
          color:#f4f7fb;
          margin:0 0 16px;
        }

        /* SECTION 2 (Coverage) */
        #gcp-service-page .coverage{
          background: #ffffff;
          padding: 78px 16px;
        }
        #gcp-service-page .coverage-inner{
          max-width: var(--page-width);
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
          gap: 46px;
          align-items: center;
        }
        #gcp-service-page .coverage-kicker{
          color: var(--accent);
          font-weight: 700;
          letter-spacing: .12em;
          text-transform: uppercase;
          font-size: 14px;
          margin-bottom: 12px;
        }
        #gcp-service-page .coverage-title{
          margin: 0 0 16px;
          font-size: 44px;
          line-height: 1.1;
          font-weight: 800;
          color: #0b1f34;
        }
        #gcp-service-page .coverage-para{
          margin: 0 0 16px;
          font-size: 17px;
          line-height: 1.8;
          color: var(--muted);
          max-width: 640px;
        }

        /* SECTION 2 RIGHT CIRCLE IMAGE */
        #gcp-service-page .coverage-right{
          display: flex;
          align-items: center;
          justify-content: center;
        }
        #gcp-service-page .coverage-circle{
          width: 360px;
          height: 360px;
          border-radius: 50%;
          overflow: hidden;
          box-shadow: 0 24px 55px rgba(2, 12, 28, 0.18);
          border: 6px solid #ffffff;
          background: #fff;
        }
        #gcp-service-page .coverage-circle img{
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* SECTION 3 (Why it matters) */
        #gcp-service-page .why{
          background: linear-gradient(180deg, var(--dark) 0%, var(--dark2) 100%);
          padding: 86px 16px 96px;
          color: #fff;
        }
        #gcp-service-page .why-inner{
          max-width: var(--page-width);
          margin: 0 auto;
          text-align: center;
        }
        #gcp-service-page .why-kicker{
          color: rgba(14,165,164,0.95);
          font-weight: 800;
          letter-spacing: .14em;
          text-transform: uppercase;
          font-size: 13px;
          margin-bottom: 14px;
        }
        #gcp-service-page .why-title{
          margin: 0 0 14px;
          font-size: clamp(30px, 3.5vw, 54px);
          font-weight: 800;
          line-height: 1.15;
        }
        #gcp-service-page .why-sub{
          margin: 0 auto 44px;
          max-width: 900px;
          font-size: 18px;
          line-height: 1.7;
          color: rgba(255,255,255,0.86);
        }
        #gcp-service-page .why-grid{
          margin-top: 12px;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
          text-align: left;
        }
        #gcp-service-page .why-card{
          background: var(--cardDark);
          border: 1px solid var(--cardDarkBorder);
          border-radius: 14px;
          padding: 22px 22px;
          min-height: 126px;
        }
        #gcp-service-page .why-card h4{
          margin: 0 0 10px;
          font-size: 18px;
          font-weight: 800;
        }
        #gcp-service-page .why-card p{
          margin: 0;
          color: rgba(255,255,255,0.78);
          font-size: 14.5px;
          line-height: 1.6;
        }

        /* SECTION 4 (details) */
        #gcp-service-page .details{
          background: #ffffff;
          padding: 82px 16px;
        }
        #gcp-service-page .details-inner{
          max-width: var(--page-width);
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
          gap: 46px;
          align-items: start;
        }
        #gcp-service-page .details-title{
          margin: 0 0 18px;
          font-size: 34px;
          font-weight: 900;
          color: var(--accent2);
        }
        #gcp-service-page .details-text{
          margin: 0 0 14px;
          font-size: 16px;
          line-height: 1.85;
          color: #22324a;
        }
        #gcp-service-page .details-image{
          width: 100%;
          height: 360px;
          object-fit: cover;
          border-radius: 0;
          box-shadow: 0 24px 55px rgba(2, 12, 28, 0.18);
          display: block;
        }

        /* SECTION 5 (Audit types list) */
        #gcp-service-page .types{
          background: var(--soft);
          padding: 82px 16px 92px;
        }
        #gcp-service-page .types-inner{
          max-width: var(--page-width);
          margin: 0 auto;
        }
        #gcp-service-page .types-title{
          margin: 0 0 10px;
          font-size: 34px;
          font-weight: 900;
          color: #0b1f34;
        }
        #gcp-service-page .types-sub{
          margin: 0 0 28px;
          color: #3b4a63;
          font-size: 16px;
          line-height: 1.7;
          max-width: 920px;
        }
        #gcp-service-page .types-grid{
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }
        #gcp-service-page .type-card{
          background: #fff;
          border: 1px solid rgba(15,23,42,0.08);
          border-radius: 14px;
          padding: 18px 18px;
          box-shadow: 0 14px 30px rgba(15,23,42,0.06);
        }
        #gcp-service-page .type-card h4{
          margin: 0 0 8px;
          font-size: 15px;
          font-weight: 900;
          color: var(--accent2);
          letter-spacing: 0.02em;
        }
        #gcp-service-page .type-card p{
          margin: 0;
          color: #2a3a55;
          font-size: 14.5px;
          line-height: 1.65;
        }
        #gcp-service-page .types-cta{
          margin-top: 28px;
          padding: 18px 18px;
          border-radius: 14px;
          background: rgba(14,165,164,0.08);
          border: 1px solid rgba(14,165,164,0.22);
          color: #0b1f34;
          font-weight: 700;
          line-height: 1.6;
        }

        /* RESPONSIVE */
        @media (max-width: 980px){
          #gcp-service-page .gmp-hero-inner{ padding: 0 24px; }
          #gcp-service-page .coverage-inner,
          #gcp-service-page .details-inner{
            grid-template-columns: 1fr;
          }
          #gcp-service-page .coverage-title{ font-size: 38px; }
          #gcp-service-page .coverage-circle{ width: 300px; height: 300px; }
        }
        @media (max-width: 820px){
          #gcp-service-page .why-grid{ grid-template-columns: 1fr; }
          #gcp-service-page .types-grid{ grid-template-columns: 1fr; }
        }
        @media (max-width: 768px){
          #gcp-service-page .gmp-hero{
            min-height:60vh;
            padding-top:calc(var(--nav-height) + 24px);
            padding-bottom:56px;
          }
          #gcp-service-page .gmp-hero-inner{ padding:0 24px; }
          #gcp-service-page .gmp-hero-title{ font-size: clamp(32px, 7vw, 40px); }
          #gcp-service-page .gmp-hero-text{ font-size:15px; }
        }
        @media (max-width: 640px){
          #gcp-service-page .gmp-hero-inner{ padding:0 16px; }
          #gcp-service-page .coverage-circle{ width: 240px; height: 240px; }
        }
      `}</style>

      {/* HERO */}
      <section
        className="gmp-hero"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      >
        <div className="gmp-hero-inner">
          <h1 className="gmp-hero-title">GCP Audits for Clinical Trial Excellence</h1>

          <p className="gmp-hero-text">
            Protect trial participants and ensure data integrity with our
            comprehensive Good Clinical Practice audit services.
          </p>

          <p className="gmp-hero-text">
            We provide independent, detail-driven audits to support inspection
            readiness, strengthen trial governance, and maintain global regulatory
            compliance.
          </p>
        </div>
      </section>

      {/* SECTION 2 (Coverage) */}
      <section className="coverage">
        <div className="coverage-inner">
          <div>
            <div className="coverage-kicker">COMPREHENSIVE COVERAGE</div>
            <h2 className="coverage-title">What Our GCP Audits Cover</h2>

            <p className="coverage-para">
              Good Clinical Practice (GCP) audits ensure that clinical trials are conducted
              ethically and that the data generated is reliable, accurate, and compliant
              with regulatory requirements. These essential audits protect the rights,
              safety, and well-being of trial participants while verifying the integrity
              of clinical data that will support regulatory submissions.
            </p>

            <p className="coverage-para" style={{ marginBottom: 0 }}>
              Our GCP audits comprehensively evaluate all aspects of clinical trial conduct.
            </p>
          </div>

          <div className="coverage-right">
            <div className="coverage-circle">
              <img src={GCP_second} alt="GCP audit coverage" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 (Why it matters) */}
      <section className="why">
        <div className="why-inner">
          <div className="why-kicker">WHY IT MATTERS</div>
          <h2 className="why-title">Understanding the Compliance Imperative</h2>
          <p className="why-sub">
            GCP compliance is fundamental to the regulatory approval process and ethical
            conduct of clinical research.
          </p>

          <div className="why-grid">
            {whyMattersCards.map((c) => (
              <div className="why-card" key={c.title}>
                <h4>{c.title}</h4>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 (Details) */}
      <section className="details">
        <div className="details-inner">
          <div>
            <h2 className="details-title">GCP (Good Clinical Practice) Audits</h2>

            <p className="details-text">
              Our highly experienced, trained, and competent GCP auditors conduct
              comprehensive GCP auditing services across various therapeutic areas,
              complying with international and national regulations as per the clients’ need.
            </p>

            <p className="details-text">
              Conducting GCP audits can be complex due to the nature of clinical trials and
              the diverse locations of investigator sites; however our expert team is
              proficient in managing cultural diversity encountered and ensuring thorough
              and effective audits.
            </p>

            <p className="details-text">
              Our audits encompass various aspects, including site monitoring, trial management,
              and activities conducted by monitors. Audit reports prepared following the audits
              are an honest representation of whatever has been cited and comprehensive enough
              for clients to have an overview of the audited company.
            </p>

            <p className="details-text" style={{ marginBottom: 0 }}>
              With a global reach and a focus on key regions such as the EU, UK, USA, Asia etc.,
              we are dedicated to providing top-notch GCP auditing services, meeting the highest
              standards of quality and compliance.
            </p>
          </div>

          <div>
            <img
              src={GCP_AUDITS_IMG}
              alt="GCP auditing in clinical research setting"
              className="details-image"
            />
          </div>
        </div>
      </section>

      {/* SECTION 5 (Audit types) */}
      <section className="types">
        <div className="types-inner">
          <h2 className="types-title">GCP Auditing Services We Perform</h2>
          <p className="types-sub">
            Following are different types of GCP Auditing Services we perform, but not limited to:
          </p>

          <div className="types-grid">
            {auditTypes.map((a) => (
              <div className="type-card" key={a.title}>
                <h4>{a.title}</h4>
                <p>{a.text}</p>
              </div>
            ))}
          </div>

          <div className="types-cta">
            SO, what are you waiting for, please contact us now for any of the related support you may need
            and we are happy to help!
          </div>
        </div>
      </section>
    </div>
  );
}
