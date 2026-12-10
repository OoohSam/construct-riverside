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

    const pageUrl = new URL(window.location.href);
    const referrer = new URL(pageUrl.pathname, pageUrl.origin);
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"]) {
      const value = pageUrl.searchParams.get(key);
      if (value) {
        formUrl.searchParams.set(key, value);
        referrer.searchParams.set(key, value);
      }
    }
    formUrl.searchParams.set("referrername", referrer.href.length <= 1800
      ? referrer.href
      : referrer.origin + referrer.pathname);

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

const residences = [
  { bedrooms: "1 bedroom", image: "unit-1.webp", description: "A well-planned home for everyday city living." },
  { bedrooms: "2 bedrooms", image: "unit-2.webp", description: "More room to work from home, entertain or welcome guests." },
  { bedrooms: "3 bedrooms", image: "unit-3.webp", description: "Generous living space with room for the whole family." },
];

export default function LandingPage() {
  return (
    <div className="riverside-sales">
      <div className="rs-hero">
        <img className="rs-hero-image" src="/assets/landing/hero.webp" alt="" fetchPriority="high" />
        <header className="rs-shell rs-header">
          <Link className="rs-logo" to="/riverside">
            <img
              src="/models/Riverside-azure-Gold-Logo.png"
              alt="Riverside Azure"
              style={{ display: "block", width: "clamp(100px, 14vw, 168px)", height: "auto", maxHeight: 56, objectFit: "contain" }}
            />
          </Link>
          <nav aria-label="Page navigation">
            <a href="#residences">Residences</a>
            <a href="#location">Location</a>
          </nav>
        </header>
        <div className="rs-shell rs-hero-copy">
          <p className="rs-label">Riverside Drive · Nairobi</p>
          <h1>Come home<br />to Riverside.</h1>
          <p>Explore 1, 2 and 3-bedroom apartments at Riverside Azure.</p>
          <a className="rs-button" href="#lead-form">Get pricing &amp; availability <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <section className="rs-overview" aria-labelledby="rs-overview-title">
        <div className="rs-shell rs-overview-grid">
          <div className="rs-overview-copy">
            <p className="rs-label">Life at Riverside Azure</p>
            <h2 id="rs-overview-title">Make room for the way you live.</h2>
            <p>Start your morning in the gym, unwind by the pool, or spend time together in the children’s play area.</p>
            <img src="/assets/landing/lifestyle-1.webp" alt="Riverside Azure lifestyle render" loading="lazy" />
            <ul className="rs-amenities">
              <li>Swimming pool</li><li>Gym</li><li>Children’s play area</li>
            </ul>
          </div>
          <div id="lead-form" className="rs-form" role="region" aria-label="Enquire about Riverside Azure">
            <ZohoEnquiryForm />
          </div>
        </div>
      </section>

      <section id="residences" className="rs-section" aria-labelledby="rs-residences-title">
        <div className="rs-shell">
          <p className="rs-label">The residences</p>
          <h2 id="rs-residences-title">Find your fit.</h2>
          <div className="rs-cards">
            {residences.map(({ bedrooms, image, description }) => (
              <article className="rs-card" key={bedrooms}>
                <img src={`/assets/landing/${image}`} alt={`Riverside Azure ${bedrooms} apartment render`} loading="lazy" />
                <div className="rs-card-copy">
                  <h3>{bedrooms}</h3>
                  <p>{description}</p>
                  <a href="#lead-form" aria-label={`Request pricing for ${bedrooms}`}>Request pricing <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="location" className="rs-section rs-location" aria-labelledby="rs-location-title">
        <div className="rs-shell rs-location-grid">
          <div>
            <p className="rs-label">Location</p>
            <h2 id="rs-location-title">Find us on Riverside Drive.</h2>
            <p>25 Riverside Drive<br />Nairobi, Kenya</p>
            <a className="rs-button" href="#lead-form">Ask about a site visit</a>
          </div>
          <iframe
            title="Riverside Azure location"
            src="https://www.google.com/maps?q=25%20Riverside%20Drive%2C%20Nairobi%2C%20Kenya&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
      <Footer />
    </div>
  );
}
