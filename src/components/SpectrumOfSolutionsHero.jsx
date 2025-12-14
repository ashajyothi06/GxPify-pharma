import React, { useMemo, useState } from "react";
import HERO1 from "../assets/hero11.jpg";
import HERO2 from "../assets/hero22.png";
import HERO3 from "../assets/hero33.png";

export default function SpectrumOfSolutionsHero({
  id = "ssc-spectrum",
  headerOffset = 86,

  // ✅ IMPORTANT: initialKey must match one of the keys below
  initialKey = "quality",

  images = {
    // You can keep your existing images mapping
    aTop: HERO3,
    aBot: HERO1, // Audits
    qTop: HERO2,
    qBot: HERO3, // Quality
    rTop: HERO1,
    rBot: HERO2, // Regulatory
  },
}) {
  const items = useMemo(
    () => [
      {
        key: "audits",
        title: "GxP Audits",
        blurb:
          "Stay inspection-ready with expert GMP, GDP, GCP, GLP, and GVP audits designed to identify gaps, reduce risk, and strengthen compliance across your operations.",
        cta: "Explore Audits →",
        color: "#2D8CB4",
        arcColor: "#2D8CB4",
        topImg: images.aTop,
        botImg: images.aBot,
      },
      {
        key: "quality",
        title: "Quality & Compliance",
        blurb:
          "Elevate your quality systems through CAPA support, SOP excellence, QMS optimization, and end-to-end compliance guidance for pharma, biotech, and medical devices.",
        cta: "View Quality Services →",
        color: "#1F66F2",
        arcColor: "#1F66F2",
        topImg: images.qTop,
        botImg: images.qBot,
      },
      {
        key: "regulatory",
        title: "Regulatory & Validation",
        blurb:
          "Accelerate approvals and ensure lifecycle compliance with validation, CSV support, regulatory documentation, and readiness strategies aligned to global expectations.",
        cta: "See Regulatory Support →",
        color: "#0B2B60",
        arcColor: "#0B2B60",
        topImg: images.rTop,
        botImg: images.rBot,
      },
    ],
    [images]
  );

  const indexByKey = useMemo(
    () => Object.fromEntries(items.map((it, i) => [it.key, i])),
    [items]
  );

  // ✅ Safe initial active index (never undefined)
  const [activeIdx, setActiveIdx] = useState(() => indexByKey[initialKey] ?? 1);

  // ✅ Safe active item fallback (prevents "Cannot read properties of undefined")
  const active = items[activeIdx] ?? items[0];

  const mobileWrapStyle = {
    "--glowColor": (active?.color || "#1F66F2") + "33",
  };

  return (
    <section
      id={id}
      className="spectrumOfSolutionsHero-wrap"
      style={{ scrollMarginTop: headerOffset + 12 }}
    >
      <style>{`
/* ==========================================================
   BASE WRAPPER / TYPO (scoped)
   ========================================================== */
.spectrumOfSolutionsHero-wrap {
  width: 100%;
  overflow: hidden;
  margin-top: 0;
  padding: 16px 0 32px;
  background: #eaf2ff;
  color: #0b1a2f;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}
.spectrumOfSolutionsHero-container {
  box-sizing: border-box;
  max-width: 1280px;
  margin: 0 auto;
  padding-inline: clamp(12px, 3vw, 24px);
}
.spectrumOfSolutionsHero-grid {
  display: grid;
  grid-template-columns: minmax(380px, 520px) 1fr;
  column-gap: clamp(20px, 3vw, 40px);
  align-items: start;
}

/* ==========================================================
   LEFT: GAUGE
   ========================================================== */
.spectrumOfSolutionsHero-left {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: center;
}
.spectrumOfSolutionsHero-gaugeWrapper {
  position: relative;
  width: 100%;
  max-width: 520px;
  aspect-ratio: 1/1;
}
.spectrumOfSolutionsHero-gaugeWrapper svg {
  width: 100%;
  height: 100%;
  display: block;
}

/* center heading */
.spectrumOfSolutionsHero-center {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-left: 8%;
  text-align: left;
  z-index: 1;
  pointer-events: none;
}
.spectrumOfSolutionsHero-center h3 {
  margin: 0;
  color: #0B2B60;
  font: 900 clamp(22px,2.3vw,32px)/1.12 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  letter-spacing: .2px;
  text-transform: uppercase;
}

/* labels hugging the arc */
.spectrumOfSolutionsHero-labels {
  position: absolute;
  inset: 0;
  z-index: 2;
}
.spectrumOfSolutionsHero-label {
  appearance: none;
  background: none;
  border: 0;
  margin: 0;
  padding: 0;
  position: absolute;
  cursor: pointer;
  white-space: nowrap;
  font: 800 15px/1.15 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  color: #B8BCC3;
  transition: .18s ease;
  text-align: left;
}
.spectrumOfSolutionsHero-label:hover {
  transform: translateY(-1px);
}
.spectrumOfSolutionsHero-label.spectrumOfSolutionsHero-active {
  color: #0b1a2f;
}
.spectrumOfSolutionsHero-label[data-k="audits"] {
  top: 15%;
  left: 40%;
}
.spectrumOfSolutionsHero-label[data-k="quality"] {
  top: 48%;
  left: 65%;
}
.spectrumOfSolutionsHero-label[data-k="regulatory"] {
  bottom: 15%;
  left: 40%;
}

/* ==========================================================
   RIGHT (DESKTOP/TABLET ≥600px): IMAGE GRID + CARD
   ========================================================== */
.spectrumOfSolutionsHero-right {
  --imgW: 320px;
  --cardW: 400px;

  display: grid;
  grid-template-columns: var(--imgW) minmax(340px, var(--cardW));
  grid-template-areas:
    "topimg card"
    "botimg card";
  column-gap: 24px;
  row-gap: 20px;
  align-items: stretch;
  justify-items: start;
}
.spectrumOfSolutionsHero-topimg,
.spectrumOfSolutionsHero-botimg {
  width: var(--imgW);
  height: 220px;
  overflow: hidden;
  box-shadow: 0 12px 28px rgba(0,0,0,.10);
  background: #000;
}
.spectrumOfSolutionsHero-topimg {
  grid-area: topimg;
  border-radius: 100px 0 0 0;
}
.spectrumOfSolutionsHero-botimg {
  grid-area: botimg;
  border-radius: 0 0 0 100px;
}
.spectrumOfSolutionsHero-topimg img,
.spectrumOfSolutionsHero-botimg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transform: scale(1);
  transition: transform .45s cubic-bezier(.22,.61,.36,1);
}
.spectrumOfSolutionsHero-topimg:hover img,
.spectrumOfSolutionsHero-botimg:hover img {
  transform: scale(1.05);
}
.spectrumOfSolutionsHero-card {
  grid-area: card;
  color: #fff;
  background: #1F66F2;
  padding: 20px 22px 22px;
  min-height: 240px;
  width: 100%;
  max-width: var(--cardW);
  border-radius: 0 100px 0 0;
  box-shadow: 0 18px 48px rgba(0,0,0,.10);
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.spectrumOfSolutionsHero-card h4 {
  margin: 0 0 8px 0;
  font: 700 17px/1.25 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  color: #fff;
}
.spectrumOfSolutionsHero-card p {
  margin: 6px 0 0 0;
  font: 400 15px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  color: #fff;
}
.spectrumOfSolutionsHero-card a {
  display: inline-block;
  margin-top: 12px;
  color: #fff;
  font: 800 15px/1.2 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  text-decoration: none;
}
.spectrumOfSolutionsHero-card a:hover {
  text-decoration: underline;
}

/* ==========================================================
   MOBILE CARD (≤600px): GLASS CONTENT + 2 THUMB IMAGES
   ========================================================== */
.spectrumOfSolutionsHero-mobileCardWrap {
  display: none;
}
.spectrumOfSolutionsHero-mobileCardOuter {
  border-radius: 24px;
  padding: 16px;
  box-shadow: 0 24px 60px rgba(0,0,0,.18);
  display: grid;
  row-gap: 16px;
  background: radial-gradient(
    circle at 20% 20%,
    rgba(255,255,255,.6) 0%,
    rgba(255,255,255,0) 60%
  );
  position: relative;
  overflow: hidden;
}

/* glow behind card uses --glowColor */
.spectrumOfSolutionsHero-mobileGlow {
  position: absolute;
  inset: 0;
  border-radius: 24px;
  background: var(--glowColor, rgba(31,102,242,.15));
  filter: blur(40px);
  opacity: .6;
  z-index: 0;
}

/* GLASS BODY (text content) */
.spectrumOfSolutionsHero-mobileBody {
  position: relative;
  z-index: 1;
  background: rgba(255,255,255,.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 20px;
  padding: 16px 16px 14px;
  box-shadow: 0 16px 40px rgba(0,0,0,.12);
  color: #0b1a2f;
}
.spectrumOfSolutionsHero-mobileBody h4 {
  margin: 0 0 8px 0;
  font: 700 16px/1.25 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  color: #0b1a2f;
}
.spectrumOfSolutionsHero-mobileBody p {
  margin: 0;
  font: 400 14px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  color: #1a2337;
}
.spectrumOfSolutionsHero-mobileCTA {
  margin-top: 12px;
  font: 700 14px/1.3 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  color: #0b1a2f;
  text-decoration: none;
  display: inline-block;
  background: #fff;
  border-radius: 12px;
  padding: 10px 14px;
  box-shadow: 0 10px 30px rgba(0,0,0,.08);
}
.spectrumOfSolutionsHero-mobileCTA:active {
  transform: scale(.98);
}

/* two supporting images row */
.spectrumOfSolutionsHero-mobileThumbRow {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 12px;
}
.spectrumOfSolutionsHero-mobileThumb {
  flex: 1;
  min-width: 0;
  border-radius: 16px;
  overflow: hidden;
  background: #000;
  box-shadow: 0 16px 36px rgba(0,0,0,.3);
  aspect-ratio: 16 / 10;
}
.spectrumOfSolutionsHero-mobileThumb img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

/* ==========================================================
   RESPONSIVE BREAKPOINTS
   ========================================================== */
@media (max-width: 1024px) {
  .spectrumOfSolutionsHero-grid {
    grid-template-columns: 1fr;
    row-gap: 32px;
  }

  .spectrumOfSolutionsHero-left {
    order: 1;
    display: flex;
    justify-content: center;
  }

  .spectrumOfSolutionsHero-right {
    order: 2;
    justify-items: center;
    grid-template-columns: minmax(0, 480px);
    grid-template-areas:
      "topimg"
      "card"
      "botimg";
  }

  .spectrumOfSolutionsHero-topimg,
  .spectrumOfSolutionsHero-botimg,
  .spectrumOfSolutionsHero-card {
    width: 100%;
    max-width: 480px;
  }

  .spectrumOfSolutionsHero-topimg,
  .spectrumOfSolutionsHero-botimg {
    height: auto;
    aspect-ratio: 4 / 3;
    border-radius: 20px;
  }

  .spectrumOfSolutionsHero-card {
    border-radius: 20px;
    min-height: unset;
    text-align: left;
  }

  .spectrumOfSolutionsHero-gaugeWrapper {
    max-width: 420px;
  }
  .spectrumOfSolutionsHero-center {
    padding-left: 6%;
  }
  .spectrumOfSolutionsHero-center h3 {
    font-size: clamp(20px, 2vw, 28px);
    line-height: 1.2;
  }

  .spectrumOfSolutionsHero-label {
    font-size: 14px;
  }
  .spectrumOfSolutionsHero-label[data-k="audits"] {
    top: 18%;
    left: 38%;
  }
  .spectrumOfSolutionsHero-label[data-k="quality"] {
    top: 50%;
    left: 60%;
  }
  .spectrumOfSolutionsHero-label[data-k="regulatory"] {
    bottom: 18%;
    left: 38%;
  }
}

@media (max-width: 600px) {
  .spectrumOfSolutionsHero-wrap {
    margin-top: 0;
    padding: 12px 0 24px;
  }

  .spectrumOfSolutionsHero-container {
    padding-inline: 16px;
  }

  .spectrumOfSolutionsHero-gaugeWrapper {
    max-width: 320px;
  }

  .spectrumOfSolutionsHero-center {
    padding-left: 6%;
    justify-content: flex-start;
    text-align: left;
  }
  .spectrumOfSolutionsHero-center h3 {
    font-size: 18px;
    line-height: 1.25;
    text-align: left;
  }

  .spectrumOfSolutionsHero-label {
    font-size: 12px;
    line-height: 1.2;
    color: #4a5568;
    text-align: left;
  }
  .spectrumOfSolutionsHero-label.spectrumOfSolutionsHero-active {
    color: #0b1a2f;
  }

  .spectrumOfSolutionsHero-label[data-k="audits"] {
    top: 22%;
    left: 32%;
  }
  .spectrumOfSolutionsHero-label[data-k="quality"] {
    top: 58%;
    left: 58%;
  }
  .spectrumOfSolutionsHero-label[data-k="regulatory"] {
    bottom: 22%;
    left: 32%;
  }

  .spectrumOfSolutionsHero-right {
    display: none;
  }

  .spectrumOfSolutionsHero-mobileCardWrap {
    display: block;
    order: 2;
  }
}

@media (max-width: 400px) {
  .spectrumOfSolutionsHero-gaugeWrapper {
    max-width: 280px;
  }
  .spectrumOfSolutionsHero-center h3 {
    font-size: 16px;
  }
  .spectrumOfSolutionsHero-label {
    font-size: 11px;
  }
}
      `}</style>

      <div className="spectrumOfSolutionsHero-container">
        <div className="spectrumOfSolutionsHero-grid">
          {/* LEFT: Gauge + heading + labels */}
          <div className="spectrumOfSolutionsHero-left">
            <div className="spectrumOfSolutionsHero-gaugeWrapper">
              <RightSemiArcSmooth
                activeIdx={activeIdx}
                colors={items.map((i) => i.arcColor)}
                onHover={(i) => setActiveIdx(i)}
              />

              <div className="spectrumOfSolutionsHero-center">
                <h3>
                  SPECTRUM OF
                  <br />
                  SOLUTIONS
                </h3>
              </div>

              <div className="spectrumOfSolutionsHero-labels">
                <button
                  type="button"
                  className={
                    "spectrumOfSolutionsHero-label " +
                    (active.key === "audits"
                      ? "spectrumOfSolutionsHero-active"
                      : "")
                  }
                  data-k="audits"
                  onMouseEnter={() => setActiveIdx(indexByKey["audits"])}
                  onClick={() => setActiveIdx(indexByKey["audits"])}
                >
                  GxP Audits {active.key === "audits" ? "»" : ""}
                </button>

                <button
                  type="button"
                  className={
                    "spectrumOfSolutionsHero-label " +
                    (active.key === "quality"
                      ? "spectrumOfSolutionsHero-active"
                      : "")
                  }
                  data-k="quality"
                  onMouseEnter={() => setActiveIdx(indexByKey["quality"])}
                  onClick={() => setActiveIdx(indexByKey["quality"])}
                >
                  Quality & Compliance {active.key === "quality" ? "»" : ""}
                </button>

                <button
                  type="button"
                  className={
                    "spectrumOfSolutionsHero-label " +
                    (active.key === "regulatory"
                      ? "spectrumOfSolutionsHero-active"
                      : "")
                  }
                  data-k="regulatory"
                  onMouseEnter={() => setActiveIdx(indexByKey["regulatory"])}
                  onClick={() => setActiveIdx(indexByKey["regulatory"])}
                >
                  Regulatory & Validation {active.key === "regulatory" ? "»" : ""}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT (desktop / tablet ≥600px) */}
          <div className="spectrumOfSolutionsHero-right">
            <div className="spectrumOfSolutionsHero-topimg">
              <img src={active.topImg} alt="" />
            </div>

            <div className="spectrumOfSolutionsHero-botimg">
              <img src={active.botImg} alt="" />
            </div>

            <div
              className="spectrumOfSolutionsHero-card"
              style={{ background: active.color }}
            >
              <h4>{active.title}</h4>
              <p>{active.blurb}</p>
              <a href="#">{active.cta}</a>
            </div>
          </div>

          {/* MOBILE CARD (≤600px only) */}
          <div
            className="spectrumOfSolutionsHero-mobileCardWrap"
            style={mobileWrapStyle}
          >
            <div className="spectrumOfSolutionsHero-mobileCardOuter">
              <div className="spectrumOfSolutionsHero-mobileGlow" />

              <div className="spectrumOfSolutionsHero-mobileBody">
                <h4>{active.title}</h4>
                <p>{active.blurb}</p>
                <a className="spectrumOfSolutionsHero-mobileCTA" href="#">
                  {active.cta}
                </a>
              </div>

              <div className="spectrumOfSolutionsHero-mobileThumbRow">
                <div className="spectrumOfSolutionsHero-mobileThumb">
                  <img src={active.topImg} alt="" />
                </div>
                <div className="spectrumOfSolutionsHero-mobileThumb">
                  <img src={active.botImg} alt="" />
                </div>
              </div>
            </div>
          </div>
          {/* END MOBILE CARD */}
        </div>
      </div>
    </section>
  );
}

