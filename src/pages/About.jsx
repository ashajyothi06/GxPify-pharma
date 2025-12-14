import { useEffect } from "react";

import PurposeAndDifferentiators from "../components/PurposeAndDifferentiators";
import PeopleCulture from "../components/PeopleCulture";
import aboutImage from "../assets/health.webp";
import AboutHero from "../components/AboutHero"; // ✅ new import
import HERO1 from "../assets/about_image.png";

export default function About() {
  useEffect(() => {}, []);

  return (
    <div className="about_uniquePageShell">
      <style>{`
        /********************************************************
        ABOUT PAGE SCOPED STYLES
        Everything is namespaced with .about_uniquePageShell
        so we don't affect Navbar or Home.
        ********************************************************/

        .about_uniquePageShell {
          --au-brand-navy:#003c70;
          --au-ink:#0a1a2f;
          --au-ink-dark:#142033;
          --au-muted:#5b6b7b;
          --au-bg-page:#f7fbff;
          --au-blue:#3b82f6;

          --au-max-w:1200px;
          --au-pad-x:24px;
          --au-radius-lg:20px;
          --au-border-card:#e9f2ff;
          --au-panel-border:#dbe8ff;
          --au-shadow-card:0 24px 60px rgba(2,6,23,0.08),0 2px 4px rgba(15,23,42,0.04);

          --au-headerH:64px;
          --au-statsOverlap:clamp(40px,8vh,84px);

          background: var(--au-bg-page);
          color: var(--au-ink);
        }

        .about_uniquePageShell .about_unique-container {
          max-width: var(--au-max-w);
          margin: 0 auto;
          padding: 0 var(--au-pad-x);
          box-sizing: border-box;
        }

        /********************************************************
        HERO
        ********************************************************/
        .about_uniquePageShell .about_unique-heroSection {
          background:#fff;
        }

        .about_uniquePageShell .about_unique-hero {
          position:relative;
          min-height:clamp(540px,55vw,720px);
          color:#fff;
          overflow:hidden;

          margin-top:calc(var(--au-headerH) * -2);
          padding-top:var(--au-headerH);

          background:
            radial-gradient(circle at 20% 20%, rgba(0,60,112,0.18) 0%, rgba(0,0,0,0) 60%),
            linear-gradient(90deg, rgba(255,255,255,.9) 0%, rgba(255,255,255,.05) 60%),
            url("heropic.png") center/cover no-repeat;
          box-shadow:0 10px 30px rgba(2,6,23,.06) inset;
        }

        .about_uniquePageShell .about_unique-hero::after{
          content:"";
          position:absolute;
          inset:0;
          pointer-events:none;
          background: radial-gradient(
            circle at 80% 20%,
            rgba(255,255,255,0) 0%,
            rgba(10,26,47,.22) 70%
          );
        }

        .about_uniquePageShell .about_unique-heroInner {
          position:absolute;
          inset:0;
          z-index:1;

          max-width:100%;
          width:100%;
          margin:0;
          padding:0 var(--au-pad-x);
          box-sizing:border-box;

          display:flex;
          align-items:center;
          justify-content:center;
        }

        @media(max-width:780px){
          .about_uniquePageShell .about_unique-heroInner {
            justify-content:center;
          }
        }

        .about_uniquePageShell .about_unique-heroCard {
          background:rgba(255,255,255,0.75);
          backdrop-filter:blur(10px);
          -webkit-backdrop-filter:blur(10px);
          border:1px solid rgba(255,255,255,0.6);
          box-shadow:
            0 30px 80px rgba(2,6,23,0.18),
            0 4px 10px rgba(2,6,23,0.08);

          border-radius:var(--au-radius-lg);
          max-width:520px;
          width:100%;
          padding:24px 24px 28px;
          color:var(--au-ink-dark);
          text-align:left;
          font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
        }

        @media(max-width:780px){
          .about_uniquePageShell .about_unique-heroCard {
            max-width:100%;
            text-align:center;
          }
        }

        .about_uniquePageShell .about_unique-eyebrowRow {
          font-size:13px;
          font-weight:700;
          line-height:1.2;
          letter-spacing:.03em;
          text-transform:uppercase;
          color:var(--au-ink-dark);

          display:flex;
          flex-wrap:wrap;
          gap:10px;
          justify-content:flex-start;
        }
        @media(max-width:780px){
          .about_uniquePageShell .about_unique-eyebrowRow {
            justify-content:center;
          }
        }

        .about_uniquePageShell .about_unique-eyebrowName {
          color:var(--au-ink-dark);
        }
        .about_uniquePageShell .about_unique-eyebrowBar {
          flex-shrink:0;
          width:32px;
          height:3px;
          border-radius:2px;
          background:var(--au-brand-navy);
          box-shadow:0 8px 24px rgba(0,60,112,0.4);
        }

        .about_uniquePageShell .about_unique-heroHeadline {
          margin:14px 0 8px;
          font-size:clamp(28px,2vw,32px);
          line-height:1.2;
          font-weight:900;
          color:var(--au-ink-dark);
          letter-spacing:-0.02em;
          font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
        }

        .about_uniquePageShell .about_unique-heroSubtext {
          margin:0;
          font-size:16px;
          line-height:1.55;
          color:#3a4a5d;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
          font-weight:500;
        }

        /********************************************************
        ABOUT INTRO (TEXT + IMAGE BAND)
        ********************************************************/
        .about_uniquePageShell .about_unique-introSection {
          position:relative;
          z-index:0;
          padding:48px 0 24px;
          background:
            radial-gradient(circle at 15% 10%, rgba(174,203,255,.4) 0%, rgba(255,255,255,0) 60%),
            radial-gradient(circle at 85% 20%, rgba(174,203,255,.22) 0%, rgba(255,255,255,0) 70%),
            #f7fbff;
        }

        .about_uniquePageShell .about_unique-introSection::before {
          content:"";
          position:absolute;
          inset:0;
          background:radial-gradient(
            circle at 50% 0%,
            rgba(255,255,255,0.6) 0%,
            rgba(255,255,255,0) 70%
          );
          pointer-events:none;
          z-index:0;
        }

        .about_uniquePageShell .about_unique-introContent {
          position:relative;
          z-index:1;
          max-width:var(--au-max-w);
          margin:0 auto;
          padding:0 var(--au-pad-x) 12px;
          box-sizing:border-box;

          display:grid;
          grid-template-columns:1fr 520px;
          column-gap:48px;
          row-gap:24px;
          align-items:start;
          grid-template-areas:
            "heading image"
            "body    image";
        }

        .about_uniquePageShell .about_unique-introHeading {
          grid-area:heading;
          font-size:44px;
          font-weight:900;
          margin:0 0 12px;
          color:var(--au-ink-dark);
          line-height:1.15;
          letter-spacing:-0.02em;
          font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
        }

        .about_uniquePageShell .about_unique-illustration {
          grid-area: image;
          width: 100%;
          max-width: 480px;
          height: auto;
          border-radius: 20px;
          box-shadow: 0 24px 60px rgba(2, 6, 23, 0.18);
          object-fit: cover;
          justify-self: center;
          align-self: center;
          margin-top: 0;
          margin-bottom: 0;
        }

        .about_uniquePageShell .about_unique-textBlock {
          grid-area:body;
          max-width:820px;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        .about_uniquePageShell .about_unique-textBlock p {
          margin:14px 0;
          color:#3a4a5d;
          line-height:1.9;
          font-size:18px;
          max-width:820px;
          font-weight:400;
        }

        /********************************************************
        MISSION / VISION (EXACT IMAGE STYLE)
        ********************************************************/
        .about_uniquePageShell .about_unique-mvSection {
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: 0;
        }

        .about_uniquePageShell .about_unique-mvSection::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(32,190,178,0.78) 0%, rgba(60,120,230,0.78) 50%, rgba(170,70,180,0.78) 100%);
          z-index: 1;
        }

        .about_uniquePageShell .about_unique-mvSection::after {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.12), rgba(0,0,0,0) 55%);
          z-index: 2;
          pointer-events: none;
        }

        .about_uniquePageShell .about_unique-mvInner {
          position: relative;
          z-index: 3;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 0;
          min-height: 400px;
          padding: 44px 0;
        }

        .about_uniquePageShell .about_unique-mvCol {
          padding: 22px 42px;
          color: #fff;
          text-align: center;
        }

        .about_uniquePageShell .about_unique-mvDivider {
          width: 1px;
          height: 70%;
          background: rgba(255,255,255,0.55);
          border-radius: 2px;
        }

        .about_uniquePageShell .about_unique-mvIcon {
          width: 44px;
          height: 44px;
          margin: 0 auto 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.95;
        }

        .about_uniquePageShell .about_unique-mvTitle {
          margin: 0 0 14px;
          font-size: clamp(28px, 3vw, 44px);
          line-height: 1.05;
          font-weight: 900;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Inter", Roboto, "Segoe UI", sans-serif;
        }

        .about_uniquePageShell .about_unique-mvText {
          margin: 0 auto;
          max-width: 760px;
          font-size: 15px;
          line-height: 1.85;
          font-weight: 500;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Inter", Roboto, "Segoe UI", sans-serif;
          opacity: 0.98;
        }

        @media (max-width: 900px) {
          .about_uniquePageShell .about_unique-mvInner {
            grid-template-columns: 1fr;
            padding: 36px 0;
          }
          .about_uniquePageShell .about_unique-mvDivider {
            width: 80%;
            height: 1px;
            margin: 10px auto;
          }
          .about_uniquePageShell .about_unique-mvCol {
            padding: 20px 18px;
            text-align: center;
          }
        }

        /********************************************************
        DIFFERENTIATORS WRAPPER
        ********************************************************/
        .about_uniquePageShell .about_unique-diffWrapper {
          background:#eaf2ff;
          padding:4px 0 20px;
        }

        /********************************************************
        RESPONSIVE OVERRIDES FOR MOBILE
        ********************************************************/
        @media(max-width:1100px){
          .about_uniquePageShell .about_unique-introContent {
            grid-template-columns:1fr;
            grid-template-areas:
              "heading"
              "image"
              "body";
            row-gap:28px;
          }

          .about_uniquePageShell .about_unique-introHeading {
            font-size:36px;
          }

          .about_uniquePageShell .about_unique-illustration {
            max-width:100%;
            width:100%;
            height:auto;
          }
        }

        @media(max-width:768px){
          .about_uniquePageShell .about_unique-introSection {
            padding: 2.5rem 1rem 3rem;
          }

          .about_uniquePageShell .about_unique-introHeading {
            font-size:1.9rem;
            line-height:1.2;
            margin-bottom:1.5rem;
            color:#0b1f34;
            font-weight:700;
            font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
            letter-spacing:-0.02em;
            text-align:left;
          }

          .about_uniquePageShell .about_unique-textBlock p {
            font-size:0.95rem;
            line-height:1.55;
            color:#2a2f3a;
            margin:0 0 1rem 0;
            font-weight:400;
          }

          .about_uniquePageShell .about_unique-illustration {
            width:100%;
            max-width:100%;
            height:auto;
            border-radius:8px;
            box-shadow:
              0 40px 100px rgba(0,0,0,.2),
              0 10px 24px rgba(0,0,0,.1),
              0 2px 4px rgba(0,0,0,.04);
            background:#fff;
          }
        }
      `}</style>

      <AboutHero
        bgImage={HERO1}
        title={
          <>
            Your Technology
            <br />
            Partner for Software
            <br />
            Engineering &amp;
            <br />
            Innovation
          </>
        }
        subtitle="Our clients expect disruptive thinking and innovation led solutions from us. And we deliver. Everytime."
      />

      <main>
        {/* INTRO */}
        <section className="about_unique-introSection">
          <div className="about_unique-introContent">
            <h1 className="about_unique-introHeading">Welcome to GxPify</h1>

            <img
              className="about_unique-illustration"
              src={aboutImage}
              alt="About MIDASIS"
              loading="lazy"
            />

            <div className="about_unique-textBlock">
              <p>
                GxPify is a specialized life sciences consulting firm made up of
                highly experienced GxP professionals dedicated to ensuring
                quality, compliance, and regulatory excellence across the
                pharmaceutical, biotechnology, clinical research, and medical
                device sectors.
              </p>

              <p>
                Our consultants bring decades of hands-on experience gained from
                senior roles within global pharmaceutical organizations,
                regulatory bodies, and leading compliance consulting firms. This
                depth of expertise enables us to translate complex regulatory
                requirements into practical, effective solutions—helping
                organizations not only meet compliance expectations but build
                sustainable, inspection-ready quality systems.
              </p>
            </div>
          </div>
        </section>

        {/* ✅ MISSION / VISION (IMAGE FORMAT) */}
        <section
          className="about_unique-mvSection"
          style={{
            backgroundImage: `url(${aboutImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="about_unique-container about_unique-mvInner">
            {/* OUR VISION */}
            <div className="about_unique-mvCol">
              <div className="about_unique-mvIcon" aria-hidden="true">
                {/* Eye icon */}
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                    stroke="white"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.95"
                  />
                  <path
                    d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                    stroke="white"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.95"
                  />
                  <path
                    d="M12 4V2M4.7 6.2 3.3 4.8M19.3 6.2 20.7 4.8"
                    stroke="white"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.9"
                  />
                </svg>
              </div>

              <h2 className="about_unique-mvTitle">OUR VISION</h2>
              <p className="about_unique-mvText">
                To be the most trusted GxP audit partner globally, recognized
                for our integrity, expertise, and commitment to advancing
                compliance standards for patients worldwide.
              </p>
            </div>

            <div className="about_unique-mvDivider" />

            {/* OUR MISSION */}
            <div className="about_unique-mvCol">
              <div className="about_unique-mvIcon" aria-hidden="true">
                {/* Target icon */}
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 21a9 9 0 1 0-9-9"
                    stroke="white"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.95"
                  />
                  <path
                    d="M12 17a5 5 0 1 0-5-5"
                    stroke="white"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.95"
                  />
                  <path
                    d="M12 13a1 1 0 1 0-1-1"
                    stroke="white"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.95"
                  />
                  <path
                    d="M21 3l-6 6"
                    stroke="white"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    opacity="0.95"
                  />
                  <path
                    d="M16 3h5v5"
                    stroke="white"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.95"
                  />
                </svg>
              </div>

              <h2 className="about_unique-mvTitle">OUR MISSION</h2>
              <p className="about_unique-mvText">
                To empower pharmaceutical, biotechnology, and medical device
                organizations with expert audit services and compliance guidance
                that protect patient safety and drive operational excellence.
              </p>
            </div>
          </div>
        </section>

        {/* CULTURE */}
        <PeopleCulture />

        {/* DIFFERENTIATORS */}
        <section className="about_unique-diffWrapper">
          <PurposeAndDifferentiators />
        </section>
      </main>
    </div>
  );
}
