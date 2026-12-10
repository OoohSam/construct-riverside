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

const landingUrl = new URL(window.location.href);
landingUrl.hash = "";

const campaignKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
];

for (const key of campaignKeys) {
  const value = landingUrl.searchParams.get(key);
  if (value) {
    formUrl.searchParams.set(key, value);
  }
}

const referrerName =
  landingUrl.href.length <= 1800
    ? landingUrl.href
    : `${landingUrl.origin}${landingUrl.pathname}`;

formUrl.searchParams.set("referrername", referrerName);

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
        </div>

        <div className="ra-details">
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

          <section id="location" className="landing-location" aria-labelledby="landing-location-title">
            <div className="landing-container">
              <div className="landing-location-heading">
                <div>
                  <p className="landing-eyebrow landing-eyebrow-dark">
                    FIND US IN RIVERSIDE
                  </p>

                  <h2 id="landing-location-title">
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
