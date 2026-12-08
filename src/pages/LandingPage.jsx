import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import "../styles/landing.css";

const ZOHO_FORM_URL =
  "https://forms.zohopublic.com/jncbrotherscompanylimited1/form/Requestpricingavailability/formperma/GhBfQRryle4S7GYs62PGyYdzMSZ3n15bTKwip2LC624";
const ZOHO_FORM_ORIGIN = new URL(ZOHO_FORM_URL).origin;
const ZOHO_FORM_ID = ZOHO_FORM_URL.split("/").pop();

function ZohoEnquiryForm() {
  const iframeRef = useRef(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    const formUrl = new URL(ZOHO_FORM_URL);
    formUrl.searchParams.set("zf_rszfm", "1");

    // Pass the landing page and standard campaign parameters to Zoho.
    const referrer = new URL(window.location.pathname, window.location.origin);
    const query = new URLSearchParams(window.location.search);
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"]) {
      const value = query.get(key);
      if (value) referrer.searchParams.set(key, value);
    }
    formUrl.searchParams.set("referrername", referrer.href.length <= 1800
      ? referrer.href
      : window.location.origin + window.location.pathname);

    const resize = (event) => {
      if (event.origin !== ZOHO_FORM_ORIGIN || event.source !== iframe.contentWindow) return;
      if (typeof event.data !== "string") return;

      const [formId, height, scroll, extra] = event.data.split("|");
      if (extra !== undefined || formId !== ZOHO_FORM_ID || !/^\d+$/.test(height ?? "")) return;

      const pixels = Number(height);
      if (pixels < 1 || pixels > 10000) return;
      iframe.style.height = `${pixels + 15}px`;
      if (scroll !== undefined) iframe.scrollIntoView({ block: "start" });
    };

    window.addEventListener("message", resize);
    if (iframe.src !== formUrl.href) iframe.src = formUrl.href;
    return () => window.removeEventListener("message", resize);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      title="Request pricing and availability"
      width="100%"
      height={1059}
      style={{ display: "block", width: "100%", border: 0, scrollMarginTop: 16 }}
    />
  );
}

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* =========================================================
          MINIMAL LANDING HEADER
      ========================================================= */}
      <header className="landing-header">
        <div className="landing-header-inner">
          <Link
            to="/riverside"
            className="landing-logo"
            aria-label="Riverside Azure"
          >
            <span className="landing-logo-main">RIVERSIDE</span>
            <span className="landing-logo-sub">AZURE</span>
          </Link>

          <a
            href="#lead-form"
            className="landing-header-link"
          >
            ENQUIRE
          </a>
        </div>
      </header>

      {/* =========================================================
          HERO
      ========================================================= */}
      <div>
        <div className="ra-first-view">
          <section className="ra-first-hero" aria-labelledby="ra-first-title">
            <img src="/assets/landing/hero.webp" alt="Riverside Azure residences" fetchPriority="high" />
            <div className="ra-first-copy">
              <p>Riverside Drive · Nairobi</p>
              <h1 id="ra-first-title">Live in <span>Riverside.</span></h1>
              <p>Contemporary 1, 2 and 3-bedroom residences on Riverside Drive, Nairobi.</p>
              <a className="ra-first-cta" href="#lead-form">View pricing &amp; availability <span aria-hidden="true">→</span></a>
            </div>
          </section>

          <section id="lead-form" className="ra-first-enquiry" aria-label="Request pricing and availability">
            <ZohoEnquiryForm />
          </section>
          {/* =========================================================
              INTRODUCTION
          ========================================================= */}
          <section className="landing-intro landing-section">
            <div className="landing-container landing-two-column">
              <div>
                <p className="landing-eyebrow landing-eyebrow-dark">
                  RIVERSIDE AZURE
                </p>

                <h2>
                  Designed for
                  <br />
                  <em>Riverside living.</em>
                </h2>
              </div>

              <div className="landing-intro-copy">
                <p>
                  Riverside Azure brings together considered
                  architecture, generous living spaces and a
                  distinguished Riverside address.
                </p>

                <p>
                  Every residence is designed around the way modern
                  homeowners and investors want to live — with
                  comfort, convenience and long-term value at its
                  centre.
                </p>
              </div>
            </div>
          </section>

        </div>

        <div className="ra-details">
          {/* =========================================================
              PROJECT FACTS
          ========================================================= */}
          <section className="landing-facts">
            <div className="landing-container landing-facts-grid">
              <div className="landing-fact">
                <span>01</span>
                <strong>RIVERSIDE DRIVE</strong>
                <p>Prime Nairobi Address</p>
              </div>

              <div className="landing-fact">
                <span>02</span>
                <strong>1–3 BEDROOMS</strong>
                <p>Contemporary Residences</p>
              </div>

              <div className="landing-fact">
                <span>03</span>
                <strong>20 STOREYS</strong>
                <p>Distinctive Residential Towers</p>
              </div>
            </div>
          </section>

          {/* =========================================================
              RESIDENCES
          ========================================================= */}
          <section className="landing-residences landing-section">
            <div className="landing-container">
              <div className="landing-section-heading">
                <div>
                  <p className="landing-eyebrow landing-eyebrow-dark">
                    THE RESIDENCES
                  </p>

                  <h2>
                    A residence
                    <br />
                    <em>for every ambition.</em>
                  </h2>
                </div>

                <p>
                  Choose a home that fits your lifestyle today while
                  retaining strong long-term appeal.
                </p>
              </div>

              <div className="landing-residence-grid">
                <article className="landing-residence-card">
                  <div className="landing-residence-image">
                    <img
                      src="/assets/landing/unit-1.webp"
                      alt="Riverside Azure one bedroom residence"
                    />
                  </div>

                  <div className="landing-residence-content">
                    <span>01</span>

                    <h3>1 BEDROOM</h3>

                    <p>
                      An intelligently designed residence for
                      contemporary city living.
                    </p>

                    <a href="#lead-form">
                      REQUEST PRICING <span>→</span>
                    </a>
                  </div>
                </article>

                <article className="landing-residence-card">
                  <div className="landing-residence-image">
                    <img
                      src="/assets/landing/unit-2.webp"
                      alt="Riverside Azure two bedroom residence"
                    />
                  </div>

                  <div className="landing-residence-content">
                    <span>02</span>

                    <h3>2 BEDROOM</h3>

                    <p>
                      Generous proportions created for comfortable
                      everyday living and entertaining.
                    </p>

                    <a href="#lead-form">
                      REQUEST PRICING <span>→</span>
                    </a>
                  </div>
                </article>

                <article className="landing-residence-card">
                  <div className="landing-residence-image">
                    <img
                      src="/assets/landing/unit-3.webp"
                      alt="Riverside Azure three bedroom residence"
                    />
                  </div>

                  <div className="landing-residence-content">
                    <span>03</span>

                    <h3>3 BEDROOM</h3>

                    <p>
                      A larger private residence designed for
                      elevated family living.
                    </p>

                    <a href="#lead-form">
                      REQUEST PRICING <span>→</span>
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* =========================================================
              IMAGE / LIFESTYLE SECTION
          ========================================================= */}
          <section className="landing-lifestyle landing-section">
            <div className="landing-container">
              <div className="landing-lifestyle-grid">
                <div className="landing-lifestyle-large">
                  <img
                    src="/assets/landing/lifestyle-1.webp"
                    alt="Riverside Azure lifestyle"
                  />
                </div>

                <div className="landing-lifestyle-copy">
                  <p className="landing-eyebrow">
                    LIFE AT RIVERSIDE AZURE
                  </p>

                  <h2>
                    Space to live.
                    <br />
                    <em>Room to belong.</em>
                  </h2>

                  <p>
                    From the moment you arrive, Riverside Azure is
                    designed to feel considered, calm and connected.
                  </p>

                  <p>
                    Carefully planned interiors and thoughtfully
                    selected amenities create a residential experience
                    that feels both private and effortless.
                  </p>
                </div>

                <div className="landing-lifestyle-small">
                  <img
                    src="/assets/landing/lifestyle-2.webp"
                    alt="Riverside Azure interior"
                  />
                </div>

                <div className="landing-lifestyle-small">
                  <img
                    src="/assets/landing/lifestyle-3.webp"
                    alt="Riverside Azure living space"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              DEVELOPER TRUST
          ========================================================= */}
          <section className="landing-developer">
            <div className="landing-container landing-developer-inner">
              <div>
                <p className="landing-eyebrow">
                  DEVELOPED BY
                </p>

                <h2>JNC BROTHERS &amp; COMPANY LIMITED</h2>
              </div>

              <p>
                A development shaped around quality, thoughtful
                design and lasting value.
              </p>
            </div>
          </section>

          {/* =========================================================
              LOCATION
          ========================================================= */}
          <section className="landing-location">
            <div className="landing-container">
              <div className="landing-location-heading">
                <div>
                  <p className="landing-eyebrow landing-eyebrow-dark">
                    FIND US IN RIVERSIDE
                  </p>

                  <h2>
                    A distinguished
                    <br />
                    <em>Nairobi address.</em>
                  </h2>
                </div>

                <p>
                  25 Riverside Drive
                  <br />
                  Riverside, Nairobi, Kenya
                </p>
              </div>

              <div className="landing-map">
                <iframe
                  title="Riverside Azure location"
                  src="https://www.google.com/maps?q=25%20Riverside%20Drive%2C%20Nairobi%2C%20Kenya&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* =========================================================
          EXISTING SITE FOOTER
      ========================================================= */}
      <Footer />
    </div>
  );
};

export default LandingPage;
