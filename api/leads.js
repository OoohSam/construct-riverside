const MAX_BODY_LENGTH = 12000;
const CONTACT_FIELDS = [
  "name", "phone", "email", "interest", "purpose", "budget", "paymentPlan",
  "timeframe", "location", "message", "source",
];
const RIVERSIDE_FIELDS = [
  "name", "phone", "email", "interest", "budget", "message", "countryCode",
  "decisionMaker", "timeline", "utm_source", "utm_medium", "utm_campaign",
  "utm_content", "utm_term", "gclid", "fbclid",
];

let zohoToken;
let tokenRefresh;

function fail(res, status, message) {
  return res.status(status).json({ success: false, error: message, message });
}

async function getZohoToken() {
  if (zohoToken && zohoToken.expiresAt > Date.now() + 60000) return zohoToken;
  if (!tokenRefresh) {
    tokenRefresh = refreshZohoToken()
      .then((token) => {
        zohoToken = token;
        return token;
      })
      .finally(() => { tokenRefresh = undefined; });
  }
  return tokenRefresh;
}

async function refreshZohoToken() {
  const {
    ZOHO_ACCOUNTS_URL, ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN,
  } = process.env;

  if (!ZOHO_ACCOUNTS_URL || !ZOHO_CLIENT_ID || !ZOHO_CLIENT_SECRET || !ZOHO_REFRESH_TOKEN) {
    throw new Error("Missing Zoho OAuth configuration");
  }

  const response = await fetch(new URL("/oauth/v2/token", ZOHO_ACCOUNTS_URL), {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: ZOHO_CLIENT_ID,
      client_secret: ZOHO_CLIENT_SECRET,
      refresh_token: ZOHO_REFRESH_TOKEN,
    }),
    signal: AbortSignal.timeout(8000),
  });
  const token = await response.json();
  if (!response.ok || !token.access_token || !token.api_domain) {
    throw new Error("Zoho token refresh failed");
  }

  return {
    value: token.access_token,
    apiDomain: token.api_domain,
    expiresAt: Date.now() + Number(token.expires_in || 3600) * 1000,
  };
}

async function saveToZoho(lead) {
  const ruleId = process.env.ZOHO_ASSIGNMENT_RULE_ID?.trim();
  if (!ruleId || !/^\d+$/.test(ruleId)) {
    throw new Error("Missing or invalid Zoho assignment rule ID");
  }

  const names = lead.name.split(/\s+/);
  const lastName = names.pop();
  const phone = lead.phone.replace(/[\s().-]/g, "");
  const fullPhone = phone.startsWith("+")
    ? phone
    : lead.countryCode + phone.replace(/^0+/, "");

  const details = [
    ["Source", "Riverside landing page"],
    ["Residence", lead.interest],
    ["Budget", lead.budget],
    ["Decision maker", lead.decisionMaker],
    ["Purchase timeframe", lead.timeline],
    ["UTM source", lead.utm_source],
    ["UTM medium", lead.utm_medium],
    ["UTM campaign", lead.utm_campaign],
    ["UTM content", lead.utm_content],
    ["UTM term", lead.utm_term],
    ["GCLID", lead.gclid],
    ["FBCLID", lead.fbclid],
    ["Message", lead.message],
  ];

  const record = {
    Last_Name: lastName,
    Email: lead.email,
    Phone: fullPhone,
    Description: details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n"),
  };
  if (names.length) record.First_Name = names.join(" ");
  if (process.env.ZOHO_LEAD_SOURCE) record.Lead_Source = process.env.ZOHO_LEAD_SOURCE;

  const token = await getZohoToken();
  const response = await fetch(new URL("/crm/v8/Leads", token.apiDomain), {
    method: "POST",
    headers: {
      Authorization: `Zoho-oauthtoken ${token.value}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data: [record], lar_id: ruleId }),
    signal: AbortSignal.timeout(10000),
  });
  const result = await response.json();
  const created = result.data?.[0];
  if (!response.ok || created?.code !== "SUCCESS" || !created.details?.id) {
    if (response.status === 401 && zohoToken === token) zohoToken = undefined;
    const code = created?.code || result.code || "UNKNOWN";
    const field = created?.details?.api_name;
    console.error("Zoho rejected lead", { status: response.status, code, field });
    return false;
  }
  return true;
}

async function sendContactEmail(lead) {
  const { RESEND_API_KEY, LEAD_FROM_EMAIL, LEAD_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !LEAD_FROM_EMAIL || !LEAD_TO_EMAIL) {
    throw new Error("Missing email configuration");
  }

  const content = [
    "New Riverside Azure Enquiry",
    "",
    `Name: ${lead.name}`,
    `Phone / WhatsApp: ${lead.phone}`,
    `Email: ${lead.email || "Not provided"}`,
    `Residence: ${lead.interest}`,
    `Purpose: ${lead.purpose}`,
    `Budget: ${lead.budget || "Not specified"}`,
    `Payment Plan: ${lead.paymentPlan || "Not specified"}`,
    `Purchase Timeframe: ${lead.timeframe || "Not specified"}`,
    `Location: ${lead.location || "Not specified"}`,
    "",
    "Additional Information:",
    lead.message || "None",
    "",
    `Source: ${lead.source || "Contact Page"}`,
    `Received: ${new Date().toISOString()}`,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: LEAD_FROM_EMAIL,
      to: [LEAD_TO_EMAIL],
      subject: "New Riverside Azure Sales Enquiry",
      text: content,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) console.error("Resend rejected enquiry", { status: response.status });
  return response.ok;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return fail(res, 405, "Method not allowed.");
  }

  try {
    const rawBody = typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? {});
    if (rawBody.length > MAX_BODY_LENGTH) return fail(res, 413, "Enquiry is too large.");

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return fail(res, 400, "Invalid enquiry.");
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return fail(res, 400, "Invalid enquiry.");
    }

    const isRiverside = body.landingPage === "/riverside";
    const lead = {};
    for (const field of isRiverside ? RIVERSIDE_FIELDS : CONTACT_FIELDS) {
      if (body[field] != null && typeof body[field] !== "string") {
        return fail(res, 400, `Invalid field: ${field}`);
      }
      lead[field] = (body[field] || "").trim();
      if (lead[field].length > 2000) return fail(res, 400, `Field is too long: ${field}`);
    }

    const required = isRiverside ? ["name", "phone", "interest", "email"] : ["name", "phone", "interest", "purpose"];
    if (required.some((field) => !lead[field])) {
      return fail(res, 400, "Please complete all required fields.");
    }
    if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
      return fail(res, 400, "Invalid email address.");
    }

    const delivered = isRiverside ? await saveToZoho(lead) : await sendContactEmail(lead);
    if (!delivered) return fail(res, 502, "Unable to deliver enquiry. Please try again.");
    return res.status(200).json({ success: true, message: "Enquiry submitted successfully." });
  } catch (error) {
    console.error("Lead delivery failed", { name: error.name });
    return fail(res, 500, "Unable to process enquiry. Please try again.");
  }
}