import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import "../styles/landing.css";

const endpoint = "https://forms.zohopublic.com/jncbrotherscompanylimited1/form/Requestpricingavailability/formperma/yjRR3Gwp6jJcZJMdUZhRy2W6J5firu6h-3dPgKZ8PeY/htmlRecords/submit";
const options = {
  "Dropdown1": [
    "1 Bedroom",
    "2 Bedroom",
    "3 Bedroom"
  ],
  "Dropdown2": [
    "Below KES 10M",
    "KES 10M -15M",
    "KES 15M - 20M",
    "KES 20M+"
  ],
  "Dropdown4": [
    "Immediately",
    "1 - 3 Months",
    "3 - 6 Months",
    "6 - 12 Months",
    "Just Exploring"
  ]
};

function campaign() {
  if (typeof window === "undefined") return {};
  const url = new URL(window.location.href);
  const ref = new URL(url.origin + url.pathname);
  for (const key of ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","gclid","fbclid"]) {
    const value = url.searchParams.get(key);
    if (value) ref.searchParams.set(key, value);
  }


  const q = ref.searchParams;
  const click = q.get("gclid") || "";
  const source = q.get("utm_source") || "";
  const google = click || /^google[ _-]?ads$/i.test(source) ||
    (/^google$/i.test(source) && /^(cpc|ppc|paid[ _-]?search)$/i.test(q.get("utm_medium") || ""));
  return {
    zf_referrer_name: ref.href.length <= 1800 ? ref.href : ref.origin + ref.pathname,
    zf_redirect_url: "",
    zc_gad: click,
    Dropdown: google ? "GOOGLE ADS" : "-Select-",
  };
}

function Choice({ name, label, required = false }) {
  return <label>{label}{required && " *"}
    <select name={name} required={required} defaultValue={required ? "" : "-Select-"}>
      <option value={required ? "" : "-Select-"}>Select</option>
      {options[name].map(value => <option key={value} value={value}>{value}</option>)}
    </select>
  </label>;
}


function Enquiry() {
  return (
    <form id="lead-form" className="rs-form" aria-labelledby="rs-register" action={endpoint}
      method="post" encType="multipart/form-data" acceptCharset="UTF-8">
      {Object.entries(campaign()).map(([name,value]) =>
        <input key={name} type="hidden" name={name} value={value} />)}
      <h2 id="rs-register">Register interest</h2>
      <small>* Required fields</small>
      <div className="rs-fields">
        <label>First name<input name="Name_First" autoComplete="given-name" maxLength={255} /></label>
        <label>Last name *<input name="Name_Last" autoComplete="family-name" required pattern={".*\\S.*"} maxLength={255} /></label>
        <label className="rs-wide">Email address *<input type="email" name="Email" autoComplete="email" required maxLength={255} /></label>
        <label>Country code *<input name="PhoneNumber_countrycodeval" type="tel" autoComplete="tel-country-code" defaultValue="+254" pattern="[+][0-9]{1,4}" title="Use a plus sign followed by the country code, e.g. +254" required maxLength={5} /></label>
        <label>Phone number *<input name="PhoneNumber_countrycode" type="tel" autoComplete="tel-national" required maxLength={20} pattern="[0-9]+" title="Enter digits only, without the country code" /></label>
        <Choice name="Dropdown1" label="Residence type" required />
        <Choice name="Dropdown2" label="Budget" />
        <Choice name="Dropdown4" label="Buying timeline" required />
        <label>Message<textarea name="MultiLine" rows={1} maxLength={65535} /></label>
      </div>
      <button type="submit">Request pricing &amp; availability <span aria-hidden="true">↗</span></button>
      <small>Our sales team will contact you about your enquiry. We also record campaign details when available.</small>
    </form>
  );
}

const residences = [
  "A well-planned home for everyday city living.",
  "More room to work from home, entertain or welcome guests.",
  "Generous living space with room for the whole family.",
];

export default function LandingPage() {
  return (
    <div className="riverside-sales">
      <div className="rs-hero">
        <img className="rs-hero-image" src="/assets/landing/hero.webp" alt="" fetchPriority="high" />
        <header className="rs-shell rs-header">
          <Link to="/riverside"><img src="/models/Riverside-azure-Gold-Logo.png" alt="Riverside Azure" /></Link>
          <nav aria-label="Page navigation"><a href="#residences">Residences</a><a href="#location">Location</a></nav>
        </header>
        <div className="rs-shell rs-stage">
          <div className="rs-copy">
            <p className="rs-label">Riverside Drive · Nairobi</p>
            <h1>1, 2, and 3 Bedroom Apartments <br />In Riverside Drive.</h1>
            <p>Come Home to Riverside</p>
            <a className="rs-button" href="#lead-form">Get pricing &amp; availability ↗</a>
          </div>
          <Enquiry />
        </div>
      </div>
      <section id="residences" className="rs-section" aria-labelledby="rs-fit">
        <p className="rs-label">The residences</p>
        <h2 id="rs-fit">Find your fit.</h2>
        <div className="rs-cards">
          {residences.map((description, i) => {
            const title = (i + 1) + (i ? " bedrooms" : " bedroom");
            return <article key={title}>
              <img src={`/assets/landing/unit-${i+1}.webp`} alt={`Riverside Azure ${title} apartment render`} loading="lazy" />
              <div className="rs-card-copy"><h3>{title}</h3><p>{description}</p>
              <a href="#lead-form" aria-label={`Request pricing for ${title}`}>Request pricing ↗</a></div>
            </article>;
          })}
        </div>
      </section>
      <section id="location" className="rs-section rs-pair" aria-labelledby="rs-find">
        <div>
          <p className="rs-label">Location</p>
          <h2 id="rs-find">Find us on Riverside Drive.</h2>
          <p>25 Riverside Drive<br />Nairobi, Kenya</p>
          <a className="rs-button" href="#lead-form">Ask about a site visit ↗</a>
        </div>
        <iframe title="Riverside Azure location" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=25%20Riverside%20Drive%2C%20Nairobi%2C%20Kenya&output=embed" />
      </section>
      <Footer />
    </div>
  );
}
