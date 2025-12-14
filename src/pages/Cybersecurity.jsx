import React from "react";
import { useNavigate } from "react-router-dom";
import cyberBg from "../assets/cybersecurity.png";

// React icons for core services + checkmark
import {
  FaShieldAlt,
  FaBug,
  FaMobileAlt,
  FaNetworkWired,
  FaCloud,
  FaClipboardCheck,
  FaCheck,
} from "react-icons/fa";

/* ================================
   INTRO PITCH (REFERENCE COMPONENT)
   ================================ */

export function IntroPitch({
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
           INTRO PITCH SECTION (scoped to .cybersecurity-page)
           ========================================= */

        .cybersecurity-page .introPitch-section {
          background:
            radial-gradient(
              circle at 20% 20%,
              rgba(255,255,255,0.75) 0%,
              rgba(255,255,255,0) 60%
            ),
            #f6f8fb;
          padding: 3rem 1.5rem 4rem;
          color: #1a1a1a;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        .cybersecurity-page .introPitch-shell {
          max-width: 1300px;
          margin: 0 auto;
        }

        .cybersecurity-page .introPitch-grid {
          display: grid;
          grid-template-columns: minmax(300px, 1fr) minmax(320px, 480px);
          column-gap: 3rem;
          row-gap: 2rem;
          align-items: start;
        }

        .cybersecurity-page .introPitch-left {
          order: 1;
          max-width: 720px;
        }

        .cybersecurity-page .introPitch-heading {
          margin: 0 0 2rem 0;
          line-height: 1.15;
          font-weight: 700;
          font-size: clamp(2rem, 3vw, 3rem);
          letter-spacing: -0.02em;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        .cybersecurity-page .introPitch-heading-line {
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

        .cybersecurity-page .introPitch-body {
          max-width: 650px;
          font-size: 1rem;
          line-height: 1.6;
          color: #2a2a2a;
          font-weight: 400;
          margin-bottom: 2rem;
        }

        .cybersecurity-page .introPitch-body p {
          margin: 0 0 1rem 0;
          color: #2a2a2a;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        .cybersecurity-page .introPitch-cta {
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

        .cybersecurity-page .introPitch-cta:hover {
          background-color: #003c89;
          color: #fff;
          box-shadow:
            0 36px 90px rgba(0,0,0,.12),
            0 8px 20px rgba(0,0,0,.08);
        }

        .cybersecurity-page .introPitch-right {
          order: 2;
          display: flex;
          justify-content: flex-start;
          align-items: flex-start;
        }

        .cybersecurity-page .introPitch-mediaCard {
          position: relative;
          border-radius: 8px;
          background: #ffffff;
          border: 1px solid rgba(0,0,0,0.06);
          box-shadow:
            0 60px 120px rgba(0,0,0,.18),
            0 16px 32px rgba(0,0,0,.08),
            0 2px 4px rgba(0,0,0,.03);
          overflow: hidden;
          width: 480px;
          max-width: 100%;
          height: 360px;
        }

        .cybersecurity-page .introPitch-mediaCard img {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          border-radius: 8px;
        }

        .cybersecurity-page .introPitch-mobileMedia {
          display: none;
          width: 100%;
          max-width: 100%;
          margin: 0 0 1.5rem 0;
        }

        .cybersecurity-page .introPitch-mobileCard {
          position: relative;
          width: 100%;
          height: 300px;
          border-radius: 8px;
          background: #ffffff;
          border: 1px solid rgba(0,0,0,0.06);
          box-shadow:
            0 40px 100px rgba(0,0,0,.2),
            0 10px 24px rgba(0,0,0,.1),
            0 2px 4px rgba(0,0,0,.04);
          overflow: hidden;
        }

        .cybersecurity-page .introPitch-mobileCard img {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          border-radius: 8px;
        }

        /* ============ RESPONSIVE BREAKPOINTS ============ */

        @media (max-width: 1024px) {
          .cybersecurity-page .introPitch-grid {
            grid-template-columns: minmax(0,1fr) minmax(0,1fr);
            column-gap: 2rem;
          }

          .cybersecurity-page .introPitch-heading {
            font-size: clamp(2rem, 3vw, 2.5rem);
            line-height: 1.15;
          }

          .cybersecurity-page .introPitch-mediaCard {
            height: 320px;
          }
        }

        @media (max-width: 768px) {
          .cybersecurity-page .introPitch-section {
            padding: 2.5rem 1rem 3rem;
          }

          .cybersecurity-page .introPitch-grid {
            grid-template-columns: 1fr;
            row-gap: 2rem;
          }

          .cybersecurity-page .introPitch-right {
            display: none;
          }

          .cybersecurity-page .introPitch-left {
            order: 1;
            max-width: 100%;
          }

          .cybersecurity-page .introPitch-heading {
            font-size: 1.9rem;
            line-height: 1.2;
            margin-bottom: 1.5rem;
            text-align: left;
          }

          .cybersecurity-page .introPitch-mobileMedia {
            display: block;
          }

          .cybersecurity-page .introPitch-body {
            font-size: 0.95rem;
            line-height: 1.55;
            margin-bottom: 1.5rem;
            color: #2a2f3a;
            text-align: left;
          }

          .cybersecurity-page .introPitch-cta {
            font-size: 0.9rem;
            padding: 0.8rem 1rem;
            border-radius: 6px;
          }
        }

        @media (max-width: 480px) {
          .cybersecurity-page .introPitch-heading {
            font-size: 1.7rem;
            line-height: 1.22;
          }

          .cybersecurity-page .introPitch-body {
            font-size: 0.9rem;
            line-height: 1.5;
          }

          .cybersecurity-page .introPitch-mobileCard {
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

/* ================================
   CYBERSECURITY PAGE USING INTRO PITCH
   ================================ */

export default function Cybersecurity() {
  const navigate = useNavigate();

  const services = [
    {
      icon: <FaShieldAlt />,
      title: "Vulnerability Assessment (VA)",
      desc: "Identify potential weaknesses across your network, applications, and systems through structured scanning, analysis, and reporting.",
    },
    {
      icon: <FaBug />,
      title: "Penetration Testing (PT)",
      desc: "Simulate real-world cyberattacks to evaluate how your defenses hold up — and discover exactly where to strengthen them.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Web & Mobile Application Security",
      desc: "Secure your business-critical applications with in-depth manual and automated testing for OWASP Top 10 and emerging threats.",
    },
    {
      icon: <FaNetworkWired />,
      title: "Network & Infrastructure Security Testing",
      desc: "Comprehensive internal and external assessments that safeguard your cloud, servers, firewalls, and network endpoints.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Security Assessments",
      desc: "Ensure your cloud deployments on AWS, Azure, or GCP are configured securely and compliant with best practices.",
    },
    {
      icon: <FaClipboardCheck />,
      title: "Compliance & Risk Assessment",
      desc: "Align with industry standards such as ISO 27001, SOC 2, HIPAA, and GDPR through actionable security audits and policy reviews.",
    },
  ];

  const whyItems = [
    {
      strong: "Certified Security Experts",
      text: "CEH | OSCP | CISSP | CompTIA Security+",
    },
    {
      strong: "Tailored Testing Methodologies",
      text: "Aligned with industry frameworks such as OWASP, NIST, and MITRE ATT&CK.",
    },
    {
      strong: "Comprehensive Reporting",
      text: "Detailed risk analysis and remediation guidance.",
    },
    {
      strong: "Confidential, Reliable, and Transparent Engagements",
      text: "Built on integrity, trust, and open communication.",
    },
    {
      strong: "Proactive Defense",
      text: "Staying ahead of evolving cyber threats.",
    },
  ];

  return (
    <div className="cybersecurity-page">
      {/* HERO SECTION USING INTRO PITCH */}
      <IntroPitch
        imgSrc={cyberBg}
        imgAlt="Cybersecurity Shield"
        titleTop="Securing the Digital Future"
        titleBottom="Cybersecurity | VAPT & Penetration Testing Experts"
        paragraphs={[
          "In an era where cyber threats evolve faster than ever, Midasis Technologies LLC stands as your trusted security partner — protecting your digital assets, data, and reputation.",
          "Our team of certified security professionals delivers end-to-end Vulnerability Assessment and Penetration Testing (VAPT) services designed to identify, analyze, and eliminate security risks before they can be exploited.",
        ]}
        ctaHref="/contact"
        ctaLabel="Get in Touch"
      />

      {/* REST OF THE PAGE */}
      <section className="cyber-page">
        <style>{`
          /* ========== CYBERSECURITY PAGE (scoped to .cybersecurity-page) ========== */

          .cybersecurity-page {
            --navy-main: #003c89;
            --navy-dark: #002e5c;
          }

          .cybersecurity-page .cyber-page {
            background: #ffffff;
            color: #000000;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 0 20px 80px;
            box-sizing: border-box;
          }

          .cybersecurity-page .cyber-btn {
            background-color: var(--navy-main);
            color: #fff;
            border: none;
            padding: 12px 22px;
            font-weight: 600;
            font-size: 1rem;
            border-radius: 6px;
            cursor: pointer;
            transition: background 0.3s ease, transform 0.2s ease;
          }

          .cybersecurity-page .cyber-btn:hover {
            background-color: var(--navy-dark);
            transform: translateY(-1px);
          }

          .cybersecurity-page .cyber-services {
            margin-top: 48px;
            max-width: 1100px;
            width: 100%;
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
            padding: 40px;
            box-sizing: border-box;
          }

          .cybersecurity-page .cyber-services h3 {
            font-size: 1.8rem;
            color: #000;
            margin-bottom: 30px;
            font-weight: 700;
          }

          .cybersecurity-page .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
            gap: 24px 40px;
          }

          .cybersecurity-page .service-card {
            display: flex;
            align-items: flex-start;
            gap: 18px;
          }

          .cybersecurity-page .service-icon {
            width: 44px;
            height: 44px;
            min-width: 44px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--navy-main), var(--navy-dark));
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            font-size: 20px;
            box-shadow: 0 4px 10px rgba(0, 60, 137, 0.35);
          }

          .cybersecurity-page .service-text h4 {
            font-size: 1.05rem;
            color: #000;
            margin: 0 0 4px 0;
            font-weight: 600;
          }

          .cybersecurity-page .service-text p {
            font-size: 0.95rem;
            color: #333;
            line-height: 1.6;
            margin: 0;
          }

          .cybersecurity-page .cyber-whychoose {
            margin-top: 40px;
            max-width: 1100px;
            width: 100%;
          }

          .cybersecurity-page .cyber-whychoose h3 {
            font-size: 1.7rem;
            font-weight: 700;
            color: #000;
            margin-bottom: 12px;
          }

          .cybersecurity-page .why-list {
            list-style: none;
            margin: 0;
            padding: 0;
          }

          .cybersecurity-page .why-item {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            font-size: 0.98rem;
            color: #222;
            line-height: 1.6;
            padding: 6px 0;
          }

          .cybersecurity-page .why-check {
            margin-top: 2px;
            color: var(--navy-main);
            font-size: 1rem;
            flex-shrink: 0;
          }

          .cybersecurity-page .why-text-line {
            flex: 1;
          }

          .cybersecurity-page .why-text-line strong {
            font-weight: 600;
            color: #000;
          }

          .cybersecurity-page .cyber-cta {
            margin-top: 48px;
            max-width: 1100px;
            width: 100%;
            background: linear-gradient(135deg, var(--navy-dark), var(--navy-main));
            color: #ffffff;
            padding: 40px 30px;
            border-radius: 14px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
            text-align: center;
            box-sizing: border-box;
          }

          .cybersecurity-page .cyber-cta h2 {
            font-size: 1.8rem;
            font-weight: 700;
            margin-bottom: 12px;
          }

          .cybersecurity-page .cyber-cta p {
            font-size: 1rem;
            line-height: 1.6;
            margin-bottom: 10px;
          }

          .cybersecurity-page .cyber-cta-sub {
            margin-bottom: 20px;
            font-weight: 500;
          }

          .cybersecurity-page .cyber-cta .cyber-btn {
            background: #ffffff;
            color: var(--navy-main);
            padding: 12px 26px;
            border-radius: 999px;
            font-weight: 700;
          }

          .cybersecurity-page .cyber-cta .cyber-btn:hover {
            background: #eef3ff;
            color: var(--navy-dark);
          }

          @media (max-width: 900px) {
            .cybersecurity-page .cyber-page {
              padding: 0 20px 72px;
            }

            .cybersecurity-page .cyber-services {
              padding: 28px 20px;
            }

            .cybersecurity-page .services-grid {
              grid-template-columns: 1fr;
            }

            .cybersecurity-page .cyber-whychoose h3 {
              font-size: 1.5rem;
            }

            .cybersecurity-page .why-item {
              font-size: 0.95rem;
            }

            .cybersecurity-page .cyber-cta {
              padding: 32px 20px;
            }

            .cybersecurity-page .cyber-cta h2 {
              font-size: 1.6rem;
            }
          }

          @media (max-width: 480px) {
            .cybersecurity-page .cyber-page {
              padding: 0 16px 64px;
            }

            .cybersecurity-page .cyber-services {
              padding: 24px 16px;
            }

            .cybersecurity-page .cyber-cta {
              padding: 28px 16px;
            }

            .cybersecurity-page .cyber-cta h2 {
              font-size: 1.4rem;
            }
          }
        `}</style>

        {/* OUR CORE SERVICES */}
        <div className="cyber-services">
          <h3>Our Core Services</h3>
          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className="service-card">
                <div className="service-icon">{s.icon}</div>
                <div className="service-text">
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WHY CHOOSE MIDASIS */}
        <div className="cyber-whychoose">
          <h3>Why Choose Midasis?</h3>
          <ul className="why-list">
            {whyItems.map((item, i) => (
              <li key={i} className="why-item">
                <span className="why-check">
                  <FaCheck />
                </span>
                <span className="why-text-line">
                  <strong>{item.strong}</strong>
                  {item.text ? " — " + item.text : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA STRIP AT THE BOTTOM */}
        <div className="cyber-cta">
          <h2>Secure. Strengthen. Succeed.</h2>
          <p>
            At Midasis Technologies LLC, we don’t just find vulnerabilities — we
            help you build resilience. Let our experts safeguard your systems so
            you can focus on growing your business confidently.
          </p>
          <p className="cyber-cta-sub">
            Get in touch today to schedule your VAPT assessment or penetration
            test.
          </p>
          <button
            className="cyber-btn"
            onClick={() => navigate("/contact")}
          >
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
}
