import React, { useEffect, useMemo, useRef } from "react";

export default function TestimonialSection() {
  const trackRef = useRef(null);

  const items = useMemo(
    () => [
      {
        title: "Reliable Staffing",
        stars: "★★★★★",
        text:
          "Working with GxPify transformed our approach to staffing. They took the time to understand our needs and delivered exceptional candidates.",
        name: "Chris Bricker",
        role: "CEO & Founder",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      },
      {
        title: "Top Talent",
        stars: "★★★★★",
        text:
          "GxPify stands out in staffing and placements with their commitment to quality and personalized service. They provided us with highly skilled professionals who exceeded our expectations.",
        name: "Pawan Sharma",
        role: "Senior Manager",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
      },
      {
        title: "Excellent Compliance Support",
        stars: "★★★★★",
        text:
          "Their compliance expertise improved our documentation quality and inspection readiness. The team was responsive, precise, and consistently dependable.",
        name: "Ananya Rao",
        role: "Quality Lead",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      },
      {
        title: "Smooth Project Delivery",
        stars: "★★★★★",
        text:
          "From kickoff to delivery, everything was structured and transparent. We saw faster turnaround times and better stakeholder confidence across the board.",
        name: "David Nguyen",
        role: "Program Manager",
        avatar: "https://randomuser.me/api/portraits/men/76.jpg",
      },
    ],
    []
  );

  // ✅ Auto-scroll: 2 cards at a time (desktop), 1 card at a time (mobile)
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    let raf = 0;
    let intervalId = 0;

    const getStep = () => {
      // Step equals "page width" = what’s visible (2 cards desktop, 1 mobile)
      return el.clientWidth;
    };

    const tick = () => {
      const step = getStep();
      const maxScroll = el.scrollWidth - el.clientWidth;
      const next = el.scrollLeft + step;

      if (next >= maxScroll - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollTo({ left: next, behavior: "smooth" });
      }
    };

    intervalId = window.setInterval(() => {
      raf = window.requestAnimationFrame(tick);
    }, 3200);

    // pause on hover
    const pause = () => window.clearInterval(intervalId);
    const resume = () => {
      window.clearInterval(intervalId);
      intervalId = window.setInterval(() => {
        raf = window.requestAnimationFrame(tick);
      }, 3200);
    };

    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(intervalId);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
    };
  }, []);

  return (
    <section className="testimonial-wrap">
      <style>{`
        .testimonial-wrap {
          background: #f7f7fb;
          padding: 80px 20px;
          font-family: "Times New Roman", Times, serif;
        }

        .testimonial-inner {
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }

        .testimonial-subtitle {
          color:  #5AA4FF;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 1px;
          margin-bottom: 12px;
        }

        .testimonial-title {
          font-size: 40px;
          font-weight: 700;
          color: #0a146e;
          margin-bottom: 40px;
        }

        /* ✅ Horizontal track (auto-scroll), shows 2 at a time desktop */
        .testimonial-track {
          max-width: 1200px;
          margin: 0 auto;
          overflow: hidden; /* no manual scrollbars */
        }

        .testimonial-row {
          display: flex;
          gap: 40px;
          overflow: hidden;
          scroll-snap-type: x mandatory;
          user-select: none;
        }

        .testimonial-card {
          background: #ffffff;
          padding: 36px 40px;
          border-radius: 6px;
          text-align: left;
          flex: 0 0 calc((100% - 40px) / 2); /* ✅ 2 cards */
          scroll-snap-align: start;
          box-shadow: 0 10px 30px rgba(0,0,0,0.06);
        }

        .testimonial-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 18px;
        }

        .testimonial-avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #eaeaea;
        }

        .testimonial-heading {
          font-size: 20px;
          font-weight: 700;
          color: #0a146e;
        }

        .testimonial-stars {
          color: #f4b400;
          font-size: 14px;
          margin-left: 8px;
        }

        .testimonial-text {
          font-size: 16px;
          line-height: 1.7;
          color: #333333;
          margin-bottom: 28px;
        }

        .testimonial-footer {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .testimonial-quote {
          font-size: 46px;
          color: #0a146e;
          line-height: 1;
        }

        .testimonial-name {
          font-size: 18px;
          font-weight: 700;
          color: #0a146e;
        }

        .testimonial-role {
          font-size: 14px;
          color: #555555;
        }

        /* ✅ Mobile: 1 card visible */
        @media (max-width: 900px) {
          .testimonial-title {
            font-size: 32px;
          }
          .testimonial-row {
            gap: 16px;
          }
          .testimonial-card {
            flex: 0 0 100%;
            padding: 24px 22px;
          }
          .testimonial-heading { font-size: 18px; }
          .testimonial-text { font-size: 15px; }
        }
      `}</style>

      <div className="testimonial-inner">
        <div className="testimonial-subtitle">ABOUT GxPify</div>
        <h2 className="testimonial-title">What Our Clients Say About Us</h2>

        <div className="testimonial-track">
          <div className="testimonial-row" ref={trackRef}>
            {items.map((t, i) => (
              <div className="testimonial-card" key={i}>
                <div className="testimonial-header">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="testimonial-avatar"
                  />
                  <div>
                    <div className="testimonial-heading">
                      “ {t.title} ”
                      <span className="testimonial-stars">{t.stars}</span>
                    </div>
                  </div>
                </div>

                <p className="testimonial-text">{t.text}</p>

                <div className="testimonial-footer">
                  <div className="testimonial-quote">❝❝</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
