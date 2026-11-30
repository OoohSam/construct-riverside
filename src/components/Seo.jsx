import { useEffect } from "react";

const SITE_URL = "https://www.riversideazure.co.ke";
const DEFAULT_IMAGE = "/og-image.webp";

function normalizePath(pathname = "/") {
  if (!pathname) {
    return "/";
  }

  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

function buildAbsoluteUrl(pathname = "/") {
  const normalizedPath = normalizePath(pathname);
  return `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;
}


function removeDuplicateTags(selector) {
  const matches = [...document.head.querySelectorAll(selector)];
  matches.slice(1).forEach((node) => node.remove());
}

function ensureMetaTag(selector, attributes) {
  let tag = document.head.querySelector(selector);

  if (!tag) {
    tag = document.createElement("meta");
    document.head.appendChild(tag);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    if (value !== undefined && value !== null && `${value}`.trim() !== "") {
      tag.setAttribute(key, value);
    }
  });

  return tag;
}

function ensureCanonicalLink(url) {
  const existingLinks = [...document.head.querySelectorAll("link[rel='canonical']")];
  existingLinks.slice(1).forEach((node) => node.remove());

  let link = document.head.querySelector("link[rel='canonical']");

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", url);
  return link;
}

function ensureJsonLd(schema) {
  if (!schema) {
    return;
  }

  const existingScripts = [...document.head.querySelectorAll("script[data-seo-schema='riverside-azure']")];
  existingScripts.forEach((script) => script.remove());

  const script = document.createElement("script");
  script.setAttribute("data-seo-schema", "riverside-azure");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

export default function Seo({
  title,
  description,
  canonicalPath = "/",
  ogTitle,
  ogDescription,
  image = DEFAULT_IMAGE,
  type = "website",
  noIndex = false,
  schema,
}) {
  useEffect(() => {
    const pageTitle = title || "Riverside Azure Apartments | 1, 2 & 3 Bedroom Homes on Riverside Drive, Nairobi";
    const pageDescription =
      description ||
      "Luxury apartments for sale in Riverside, Nairobi. Discover Riverside Azure residences, investment potential, and premium living at 25 Riverside Drive.";
    const pageUrl = buildAbsoluteUrl(canonicalPath);
    const finalOgTitle = ogTitle || pageTitle;
    const finalOgDescription = ogDescription || pageDescription;
    const finalImagePath = image.startsWith("http") ? image : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;

    removeDuplicateTags('meta[name="description"]');
    removeDuplicateTags('meta[property="og:title"]');
    removeDuplicateTags('meta[property="og:description"]');
    removeDuplicateTags('meta[property="og:url"]');
    removeDuplicateTags('meta[property="og:type"]');
    removeDuplicateTags('meta[property="og:image"]');
    removeDuplicateTags('meta[name="robots"]');
    removeDuplicateTags('meta[name="twitter:card"]');
    removeDuplicateTags('meta[name="twitter:title"]');
    removeDuplicateTags('meta[name="twitter:description"]');
    removeDuplicateTags('meta[name="twitter:image"]');

    document.title = pageTitle;
    ensureMetaTag('meta[name="description"]', {
      name: "description",
      content: pageDescription,
    });

    ensureCanonicalLink(pageUrl);
    ensureMetaTag("meta[property='og:title']", {
      property: "og:title",
      content: finalOgTitle,
    });
    ensureMetaTag("meta[property='og:description']", {
      property: "og:description",
      content: finalOgDescription,
    });
    ensureMetaTag("meta[property='og:url']", {
      property: "og:url",
      content: pageUrl,
    });
    ensureMetaTag("meta[property='og:type']", {
      property: "og:type",
      content: type,
    });
    ensureMetaTag("meta[property='og:image']", {
      property: "og:image",
      content: finalImagePath,
    });
    ensureMetaTag('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    ensureMetaTag('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: finalOgTitle,
    });
    ensureMetaTag('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: finalOgDescription,
    });
    ensureMetaTag('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: finalImagePath,
    });
    ensureMetaTag('meta[name="robots"]', {
      name: "robots",
      content: noIndex ? "noindex,follow" : "index,follow",
    });

    ensureJsonLd(schema);
  }, [title, description, canonicalPath, ogTitle, ogDescription, image, type, noIndex, schema]);

  return null;
}
