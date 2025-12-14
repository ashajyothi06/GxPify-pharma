// src/pages/About.jsx
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import PurposeAndDifferentiators from "../components/PurposeAndDifferentiators";
import ImpactNumbers from "../components/ImpactNumbers";
import PeopleCulture from "../components/PeopleCulture";
import OurStory from "../components/OurStory";
import MissionVision from "../components/MissionVision"; // ✅ NEW
import aboutImage from "../assets/about.png";

export default function About() {
  return (
    <div id="about-page">
      <style>{`
        :root{
          --container:1200px; --border:#e9f2ff; --radius:16px;
          --ink:#0a1a2f; --muted:#5b6b7b; --blue:#3b82f6; --inkdark:#142033;
          --overlap: clamp(40px, 8vh, 84px);
        }

        body{ color:var(--ink); background:#f7fbff; }
        .container{ max-width:var(--container); margin:0 auto; padding:0 24px; }

        /* === ABOUT SECTION === */
        .about-wrap { background:#fff; }
        .about-section.container {
          display:grid; grid-template-columns: 1fr 520px; gap:48px; align-items:center;
          padding:48px 24px 12px; position:relative;
        }
        .about-section.container::before{
          content:""; position:absolute; right:-12%; top:6%; width:32vw; height:32vw;
          background: radial-gradient(40% 40% at 50% 50%, rgba(174,203,255,.45), rgba(255,255,255,0));
          filter: blur(30px); z-index:0;
        }
        .about-section > * { position:relative; z-index:1; }

        .about-text h1{ font-size:44px; font-weight:900; margin:0 0 12px; color:var(--inkdark); }
        .about-text p{ margin:14px 0; color:#3a4a5d; line-height:1.9; font-size:18px; max-width:820px; }

        .about-img{
          width:100%; height:auto; border-radius:26px;
          box-shadow:0 24px 60px rgba(2,6,23,.18); object-fit:contain;
        }

        /* === MISSION & VISION (CENTERED) === */
        .mv-wrap {
          background:linear-gradient(180deg,#fefefe,#f4f8ff);
          padding:60px 20px;
          text-align:center;
        }
        .mv-inner {
          max-width:900px;
          margin:0 auto;
        }
        .mv-inner h2 {
          font-size:34px;
          font-weight:900;
          margin-bottom:14px;
          color:var(--inkdark);
        }
        .mv-inner p {
          color:#2a3a4e;
          line-height:1.8;
          font-size:18px;
          margin:0 auto 40px;
          max-width:700px;
        }
        .mv-divider {
          width:60px;
          height:4px;
          border-radius:3px;
          background:var(--blue);
          margin:20px auto;
        }

        /* === PURPOSE SECTION === */
        .purpose{ background:#eaf2ff; padding:4px 0 20px; }
        .purpose .wrap{ max-width:var(--container); margin:0 auto; padding:0 24px 24px; display:grid; grid-template-columns:1fr 1fr; gap:48px; position:relative; }
        .purpose .divider{ position:absolute; left:50%; top:0; bottom:0; width:1px; background:#d5e4ff; transform:translateX(-0.5px); }
        .purpose h3{ font-size:32px; color:var(--inkdark); margin:0 0 12px; font-weight:900; }
        .purpose .bar{ width:32px; height:4px; border-radius:2px; background:var(--blue); margin:6px 0 18px; }
        .purpose p{ color:#30465f; line-height:1.9; margin:10px 0; font-size:18px; }

        @media (max-width:1100px){
          .about-section.container{ grid-template-columns:1fr; gap:28px; }
          .about-text h1{ font-size:36px; }
        }
        @media (max-width:1000px){
          .au-grid{ grid-template-columns:repeat(2,1fr); }
        }
        @media (max-width:560px){
          .au-grid{ grid-template-columns:1fr; }
          .about-text h1{ font-size:28px; }
        }
      `}</style>

      <Navbar />

      <main>
        {/* === ABOUT SECTION === */}
        <section className="about-wrap">
          <div className="container about-section">
            <div className="about-text">
              <h1>MIDASIS</h1>
              <p>
                At MIDASIS, we are passionate about connecting exceptional talent with leading businesses across industries such as finance, retail, hospitality, healthcare, and technology. Our journey began with a simple mission — to redefine recruitment by combining innovation, integrity, and insight.
              </p>
              <p>
                Over the years, our commitment to excellence and a relentless pursuit of results have allowed us to grow rapidly, partnering with over 150 clients and achieving thousands of successful placements. We take pride in our personalized, consultative approach that ensures both organizations and candidates find the perfect fit.
              </p>
            </div>
            <img className="about-img" src={aboutImage} alt="About MIDASIS" loading="lazy" />
          </div>
        </section>

        <OurStory />

        {/* ✅ Centered Mission & Vision */}
        <section className="mv-wrap">
          <div className="mv-inner">
            <h2>Our Mission</h2>
            <div className="mv-divider"></div>
            <p>
              To empower organizations by providing them with top-tier talent that aligns with their goals, culture, and vision — creating lasting success for both employers and professionals.
            </p>

            <h2>Our Vision</h2>
            <div className="mv-divider"></div>
            <p>
              To be a trusted global recruitment partner, fostering growth, innovation, and excellence in every organization we serve while shaping rewarding careers for talented individuals.
            </p>
          </div>
        </section>

        {/* PURPOSE / DIFFERENTIATORS */}
        <section className="purpose">
          <PurposeAndDifferentiators />
        </section>
      </main>

      <ImpactNumbers />
      <PeopleCulture />
      <Footer />
    </div>
  );
}
