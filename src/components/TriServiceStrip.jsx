import React, { useEffect, useMemo, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

// ✅ replace these with your real icons if you have them
import gmpIcon from "../assets/Talent.png";
import gcpIcon from "../assets/digital.png";
import gpvpIcon from "../assets/cyber.png";
import glpIcon from "../assets/Talent.png";
import gdpIcon from "../assets/cyber.png";
import GLPImg from "../assets/gpvp-2nd.jpg";

export default function TriServiceStrip() {
  const trackRef = useRef(null);
  const navigate = useNavigate();

  // ✅ IMPORTANT: paths must match App.js routes (lowercase)
  const items = useMemo(
    () => [
      {
        title: "GMP Service",
        color: "#3AAFD8",
        image:
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1800&auto=format&fit=crop",
        copy:
          "Good Manufacturing Practice support to strengthen quality systems, batch compliance, documentation discipline, and shop-floor readiness—so your operations stay audit-ready and consistent at scale.",
        icon: gmpIcon,
        path: "/services/gmp",
      },
      {
        title: "GCP Service",
        color: "#0E3552",
        image:
          "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1800&auto=format&fit=crop",
        copy:
          "Good Clinical Practice expertise for clinical operations—protocol compliance, trial documentation, site readiness, and quality oversight to protect data integrity and patient safety end-to-end.",
        icon: gcpIcon,
        path: "/services/gcp",
      },
      {
        title: "GPvP Service",
        color: "#B81E2E",
        image:
          "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1800&auto=format&fit=crop",
        copy:
          "Good Pharmacovigilance Practice support across safety case processing, signal management, SOP governance, and inspection preparedness—helping you maintain robust safety compliance globally.",
        icon: gpvpIcon,
        path: "/services/gpvp",
      },
      {
  title: "GLP Service",
  color: "#2F8F7B",
  image:GLPImg,
  copy:
    "Good Laboratory Practice guidance covering data integrity, lab documentation, equipment qualification, and study compliance—so lab operations remain controlled, traceable, and inspection-ready.",
  icon: glpIcon,
  path: "/services/glp",
},


      {
        title: "GDP Service",
        color: "#6A4BB8",
        image:
          "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1800&auto=format&fit=crop",
        copy:
          "Good Distribution Practice services to reinforce cold-chain integrity, storage/transport controls, deviation handling, and supplier qualification—ensuring quality through the supply chain.",
        icon: gdpIcon,
        path: "/services/gdp",
      },
    ],
    []
  );

  // ✅ Auto-scroll "page-by-page":
  // Desktop -> 3 cards (page width)
  // Tablet  -> 2 cards (page width)
  // Mobile  -> 1 card  (page width)
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    let intervalId = 0;

    const scrollPage = () => {
      const pageWidth = el.clientWidth; // ✅ this equals visible "page"
      const maxScroll = el.scrollWidth - pageWidth;

      if (el.scrollLeft >= maxScroll - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollTo({ left: el.scrollLeft + pageWidth, behavior: "smooth" });
      }
    };

    intervalId = window.setInterval(scrollPage, 3000);

    // pause on hover
    const pause = () => window.clearInterval(intervalId);
    const resume = () => {
      window.clearInterval(intervalId);
      intervalId = window.setInterval(scrollPage, 3000);
    };

    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);

    return () => {
      window.clearInterval(intervalId);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
    };
  }, []);

  return (
    <section className="tri-strip-wrap">
      <style>{`
        .tri-strip-wrap{
          background:#eaf2ff;
          padding: 10px 0 18px;
        }

        /* ✅ no manual scrollbars, no dragging */
        .tri-strip{
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 18px;
          overflow: hidden; /* ✅ locks manual scrolling */
          display: flex;
          gap: 18px;
          scroll-snap-type: x mandatory;
          user-select: none;
        }

        .tri-panel{
          position: relative;
          flex: 0 0 calc((100% - 36px) / 3); /* ✅ 3 visible */
          min-height: 440px;
          color: #fff;
          overflow: hidden;
          isolation: isolate;
          cursor: pointer;
          transform: translateZ(0);
          scroll-snap-align: start;
          border-radius: 0;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .tri-panel:hover{
          transform: translateY(-3px);
          box-shadow: 0 22px 50px rgba(0,0,0,0.30);
        }

        .tri-bg{
          position:absolute;
          inset:0;
          z-index:0;
          background-size:cover;
          background-position:center right;
          transform: scale(1);
          transition: transform 0.65s cubic-bezier(.22,.61,.36,1);
        }

        .tri-panel:hover .tri-bg{
          transform: scale(1.08);
        }

        .tri-overlay{
          position:absolute;
          inset:0;
          z-index:1;
          opacity:0.95;
          border-radius: inherit;
        }

        .tri-content{
          position: relative;
          z-index:2;
          padding: 44px 40px 40px;
          display:grid;
          row-gap: 14px;
        }

        .tri-icon{
          width:56px;
          height:56px;
          display:inline-flex;
          align-items:center;
          justify-content:center;
          border-radius: 12px;
          background: rgba(255,255,255,0.14);
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.18);
        }
        .tri-icon img{
          width:70%;
          height:70%;
          object-fit:contain;
        }

        .tri-title{
          margin:0;
          font: 800 40px/1.15 system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
          color:#fff;
        }

        .tri-copy{
          margin: 6px 0 0 0;
          font: 400 16px/1.7 system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
          color:#fff;
          opacity:0.95;
        }

        .tri-btn{
          display:inline-flex;
          align-items:center;
          justify-content:center;
          margin-top: 18px;
          padding: 12px 18px;
          border-radius: 10px;
          color:#fff;
          text-decoration:none;
          font: 800 13px/1 system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
          background: rgba(255,255,255,0.10);
          border: 2px solid rgba(255,255,255,0.45);
          width: fit-content;
          transition: transform 0.25s ease, background 0.25s ease;
        }

        .tri-btn:hover{
          background: rgba(255,255,255,0.22);
          transform: translateY(-2px);
        }

        .tri-title{
  margin:0;
  font-family: "Times New Roman", Times, serif;
  font-weight: 700;
  font-size: 40px;
  line-height: 1.15;
  color:#fff;
}

.tri-copy{
  margin: 6px 0 0 0;
  font-family: "Times New Roman", Times, serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.7;
  color:#fff;
  opacity:0.95;
}

.tri-btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  margin-top: 18px;
  padding: 12px 18px;
  border-radius: 10px;
  color:#fff;
  text-decoration:none;
  font-family: "Times New Roman", Times, serif;
  font-weight: 700;
  font-size: 13px;
  background: rgba(255,255,255,0.10);
  border: 2px solid rgba(255,255,255,0.45);
  width: fit-content;
  transition: transform 0.25s ease, background 0.25s ease;
}


        /* ✅ Tablet: 2 visible */
        @media (max-width: 1100px){
          .tri-panel{
            flex: 0 0 calc((100% - 18px) / 2);
            min-height: 420px;
            border-radius: 14px;
          }
          .tri-title{ font-size: 34px; }
        }

        /* ✅ Mobile: 1 visible */
        @media (max-width: 700px){
          .tri-strip{
            padding: 0 14px;
            gap: 14px;
          }
          .tri-panel{
            flex: 0 0 100%;
            min-height: 430px;
            border-radius: 16px;
            box-shadow: 0 24px 60px rgba(0,0,0,0.28);
          }
          .tri-bg{
            filter: brightness(0.55) saturate(0.9) blur(2px);
            background-position:center;
            transform: scale(1.05);
          }
          .tri-overlay{
            background: radial-gradient(
              circle at 10% 10%,
              rgba(255,255,255,0.18) 0%,
              rgba(0,0,0,0.4) 60%
            );
            mix-blend-mode: screen;
            opacity: 1;
          }
          .tri-content{
            padding: 20px;
            max-width: 100%;
            backdrop-filter: blur(8px);
            background: rgba(0,0,0,0.28);
            border-radius: 12px;
            margin: 16px;
          }
          .tri-title{
            font-size: 26px;
            line-height: 1.2;
          }
          .tri-copy{
            font-size: 15px;
            line-height: 1.55;
          }
            @media (max-width: 700px){
  .tri-title{
    font-size: 26px;
    line-height: 1.2;
  }

  .tri-copy{
    font-size: 15px;
    line-height: 1.55;
  }
}

        }
      `}</style>

      <div className="tri-strip" ref={trackRef}>
        {items.map((p, i) => {
          const overlay = `linear-gradient(90deg, ${p.color}ee 0%, ${p.color}cc 40%, ${p.color}bb 70%, rgba(0,0,0,0.15) 100%)`;

          return (
            <article
              key={i}
              className="tri-panel"
              onClick={() => navigate(p.path)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") navigate(p.path);
              }}
            >
              <div
                className="tri-bg"
                style={{ backgroundImage: `url(${p.image})` }}
              />
              <div className="tri-overlay" style={{ background: overlay }} />

              <div className="tri-content">
                <div className="tri-icon">
                  <img src={p.icon} alt={`${p.title} icon`} />
                </div>

                <h3 className="tri-title">{p.title}</h3>
                <p className="tri-copy">{p.copy}</p>

                <Link
                  to={p.path}
                  className="tri-btn"
                  style={{ borderColor: p.color }}
                  onClick={(e) => e.stopPropagation()}
                >
                  READ MORE
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
