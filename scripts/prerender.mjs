import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  throw new Error('Build output not found. Run Vite build before prerendering.');
}

const SITE_URL = 'https://www.riversideazure.co.ke';

const routes = [
  {
    path: '/',
    title: 'Luxury Apartments in Riverside, Nairobi | Riverside Azure',
    description:
      'Explore premium 1, 2 and 3 bedroom apartments in Riverside, Nairobi. Riverside Azure offers contemporary residences and residential living at 25 Riverside Drive.',
    canonical: `${SITE_URL}/`,
    ogTitle: 'Luxury Apartments in Riverside, Nairobi | Riverside Azure',
    ogDescription:
      'Discover premium apartments in Riverside, Nairobi with Riverside Azure, including 1, 2 and 3 bedroom residences at 25 Riverside Drive.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/about',
    title: 'About Riverside Azure | Riverside Apartments in Nairobi',
    description:
      'Learn about Riverside Azure, the residential apartment development in Riverside Nairobi by JNC Brothers & Company Limited, and its approach to contemporary living.',
    canonical: `${SITE_URL}/about`,
    ogTitle: 'About Riverside Azure | Riverside Apartments in Nairobi',
    ogDescription:
      'Discover the developer behind Riverside Azure and the residential vision for premium apartments in Riverside, Nairobi.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/units',
    title: 'Apartments for Sale in Riverside, Nairobi | Riverside Azure',
    description:
      'Explore 1, 2 and 3-bedroom apartments for sale in Riverside, Nairobi at Riverside Azure. Compare layouts, pricing, sizes and residence options.',
    canonical: `${SITE_URL}/units`,
    ogTitle: 'Apartments for Sale in Riverside, Nairobi | Riverside Azure',
    ogDescription:
      'Explore premium residences in Riverside, Nairobi. Compare 1, 2 and 3-bedroom apartments at Riverside Azure and review the available layouts.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/units/1-bedroom-apartments',
    title: '1 Bedroom Apartments for Sale in Riverside, Nairobi | Riverside Azure',
    description:
      'Explore 1 bedroom apartments for sale in Riverside, Nairobi at Riverside Azure, including layouts, pricing and living details.',
    canonical: `${SITE_URL}/units/1-bedroom-apartments`,
    ogTitle: '1 Bedroom Apartments for Sale in Riverside, Nairobi | Riverside Azure',
    ogDescription:
      'Discover 1 bedroom apartments in Riverside, Nairobi with Riverside Azure and explore the residences at 25 Riverside Drive.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/units/2-bedroom-apartments',
    title: '2 Bedroom Apartments for Sale in Riverside, Nairobi | Riverside Azure',
    description:
      'Explore 2 bedroom apartments for sale in Riverside, Nairobi at Riverside Azure, including layouts, pricing and living details.',
    canonical: `${SITE_URL}/units/2-bedroom-apartments`,
    ogTitle: '2 Bedroom Apartments for Sale in Riverside, Nairobi | Riverside Azure',
    ogDescription:
      'Discover 2 bedroom apartments in Riverside, Nairobi with Riverside Azure and explore the residences at 25 Riverside Drive.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/units/3-bedroom-apartments',
    title: '3 Bedroom Apartments for Sale in Riverside, Nairobi | Riverside Azure',
    description:
      'Explore 3 bedroom apartments for sale in Riverside, Nairobi at Riverside Azure, including layouts, pricing and living details.',
    canonical: `${SITE_URL}/units/3-bedroom-apartments`,
    ogTitle: '3 Bedroom Apartments for Sale in Riverside, Nairobi | Riverside Azure',
    ogDescription:
      'Discover 3 bedroom apartments in Riverside, Nairobi with Riverside Azure and explore the residences at 25 Riverside Drive.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/investment',
    title: 'Property Investment in Nairobi | Riverside Azure',
    description:
      'Learn about residential property investment in Nairobi and the Riverside Azure development, including location, apartment options and investment considerations in Riverside.',
    canonical: `${SITE_URL}/investment`,
    ogTitle: 'Property Investment in Nairobi | Riverside Azure',
    ogDescription:
      'Explore residential property investment opportunities in Nairobi with Riverside Azure’s premium apartments in Riverside, Nairobi.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/blog',
    title: 'Nairobi Property & Investment Guides | Riverside Azure',
    description:
      'Read Riverside Azure guides on Nairobi property buying, investment, apartment living and residential real estate in Kenya.',
    canonical: `${SITE_URL}/blog`,
    ogTitle: 'Nairobi Property & Investment Guides | Riverside Azure',
    ogDescription:
      'Explore practical guides on Riverside Nairobi property, apartment buying and investment opportunities for buyers and investors.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/blog/riverside-drive-nairobi-apartments-investment',
    title: 'Riverside Drive Nairobi Apartments & Investment | Riverside Azure',
    description:
      'Explore Riverside Drive, Nairobi, and compare 1, 2 and 3-bedroom apartments at Riverside Azure, located at 25 Riverside Drive. Learn what buyers should consider.',
    canonical: `${SITE_URL}/blog/riverside-drive-nairobi-apartments-investment`,
    ogTitle: 'Riverside Drive Nairobi Apartments & Investment | Riverside Azure',
    ogDescription:
      'Explore Riverside Drive, Nairobi and compare 1, 2 and 3-bedroom apartments at Riverside Azure, located at 25 Riverside Drive.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/blog/off-plan-property-investment-in-kenya',
    title: 'Off-Plan Property Investment in Kenya: What Buyers Should Know | Riverside Azure',
    description:
      'Learn what buyers should know about off-plan property investment in Kenya, including payment plans, due diligence, risks, rental yield and buying in Riverside, Nairobi.',
    canonical: `${SITE_URL}/blog/off-plan-property-investment-in-kenya`,
    ogTitle: 'Off-Plan Property Investment in Kenya: What Buyers Should Know | Riverside Azure',
    ogDescription:
      'Learn what buyers should know about off-plan property investment in Kenya, including payment plans, price reviews and due diligence.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/blog/buying-an-off-plan-apartment-in-nairobi',
    title: 'Buying an Off-Plan Apartment in Nairobi | Riverside Azure',
    description:
      'A practical guide to buying an off-plan apartment in Nairobi, including due diligence, payment plans, risks, and what buyers should check before committing.',
    canonical: `${SITE_URL}/blog/buying-an-off-plan-apartment-in-nairobi`,
    ogTitle: 'Buying an Off-Plan Apartment in Nairobi | Riverside Azure',
    ogDescription:
      'A practical guide to buying an off-plan apartment in Nairobi, including due diligence, payment plans, risks, and buyer checks.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/blog/nairobi-real-estate-market-2026-buyers-investors-guide',
    title: 'Nairobi Real Estate Market 2026: Buyers & Investors Guide | Riverside Azure',
    description:
      'Read the 2026 Nairobi real estate market guide for buyers and investors. Learn about pricing, demand, location, and property selection in Riverside.',
    canonical: `${SITE_URL}/blog/nairobi-real-estate-market-2026-buyers-investors-guide`,
    ogTitle: 'Nairobi Real Estate Market 2026: Buyers & Investors Guide | Riverside Azure',
    ogDescription:
      'Read the 2026 Nairobi real estate market guide for buyers and investors and understand the factors shaping property decisions.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/blog/how-to-choose-the-right-apartment-in-nairobi',
    title: 'How to Choose the Right Apartment in Nairobi | Riverside Azure',
    description:
      'Learn how to choose the right apartment in Nairobi by comparing location, price, layout, developer credibility, and long-term ownership goals.',
    canonical: `${SITE_URL}/blog/how-to-choose-the-right-apartment-in-nairobi`,
    ogTitle: 'How to Choose the Right Apartment in Nairobi | Riverside Azure',
    ogDescription:
      'Learn how to choose the right apartment in Nairobi by comparing location, price, layout, developer credibility and long-term ownership goals.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/contact',
    title: 'Contact Riverside Azure | Apartments in Riverside Nairobi',
    description:
      'Contact the Riverside Azure team for apartment availability, pricing, floor plans, site visits and enquiries at 25 Riverside Drive, Nairobi.',
    canonical: `${SITE_URL}/contact`,
    ogTitle: 'Contact Riverside Azure | Apartments in Riverside Nairobi',
    ogDescription:
      'Speak with the Riverside Azure sales team about pricing, availability, site visits and apartment enquiries in Nairobi.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/agent-apply',
    title: 'Agent Application | Riverside Azure',
    description:
      'Apply to become a Riverside Azure sales partner or property agent in Nairobi.',
    canonical: `${SITE_URL}/agent-apply`,
    ogTitle: 'Agent Application | Riverside Azure',
    ogDescription:
      'Apply to become a Riverside Azure sales partner or property agent in Nairobi.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'noindex,follow',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Riverside Azure',
    description:
      'Read the Riverside Azure privacy policy covering data collection, property enquiries, marketing, cookies and your rights.',
    canonical: `${SITE_URL}/privacy-policy`,
    ogTitle: 'Privacy Policy | Riverside Azure',
    ogDescription:
      'Read the Riverside Azure privacy policy covering data collection, property enquiries, marketing, cookies and your rights.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'noindex,follow',
  },
  {
    path: '/riverside',
    title: 'Riverside Azure | Enquire About Residences in Nairobi',
    description:
      'Explore Riverside Azure residences and enquire about availability, pricing and apartments in Riverside, Nairobi.',
    canonical: `${SITE_URL}/riverside`,
    ogTitle: 'Riverside Azure | Enquire About Residences in Nairobi',
    ogDescription:
      'Explore Riverside Azure residences and enquire about availability, pricing and apartments in Riverside, Nairobi.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'noindex,follow',
  },
  {
    path: '/riverside/thank-you',
    title: 'Thank You | Riverside Azure',
    description:
      'Thank you for your Riverside Azure enquiry. Our team will be in touch shortly.',
    canonical: `${SITE_URL}/riverside/thank-you`,
    ogTitle: 'Thank You | Riverside Azure',
    ogDescription:
      'Thank you for your Riverside Azure enquiry. Our team will be in touch shortly.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'noindex,follow',
  },
  {
    path: '/blog/why-riverside-drive-resists-nairobi-apartment-oversupply',
    title: 'Why Riverside Drive Resists Apartment Oversupply in Nairobi | Riverside Azure',
    description:
      'Learn why Riverside Drive’s limited plot inventory, road access and infrastructure differ from oversupplied Nairobi apartment areas, and what buyers should verify before buying off-plan.',
    canonical: `${SITE_URL}/blog/why-riverside-drive-resists-nairobi-apartment-oversupply`,
    ogTitle: 'Why Riverside Drive Resists Apartment Oversupply in Nairobi | Riverside Azure',
    ogDescription:
      'Explore Riverside Drive density constraints, infrastructure checks and practical off-plan buying criteria at 25 Riverside Drive.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
  {
    path: '/blog/how-to-evaluate-off-plan-apartment-floor-plan-before-buy',
    title: 'How to Evaluate an Off-Plan Apartment Floor Plan | Riverside Azure',
    description:
      'Learn how to evaluate an off-plan apartment floor plan, including room proportions, privacy zoning, wet walls, kitchen workflow, natural light and balcony depth.',
    canonical: `${SITE_URL}/blog/how-to-evaluate-off-plan-apartment-floor-plan-before-buy`,
    ogTitle: 'How to Evaluate an Off-Plan Apartment Floor Plan | Riverside Azure',
    ogDescription:
      'Learn how to assess room proportions, privacy zoning, natural light, wet-wall placement and balcony depth before buying an off-plan apartment.',
    image: `${SITE_URL}/og-image.webp`,
    robots: 'index,follow',
  },
];

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function applyMetadata(html, route) {
  const safeTitle = escapeHtml(route.title);
  const safeDescription = escapeHtml(route.description);
  const safeOgTitle = escapeHtml(route.ogTitle);
  const safeOgDescription = escapeHtml(route.ogDescription);

  let output = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${safeDescription}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${route.canonical}" />`)
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${safeOgTitle}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${safeOgDescription}" />`)
    .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${route.canonical}" />`)
    .replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${route.image}" />`)
    .replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, `<meta name="robots" content="${route.robots}" />`)
    .replace(/<meta\s+name="twitter:card"\s+content="[^"]*"\s*\/?>/i, '<meta name="twitter:card" content="summary_large_image" />')
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${safeOgTitle}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${safeOgDescription}" />`)
    .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${route.image}" />`);

  if (!/<meta\s+property="og:title"/i.test(output)) {
    output = output.replace('</head>', `  <meta property="og:title" content="${safeOgTitle}" />\n</head>`);
  }

  if (!/<meta\s+name="robots"/i.test(output)) {
    output = output.replace('</head>', `  <meta name="robots" content="${route.robots}" />\n</head>`);
  }

  return output;
}

function ensureOutputPath(routePath) {
  if (routePath === '/') {
    return path.join(distDir, 'index.html');
  }

  const relativePath = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const targetDir = path.join(distDir, relativePath);
  fs.mkdirSync(targetDir, { recursive: true });
  return path.join(targetDir, 'index.html');
}

const template = fs.readFileSync(templatePath, 'utf8');

for (const route of routes) {
  const outputHtml = applyMetadata(template, route);
  const targetPath = ensureOutputPath(route.path);
  fs.writeFileSync(targetPath, outputHtml, 'utf8');
}

console.log(`Prerendered ${routes.length} route(s) into ${distDir}`);