export function RightSemiArcSmooth({ activeIdx, onHover, colors }) {
  const R = 260;
  const W = 22;
  const PAD = Math.ceil(W / 2) + 2;
  const SIZE = 2 * (R + PAD);
  const cx = R + PAD;
  const cy = R + PAD;

  const d =
    "M " +
    cx +
    " " +
    (cy - R) +
    " A " +
    R +
    " " +
    R +
    " 0 0 1 " +
    cx +
    " " +
    (cy + R);

  const GAP = 0.03;
  const segLen = (1 - GAP * 2) / 3;
  const greys = ["#D2D6DC", "#B7BDC7", "#8B929C"];

  const Seg = ({ start, len, stroke, onEnter }) => (
    <path
      d={d}
      pathLength="1"
      fill="none"
      stroke={stroke}
      strokeWidth={W}
      strokeLinecap="round"
      strokeDasharray={len + " 1"}
      strokeDashoffset={-start}
      style={{ cursor: "pointer", transition: "stroke .18s ease" }}
      onMouseEnter={onEnter}
    />
  );

  return (
    <svg
      viewBox={"0 0 " + SIZE + " " + SIZE}
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      <path
        d={d}
        pathLength="1"
        fill="none"
        stroke="#E6E9EE"
        strokeWidth={W}
        strokeLinecap="round"
      />

      <Seg
        start={0}
        len={segLen}
        stroke={activeIdx === 0 ? colors?.[0] : greys[0]}
        onEnter={() => onHover && onHover(0)}
      />
      <Seg
        start={segLen + GAP}
        len={segLen}
        stroke={activeIdx === 1 ? colors?.[1] : greys[1]}
        onEnter={() => onHover && onHover(1)}
      />
      <Seg
        start={2 * (segLen + GAP)}
        len={segLen}
        stroke={activeIdx === 2 ? colors?.[2] : greys[2]}
        onEnter={() => onHover && onHover(2)}
      />
    </svg>
  );
}
