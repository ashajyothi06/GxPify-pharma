import React from "react";
import IntroPitch from "../components/IntroPitch";
import SpectrumOfSolutionsHero from "../components/SpectrumOfSolutionsHero";
import TriServiceStrip from "../components/TriServiceStrip";
import HERO1 from "../assets/home-hero.jpg";
import INTRO from "../assets/circle-img.png";
import EnableBusiness from "../components/EnableBusiness";
import Enable_business_image from "../assets/gpvp-hero1.png";
import PageHero from "../components/PageHero"; // ✅ new import
import SectionCircle from "../components/SectionCircle";
import TestimonialSection from "../components/TestimonialSection";

export default function Homepage() {
  return (
    <div id="home-page">
      <style>{`
        :root {
          --brand-navy: #003c70;
          --brand-ink: #0b1f34;
          --brand-accent: #ff6a00;
          --nav-height: 72px;
          --page-width: 1200px;
        }

        #home-page,
        #home-page * {
          box-sizing: border-box;
        }

        .home-main {
          /* ✅ Solid background to match sections */
          background: #eaf2ff;
        }
      `}</style>

      {/* ✅ Reusable hero component */}
      <PageHero
        bgImage={HERO1}
        title={
          <>
            Empowering Medical
<br />
& Pharmaceutical
<br />
Research Through
<br />
Innovation

          </>
        }
        subtitle="Independent audits, expert consultancy, and regulatory-ready solutions
supporting pharmaceutical and life sciences organisations worldwide.
"
      />

      {/* REST OF PAGE */}
      <main className="home-main">
        <IntroPitch
          imgSrc={INTRO}
          imgAlt="Team collaborating around a table"
          titleTop="Trusted Expertise in GxP Compliance"
titleBottom="Built on quality, integrity, and patient safety"
paragraphs={[
  "GxPify was established by experienced life sciences and regulatory professionals with extensive hands-on expertise across pharmaceutical, biotechnology, and medical device environments. Our team brings practical knowledge gained from real-world GxP operations, audits, and regulatory interactions.",
  
  "We partner with organizations to deliver independent audits, inspection readiness support, and quality system solutions that align with global regulatory expectations, including FDA, EMA, and MHRA requirements.",
  
  "From early-stage biotech companies to established global organizations, GxPify is committed to supporting compliance journeys with integrity, technical excellence, and an unwavering focus on data integrity and patient safety.",
]}

          ctaHref="/about"
          ctaLabel="READ MORE.."
        />

        <SpectrumOfSolutionsHero initialKey="team" headerOffset={72} />
        <TriServiceStrip />

        <EnableBusiness
          imgSrc={Enable_business_image}
          imgAlt="Desk with laptop and notes"
          title="Empowering life sciences through regulatory excellence."

paragraphs={[
  "GxPify is a specialized life sciences consulting and compliance services organization supporting pharmaceutical, biotechnology, and medical device companies across the global regulatory landscape. Built on deep domain expertise and a commitment to quality, we help organizations achieve and sustain GxP compliance throughout the product lifecycle.",
  
  "Our experienced team of auditors, quality professionals, and regulatory specialists brings hands-on expertise across Good Clinical Practice (GCP), Good Laboratory Practice (GLP), Good Pharmacovigilance Practice (GVP), and Good Distribution Practice (GDP). We work closely with sponsors, CROs, laboratories, and manufacturers to deliver pragmatic, risk-based solutions that stand up to regulatory scrutiny.",
  
  
]}

        />
        <SectionCircle/>
        <TestimonialSection/>
      </main>
    </div>
  );
}
