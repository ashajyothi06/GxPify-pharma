import React from "react";
import logo from "../assets/GxPify.jpeg";


export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="gxp-footer">
      <style>{`
        .gxp-footer{
          --bg1:#0f2b46;
          --bg2:#071f36;
          --text:#ffffff;
          --muted:rgba(255,255,255,.75);
          --muted2:rgba(255,255,255,.6);
          --line:rgba(255,255,255,.14);

          --accent:#1fd1b6; /* teal-green */
          --pill:rgba(255,255,255,.08);
          --pillBorder:rgba(255,255,255,.14);
          --pillHover:rgba(255,255,255,.12);

          background: radial-gradient(1200px 700px at 20% 0%, #123a5b 0%, var(--bg2) 55%, #061a2e 100%);
          color:var(--text);
          padding:64px 20px 24px;
          font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
        }

        .gxp-wrap{
          max-width:1200px;
          margin:0 auto;
        }

        .gxp-top{
          display:grid;
          grid-template-columns: 1.25fr 1fr .9fr 1.1fr;
          gap:64px;
          align-items:start;
        }

        /* LEFT BRAND */
        .gxp-brand{
          display:flex;
          flex-direction:column;
          gap:16px;
        }

        .gxp-logo{
          width:86px;
          height:86px;
          border-radius:0px;
          background: rgba(255,255,255,.08);
          border:1px solid rgba(255,255,255,.14);
          display:flex;
          align-items:center;
          justify-content:center;
          overflow:hidden;
        }

        .gxp-logo img{
          width:100%;
          height:100%;
          object-fit:contain;
          display:block;
        }

        .gxp-desc{
          margin:0;
          max-width:340px;
          color:var(--muted);
          line-height:1.8;
          font-size:16px;
        }

        /* SOCIAL */
        .gxp-social{
          display:flex;
          gap:14px;
          margin-top:8px;
        }

        .gxp-social a{
          width:44px;
          height:44px;
          border-radius:12px;
          background:var(--pill);
          border:1px solid var(--pillBorder);
          display:flex;
          align-items:center;
          justify-content:center;
          transition: .18s ease;
        }

        .gxp-social a:hover{
          transform: translateY(-2px);
          background:var(--pillHover);
          border-color: rgba(31,209,182,.55);
          box-shadow: 0 10px 28px rgba(0,0,0,.35);
        }

        .gxp-social svg{
          width:18px;
          height:18px;
          fill:#fff;
          opacity:.95;
        }

        /* COLUMNS */
        .gxp-colTitle{
          display:flex;
          align-items:center;
          gap:12px;
          margin:8px 0 18px;
          font-weight:600;
          color: rgba(255,255,255,.85);
          letter-spacing:.2px;
        }

        .gxp-colTitle::before{
          content:"";
          width:4px;
          height:18px;
          border-radius:999px;
          background:var(--accent);
          box-shadow: 0 0 0 4px rgba(31,209,182,.08);
        }

        .gxp-links{
          list-style:none;
          padding:0;
          margin:0;
          display:grid;
          gap:16px;
        }

        .gxp-links a{
          color:rgba(255,255,255,.86);
          text-decoration:none;
          font-size:16px;
          transition:.15s ease;
        }

        .gxp-links a:hover{
          color:#fff;
          text-decoration:underline;
        }

        /* CONTACT */
        .gxp-contact{
          display:grid;
          gap:18px;
        }

        .gxp-contactRow{
          display:flex;
          gap:14px;
          align-items:flex-start;
        }

        .gxp-contactIcon{
          width:44px;
          height:44px;
          border-radius:12px;
          background: rgba(31,209,182,.14);
          border:1px solid rgba(31,209,182,.18);
          display:flex;
          align-items:center;
          justify-content:center;
          flex:0 0 auto;
          box-shadow: 0 10px 24px rgba(0,0,0,.25);
        }

        .gxp-contactIcon svg{
          width:18px;
          height:18px;
          fill: var(--accent);
          opacity: 1;
        }

        .gxp-contactText{
          color:rgba(255,255,255,.92);
          font-size:16px;
          line-height:1.5;
        }

        .gxp-contactText a{
          color:inherit;
          text-decoration:none;
        }
        .gxp-contactText a:hover{
          text-decoration:underline;
        }

        /* DIVIDER + BOTTOM */
        .gxp-divider{
          height:1px;
          background: var(--line);
          margin:40px 0 18px;
        }

        .gxp-bottom{
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:16px;
          flex-wrap:wrap;
          color: rgba(255,255,255,.65);
          font-size:15px;
        }

        .gxp-legal{
          display:flex;
          gap:28px;
          flex-wrap:wrap;
        }

        .gxp-legal a{
          color: rgba(255,255,255,.72);
          text-decoration:none;
          font-size:15px;
          transition:.15s ease;
        }

        .gxp-legal a:hover{
          color:#fff;
          text-decoration:underline;
        }

        /* RESPONSIVE */
        @media (max-width: 980px){
          .gxp-top{
            grid-template-columns: 1fr 1fr;
            gap:40px;
          }
        }

        @media (max-width: 640px){
          .gxp-top{
            grid-template-columns: 1fr;
            gap:34px;
          }
          .gxp-desc{font-size:15px;}
          .gxp-links a, .gxp-contactText{font-size:15px;}
        }
      `}</style>

      <div className="gxp-wrap">
        <div className="gxp-top">
          {/* LEFT: Logo + Description + Social */}
          <div className="gxp-brand">
            {/* ✅ Replace with your logo image */}
            <div className="gxp-logo">
            <img src={logo} alt="GxPify Logo" />

               
            </div>

            <p className="gxp-desc">
              Your trusted partner for GxP audits and compliance services across
              Pharmaceutical, Biotechnology, and Medical Device industries.
            </p>

            <div className="gxp-social" aria-label="social links">
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24">
                  <path d="M4.98 3.5C4.98 5 3.9 6 2.5 6S0 5 0 3.5C0 2 1.08 1 2.48 1s2.5 1 2.5 2.5zM0 8h5v16H0V8zm8 0h4.8v2.2h.1c.7-1.3 2.4-2.6 5-2.6 5.3 0 6.3 3.5 6.3 8V24h-5V16c0-1.9 0-4.3-2.6-4.3-2.6 0-3 2-3 4.1V24H8V8z" />
                </svg>
              </a>

              <a href="#" aria-label="X">
                <svg viewBox="0 0 24 24">
                  <path d="M23.7 24h-4.3L9.1 8.9 0 0h4.3l10.3 10.5L23.7 0H24l-9.4 10.9L24 24z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <div className="gxp-colTitle">Our Services</div>
            <ul className="gxp-links">
              <li><a href="#">GMP Audits</a></li>
              <li><a href="#">GDP Audits</a></li>
              <li><a href="#">GCP Audits</a></li>
              <li><a href="#">GLP Audits</a></li>
              <li><a href="#">GPVP Audits</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <div className="gxp-colTitle">Quick Links</div>
            <ul className="gxp-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Services</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <div className="gxp-colTitle">Contact Us</div>

            <div className="gxp-contact">
              <div className="gxp-contactRow">
                <div className="gxp-contactIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <div className="gxp-contactText">
                  <a href="mailto:info@gxpify.com">info@gxpify.com</a>
                </div>
              </div>

              <div className="gxp-contactRow">
                <div className="gxp-contactIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6.6 10.8c1.7 3.2 3.9 5.4 7.2 7.2l2.4-2.4c.3-.3.8-.4 1.2-.3 1 .3 2 .5 3 .5.7 0 1.2.5 1.2 1.2V21c0 .7-.5 1.2-1.2 1.2C10.7 22.2 1.8 13.3 1.8 3c0-.7.5-1.2 1.2-1.2H5c.7 0 1.2.5 1.2 1.2 0 1 .2 2 .5 3 .1.4 0 .8-.3 1.2L6.6 10.8z" />
                  </svg>
                </div>
                <div className="gxp-contactText">
                  <a href="tel:+15551234567">+1 (555) 123-4567</a>
                </div>
              </div>

              <div className="gxp-contactRow">
                <div className="gxp-contactIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2C7.6 2 4 5.6 4 10c0 5.2 7 12 8 12s8-6.8 8-12c0-4.4-3.6-8-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
                  </svg>
                </div>
                <div className="gxp-contactText">
                  Global Headquarters
                  <br />
                  New York, NY
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="gxp-divider" />

        <div className="gxp-bottom">
          <div>© {year} GxPify – Audits & Compliance. All rights reserved.</div>
          <div className="gxp-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
