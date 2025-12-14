import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "../assets/GxPify.jpeg";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [location.pathname]);

  useEffect(() => {
    setOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const brandNavy = "#003c70";

  return (
    <header className={`midas-navbar ${scrolled ? "nb-header--scrolled" : ""}`}>
      <style>{`
/* =========================
   NAVBAR BASE
========================= */

.midas-navbar {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 1000;
  background: #ffffff;
  transition: box-shadow .3s ease;
  box-shadow: 0 2px 12px rgba(0,0,0,.05);
}

.midas-navbar.nb-header--scrolled {
  box-shadow: 0 4px 18px rgba(0,0,0,.15);
}

.nb-wrap {
  max-width: 1200px;
  margin: auto;
  padding: 0 28px;
}

.nb-bar {
  height: 96px; /* ✅ increased height */
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* =========================
   LOGO
========================= */

.nb-logo {
  height: 96px; /* ✅ matches navbar height */
  object-fit: contain;
}

/* =========================
   DESKTOP NAV
========================= */

.nb-nav {
  display: flex;
  align-items: center;
  gap: 40px;
}

.nb-link {
  color: #0b1f34;
  font-weight: 600;
  font-size: 18px; /* ✅ bigger text */
  padding: 10px 4px; /* ✅ better click area */
  text-decoration: none;
}

.nb-link.active,
.nb-link:hover {
  color: ${brandNavy};
}

/* =========================
   SERVICES DROPDOWN
========================= */

.nb-services {
  position: relative;
}

.nb-dropdown {
  position: absolute;
  top: 120%;
  left: 0;
  min-width: 200px;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 14px 30px rgba(0,0,0,.15);
  padding: 10px 0;
  opacity: 0;
  transform: translateY(8px);
  pointer-events: none;
  transition: opacity .18s ease, transform .18s ease;
  z-index: 2000;
}

.nb-services:hover .nb-dropdown {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.nb-dropdown-link {
  display: block;
  padding: 10px 18px; /* ✅ bigger */
  font-size: 16px;
  color: #0b1f34;
  text-decoration: none;
  font-weight: 500;
}

.nb-dropdown-link:hover {
  background: rgba(0, 60, 112, 0.08);
  color: ${brandNavy};
}

/* =========================
   BURGER
========================= */

.nb-burger {
  display: none;
  font-size: 28px; /* ✅ bigger icon */
  background: none;
  border: none;
  cursor: pointer;
  color: #0b1f34;
}

/* =========================
   MOBILE
========================= */

@media (max-width: 900px) {
  .nb-nav { display: none; }
  .nb-burger { display: block; }
}

.nb-mobile-panel {
  position: fixed;
  inset: 0;
  background: #ffffff;
  padding: 96px 18px 18px; /* ✅ matches navbar height */
  overflow-y: auto;
}

.nb-mobile-links {
  max-width: 360px;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.nb-mobile-link {
  font-size: 18px;
  font-weight: 600;
  color: #0b1f34;
  text-decoration: none;
}

.nb-mobile-services-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nb-mobile-services-arrow {
  background: none;
  border: none;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  color: #0b1f34;
}
      `}</style>

      <div className="nb-wrap">
        <div className="nb-bar">
          <Link to="/" aria-label="Home">
            <img src={Logo} alt="Logo" className="nb-logo" />
          </Link>

          {/* Desktop */}
          <nav className="nb-nav">
            <NavLink className="nb-link" to="/">Home</NavLink>
            <NavLink className="nb-link" to="/about">About</NavLink>

            <div className="nb-services">
              <NavLink className="nb-link" to="/services">Services ▾</NavLink>
              <div className="nb-dropdown">
                <Link className="nb-dropdown-link" to="/services/glp">GLP</Link>
                <Link className="nb-dropdown-link" to="/services/gcp">GCP</Link>
                <Link className="nb-dropdown-link" to="/services/gmp">GMP</Link>
                <Link className="nb-dropdown-link" to="/services/gdp">GDP</Link>
                <Link className="nb-dropdown-link" to="/services/gpvp">GPVP</Link>
              </div>
            </div>

            <NavLink className="nb-link" to="/contact">Contact Us</NavLink>
          </nav>

          {/* Burger */}
          <button
            className="nb-burger"
            onClick={() => {
              setOpen(v => {
                if (v) setMobileServicesOpen(false);
                return !v;
              });
            }}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile */}
        {open && (
          <div className="nb-mobile-panel">
            <div className="nb-mobile-links">
              <NavLink className="nb-mobile-link" to="/">Home</NavLink>
              <NavLink className="nb-mobile-link" to="/about">About</NavLink>

              <div className="nb-mobile-services-row">
                <NavLink className="nb-mobile-link" to="/services">Services</NavLink>
                <button
                  className="nb-mobile-services-arrow"
                  onClick={() => setMobileServicesOpen(v => !v)}
                >
                  {mobileServicesOpen ? "▴" : "▾"}
                </button>
              </div>

              {mobileServicesOpen && (
                <>
                  <NavLink className="nb-mobile-link" to="/services/glp">GLP</NavLink>
                  <NavLink className="nb-mobile-link" to="/services/gcp">GCP</NavLink>
                  <NavLink className="nb-mobile-link" to="/services/gmp">GMP</NavLink>
                  <NavLink className="nb-mobile-link" to="/services/gdp">GDP</NavLink>
                  <NavLink className="nb-mobile-link" to="/services/gpvp">GPVP</NavLink>
                </>
              )}

              <NavLink className="nb-mobile-link" to="/contact">Contact Us</NavLink>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
