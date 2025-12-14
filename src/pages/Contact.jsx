import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Navbar from "../components/Navbar";

export default function Contact() {
  // ---------------- State ----------------
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    company: "", // honeypot
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ kind: "", msg: "" }); // "", "ok", "error"
  const [submitting, setSubmitting] = useState(false);

  const formRef = useRef(null);
  const firstErrorRef = useRef(null);

  // ---------------- Helpers ----------------
  const update = useCallback((k, v) => {
    setForm((s) => ({ ...s, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  }, []);

  const subjects = useMemo(
    () => [
      "General",
      "Partnership",
      "Careers",
      "Sales / Pricing",
      "Support",
      "Other",
    ],
    []
  );

  const validate = useCallback(() => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      e.email = "Please enter a valid email address.";
    if (!form.phone.trim()) e.phone = "Please enter your phone number.";
    else if (!/^[\d\s()+\-]{7,}$/.test(form.phone.trim()))
      e.phone = "Please enter a valid phone number.";
    if (!form.subject.trim()) e.subject = "Please choose a subject.";
    if (!form.message.trim() || form.message.trim().length < 10)
      e.message = "Please write a brief message (10+ characters).";
    if (form.company) e.company = "Spam detected.";
    return e;
  }, [form]);

  // focus first invalid field on submit attempt
  useEffect(() => {
    if (!firstErrorRef.current) return;
    firstErrorRef.current.focus();
    firstErrorRef.current = null;
  }, [errors]);

  // Enable deep link: /contact#contact-form
  useEffect(() => {
    if (window?.location?.hash === "#contact-form" && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        const el = formRef.current.querySelector("input, textarea, select");
        el?.focus();
      }, 300);
    }
  }, []);

  // ---------------- Submit ----------------
  const onSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setStatus({ kind: "", msg: "" });

      const eMap = validate();
      setErrors(eMap);

      if (Object.keys(eMap).length) {
        const firstKey = Object.keys(eMap)[0];
        const firstEl =
          formRef.current?.querySelector('[name="' + firstKey + '"]') || null;
        if (firstEl) firstErrorRef.current = firstEl;
        return;
      }

      setSubmitting(true);
      try {
        // fake submit
        await new Promise((r) => setTimeout(r, 900));
        setStatus({
          kind: "ok",
          msg: "Thanks! We’ve received your message. Our team will contact you soon.",
        });
        setForm({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          company: "",
        });
      } catch {
        setStatus({
          kind: "error",
          msg: "Something went wrong while sending. Please try again.",
        });
      } finally {
        setSubmitting(false);
      }
    },
    [validate]
  );

  return (
    <div id="contact-page">
      <style>{`
        /************************************************************
        CONTACT PAGE SCOPED THEME (Enhanced)
        ************************************************************/

        #contact-page {
          --navH: 64px;

          --container: 1200px;

          --ink: #0b1f34;
          --muted: #5b6b7b;

          --navy: #003c70;
          --navy-700: #002747;

          --border: rgba(0,60,112,0.16);
          --border-soft: rgba(0,60,112,0.08);

          --bg-card: #ffffff;
          --bg-page:
            radial-gradient(
              circle at 12% 0%,
              rgba(255,255,255,0.95) 0%,
              rgba(255,255,255,0) 55%
            ),
            radial-gradient(
              circle at 80% 0%,
              rgba(0,60,112,0.09) 0%,
              rgba(0,60,112,0) 65%
            ),
            #eaf2ff; /* ✅ align with rest of site */

          --radius: 18px;
          --shadow:
            0 24px 60px rgba(11,31,52,0.16),
            0 2px 4px rgba(0,0,0,0.04);

          --btn-border: var(--navy);
          --btn-text: var(--navy);
          --btn-hover-bg: var(--navy);
          --btn-hover-text: #ffffff;
        }

        #contact-page,
        #contact-page * {
          box-sizing: border-box;
        }

        /* ===== PAGE WRAPPER ===== */
        #contact-page main {
          background: var(--bg-page);
          min-height: auto;
          margin-top: calc(var(--navH) * -1);
          padding-top: var(--navH);
          display: block;
        }

        #contact-page main > section {
          padding-top: clamp(28px, 3vw, 40px);
          padding-bottom: 64px;
        }

        #contact-page .container {
          max-width: var(--container);
          margin: 0 auto;
          padding: 0 24px;
        }

        /* ===== PAGE HEADER ===== */
        #contact-page .contact-header {
          margin: 0 0 28px;
        }

        #contact-page .chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: var(--navy-700);
          background: rgba(0,60,112,0.06);
          border: 1px solid rgba(0,60,112,0.12);
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Inter", Roboto, "Segoe UI", sans-serif;
          margin-bottom: 10px;
        }

        #contact-page .contact-title {
          margin: 0 0 6px;
          font-size: clamp(30px, 3vw, 40px);
          font-weight: 900;
          color: var(--ink);
          letter-spacing: -0.03em;
          font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
        }

        #contact-page .contact-subtitle {
          margin: 0;
          max-width: 54ch;
          color: var(--muted);
          font-size: 15px;
          line-height: 1.6;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        /* ===== SPLIT LAYOUT ===== */
        #contact-page .split {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
          gap: 28px;
          align-items: stretch;
        }
        @media (max-width: 980px) {
          #contact-page .split {
            grid-template-columns: 1fr;
          }
        }

        /* ===== CARD BASE ===== */
        #contact-page .card {
          background: radial-gradient(circle at 0 0, rgba(255,255,255,0.85) 0%, #ffffff 45%);
          border-radius: var(--radius);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          position: relative;
          overflow: hidden;
        }

        #contact-page .card::before {
          content: "";
          position: absolute;
          inset: -60%;
          background:
            radial-gradient(circle at 0 0, rgba(255,255,255,0.8) 0%, transparent 60%),
            radial-gradient(circle at 100% 100%, rgba(0,60,112,0.06) 0%, transparent 55%);
          opacity: 0.9;
          pointer-events: none;
        }

        #contact-page .card-inner {
          position: relative;
          z-index: 1;
        }

        /***********************
         LEFT CARD (INFO PANEL)
        ***********************/
        #contact-page .info {
          padding: clamp(20px, 2.6vw, 30px);
        }

        #contact-page .info h1 {
          font-size: clamp(26px, 2.4vw, 32px);
          margin: 0 0 6px;
          color: var(--ink);
          font-weight: 800;
          letter-spacing: -0.02em;
          font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
        }

        #contact-page .info p {
          margin: 0 0 14px;
          color: var(--muted);
          line-height: 1.6;
          font-size: 15px;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
          max-width: 52ch;
        }

        #contact-page .row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 18px;
        }
        @media (max-width: 560px) {
          #contact-page .row-2 {
            grid-template-columns: 1fr;
          }
        }

        #contact-page .mini {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          padding: 14px 14px 13px;
          border: 1px solid var(--border-soft);
          border-radius: 14px;
          background: linear-gradient(135deg, #ffffff 0%, #f7f9fc 100%);
          box-shadow: 0 16px 36px rgba(0,0,0,0.06);
        }

        #contact-page .ico {
          width: 40px;
          height: 40px;
          border-radius: 14px;
          display: grid;
          place-items: center;
          background: radial-gradient(circle at 30% 0%, rgba(255,255,255,0.9) 0%, rgba(0,60,112,0.15) 70%);
          border: 1px solid rgba(0,60,112,0.2);
          color: var(--navy);
          box-shadow: 0 10px 22px rgba(0,0,0,0.08);
          flex-shrink: 0;
        }

        #contact-page .ico svg {
          width: 20px;
          height: 20px;
          stroke: var(--navy);
        }

        #contact-page .mini h4 {
          margin: 0 0 4px;
          color: var(--navy);
          font-weight: 700;
          font-size: 14px;
          line-height: 1.3;
          font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
          letter-spacing: -0.02em;
        }

        #contact-page .mini p,
        #contact-page .mini a {
          margin: 0;
          color: var(--ink);
          font-size: 13px;
          line-height: 1.4;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
          text-decoration: none;
        }

        #contact-page .mini a:hover {
          text-decoration: underline;
          color: var(--navy);
        }

        /***********************
         RIGHT CARD (FORM)
        ***********************/
        #contact-page .form {
          padding: clamp(20px, 2.6vw, 30px);
        }

        #contact-page .form-title {
          font-size: clamp(22px, 2.2vw, 28px);
          margin: 0 0 4px;
          font-weight: 800;
          color: var(--ink);
          letter-spacing: -0.02em;
          font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
        }

        #contact-page .form-sub {
          margin: 0 0 18px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.5;
          font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        #contact-page .status {
          margin: 0 0 16px;
          padding: 10px 12px;
          border-radius: 12px;
          font-size: 14px;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Inter", Roboto, "Segoe UI", sans-serif;
          font-weight: 500;
        }
        #contact-page .status.ok {
          background: #ecfdf5;
          color: #047857;
          border: 1px solid #a7f3d0;
        }
        #contact-page .status.error {
          background: #fef2f2;
          color: #b91c1c;
          border: 1px solid #fecaca;
        }

        /***********************
         FORM FIELDS
        ***********************/
        #contact-page .grid {
          display: grid;
          gap: 16px;
        }

        #contact-page .cols-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        @media (max-width: 700px) {
          #contact-page .cols-2 {
            grid-template-columns: 1fr;
          }
        }

        #contact-page .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        #contact-page .label {
          font-weight: 600;
          font-size: 13px;
          line-height: 1.3;
          color: var(--ink);
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Inter", Roboto, "Segoe UI", sans-serif;
        }

        #contact-page .input,
        #contact-page .select,
        #contact-page .textarea {
          height: 46px;
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 0 14px;
          font-size: 14px;
          line-height: 1.4;
          color: var(--ink);
          background: #fff;
          transition: box-shadow 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Inter", Roboto, "Segoe UI", sans-serif;
        }

        #contact-page .textarea {
          height: 140px;
          padding: 12px 14px;
          resize: vertical;
        }

        #contact-page .input:focus,
        #contact-page .select:focus,
        #contact-page .textarea:focus {
          outline: none;
          border-color: rgba(0,60,112,0.5);
          box-shadow: 0 0 0 3px rgba(0,60,112,0.16);
          transform: translateY(-0.5px);
        }

        #contact-page .err {
          color: #b91c1c;
          font-size: 12px;
          line-height: 1.3;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Inter", Roboto, "Segoe UI", sans-serif;
        }

        #contact-page .invalid {
          border-color: #fecaca !important;
          background: #fffafa;
        }

        /* honeypot (hidden) */
        #contact-page .hp {
          position: absolute;
          left: -9999px;
          width: 1px;
          height: 1px;
          overflow: hidden;
        }

        /***********************
         BUTTON / ACTIONS
        ***********************/
        #contact-page .actions {
          display: flex;
          justify-content: flex-end;
          margin-top: 8px;
        }

        #contact-page .btn {
          border-radius: 9999px;
          padding: 11px 20px;
          font-weight: 600;
          line-height: 1.3;
          font-size: 14px;
          cursor: pointer;
          min-width: 160px;
          text-align: center;

          background: linear-gradient(135deg, #ffffff 0%, #e7eefb 60%, #d3e1ff 100%);
          border: 1px solid rgba(0,60,112,0.35);
          color: var(--btn-text);
          box-shadow:
            0 16px 28px rgba(0,0,0,0.12),
            0 0 0 1px rgba(255,255,255,0.6) inset;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Inter", Roboto, "Segoe UI", sans-serif;
          transition: all 0.16s ease;
        }

        #contact-page .btn-primary:hover:not([disabled]) {
          background: linear-gradient(135deg, var(--btn-hover-bg) 0%, var(--navy-700) 100%);
          color: var(--btn-hover-text);
          box-shadow: 0 22px 36px rgba(0,60,112,0.35);
          transform: translateY(-1px);
        }

        #contact-page .btn[disabled] {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none !important;
        }

        /***********************
         MOBILE POLISH
        ***********************/
        @media (max-width: 560px) {
          #contact-page .container {
            padding: 0 16px;
          }

          #contact-page .contact-header {
            margin-bottom: 22px;
          }

          #contact-page .contact-title {
            font-size: 26px;
            line-height: 1.22;
          }

          #contact-page .info,
          #contact-page .form {
            padding: 18px 14px 18px;
            border-radius: 14px;
          }

          #contact-page .row-2 {
            gap: 10px;
          }

          #contact-page .mini {
            padding: 12px 12px 11px;
          }

          #contact-page .actions {
            justify-content: center;
          }

          #contact-page .btn {
            width: 100%;
            min-width: 0;
          }
        }
      `}</style>

      <Navbar />

      <main>
        <section>
          <div className="container">
            {/* PAGE HEADER */}
            <header className="contact-header">
              <div className="chip">Contact us</div>
              <h1 className="contact-title">Let’s build what’s next, together.</h1>
              <p className="contact-subtitle">
                Share a bit about what you’re working on. Whether it’s talent, delivery, or strategy,
                we’ll route your note to the right team and respond within one business day.
              </p>
            </header>
          </div>

          <div className="container split">
            {/* ==== LEFT: INFO PANEL ==== */}
            <aside className="card info">
              <div className="card-inner">
                <h1>Talk to our team</h1>
                <p>
                  Prefer email, a quick call, or a scheduled discussion? Choose what works best
                  and we’ll meet you there.
                </p>

                <div className="row-2">
                  <div className="mini">
                    <span className="ico" aria-hidden>
                      {/* mail */}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
                        <path d="m22 8-10 6L2 8" />
                      </svg>
                    </span>
                    <div>
                      <h4>Email</h4>
                      <a href="mailto:hello@midasis.com">hello@midasis.com</a>
                      <p>We usually respond same day</p>
                    </div>
                  </div>

                  <div className="mini">
                    <span className="ico" aria-hidden>
                      {/* phone */}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v2a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h2a2 2 0 0 1 2 1.72c.12.9.31 1.77.57 2.61a2 2 0 0 1-.45 2.11L7.1 9.1a16 16 0 0 0 6 6l.66-1.12a2 2 0 0 1 2.11-.45c.84.26 1.71.45 2.61.57A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <div>
                      <h4>Phone</h4>
                      <p>+1 (555) 555-0199</p>
                      <p>Mon–Fri, 9:00–18:00</p>
                    </div>
                  </div>

                  <div className="mini">
                    <span className="ico" aria-hidden>
                      {/* map pin */}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                    <div>
                      <h4>Address</h4>
                      <p>123 Market Street, Suite 200</p>
                      <p>San Jose, CA 95113</p>
                    </div>
                  </div>

                  <div className="mini">
                    <span className="ico" aria-hidden>
                      {/* brand/link */}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.71" />
                      </svg>
                    </span>
                    <div>
                      <h4>Social</h4>
                      <a
                        href="https://www.linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                      >
                        LinkedIn
                      </a>
                      <p>Follow updates & openings</p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* ==== RIGHT: FORM ==== */}
            <section
              className="card form"
              aria-label="Contact form"
              id="contact-form"
              ref={formRef}
            >
              <div className="card-inner">
                <h2 className="form-title">Send us a message</h2>
                <p className="form-sub">
                  Tell us a bit about your needs and we’ll connect you with the right specialist.
                </p>

                {status.msg ? (
                  <div
                    className={`status ${
                      status.kind === "ok" ? "ok" : "error"
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {status.msg}
                  </div>
                ) : null}

                <form className="grid" onSubmit={onSubmit} noValidate>
                  {/* honeypot */}
                  <label className="hp">
                    Company
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={(e) => update("company", e.target.value)}
                      autoComplete="off"
                      tabIndex={-1}
                    />
                  </label>

                  <div className="cols-2">
                    <div className="field">
                      <label className="label" htmlFor="name">
                        Full name
                      </label>
                      <input
                        id="name"
                        name="name"
                        className={`input ${errors.name ? "invalid" : ""}`}
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        autoComplete="name"
                        required
                      />
                      {errors.name && (
                        <span className="err">{errors.name}</span>
                      )}
                    </div>

                    <div className="field">
                      <label className="label" htmlFor="email">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        className={`input ${errors.email ? "invalid" : ""}`}
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        autoComplete="email"
                        required
                      />
                      {errors.email && (
                        <span className="err">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="cols-2">
                    <div className="field">
                      <label className="label" htmlFor="phone">
                        Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        className={`input ${errors.phone ? "invalid" : ""}`}
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+1 555 555 0199"
                        autoComplete="tel"
                        required
                      />
                      {errors.phone && (
                        <span className="err">{errors.phone}</span>
                      )}
                    </div>

                    <div className="field">
                      <label className="label" htmlFor="subject">
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        className={`select ${errors.subject ? "invalid" : ""}`}
                        value={form.subject}
                        onChange={(e) => update("subject", e.target.value)}
                        required
                      >
                        <option value="">Choose one…</option>
                        {subjects.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.subject && (
                        <span className="err">{errors.subject}</span>
                      )}
                    </div>
                  </div>

                  <div className="field">
                    <label className="label" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      className={`textarea ${
                        errors.message ? "invalid" : ""
                      }`}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder="How can we help?"
                      required
                    />
                    {errors.message && (
                      <span className="err">{errors.message}</span>
                    )}
                  </div>

                  <div className="actions">
                    <button
                      className="btn btn-primary"
                      type="submit"
                      disabled={submitting}
                    >
                      {submitting ? "Sending…" : "Send Message"}
                    </button>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}
