import type { ClinicConfig } from "../data/clinics";

export const OG_IMAGE_PATH =
  "/src/assets/images/og_clinic_sanctuary_1795779131808.jpg";

export interface ClinicSeoPayload {
  title: string;
  socialTitle: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogImageUrl: string;
  ogImageAlt: string;
  siteName: string;
  author: string;
  jsonLd: Record<string, unknown>;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function sanitizeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}

function parseReviewCount(raw: string): number {
  const digits = raw.replace(/[^0-9]/g, "");
  const parsed = Number.parseInt(digits, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 320;
}

function parseRatingValue(raw: string): number {
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) && parsed > 0 && parsed <= 5 ? parsed : 4.9;
}

function buildFaqSchemaItems(clinicData: ClinicConfig) {
  return [
    {
      "@type": "Question",
      name: "Will a root canal, dental implant, or wisdom tooth extraction hurt?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `No. Every procedure at ${clinicData.clinic} begins with flavored topical numbing gel before ultra-fine, computer-guided local anesthesia—so you do not even feel the pinch. Using quiet Swiss rotary endodontics and keyhole implant techniques, most patients feel only gentle vibration and walk out relaxed.`,
      },
    },
    {
      "@type": "Question",
      name: "How do you ensure hospital-grade instrument hygiene and safety?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We follow an auditable 7-step European Class-B vacuum autoclave protocol. Every dental instrument is ultrasonically cleaned, sealed in individual indicator pouches, and opened chairside right in front of you. Single-use suction tips, gloves, and drapes are disposed of after every patient.",
      },
    },
    {
      "@type": "Question",
      name: "How many visits are needed for root canals, crowns, or implants?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most microscopic root canals are completed in a single 45-minute sitting, and sensitivity-free laser whitening takes just 40 minutes. Custom CAD/CAM zirconia crowns typically take two brief visits over 4–5 days, while keyhole implant placement takes under 30 minutes with minimal time off work.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get a same-day slot for sudden toothache, swelling, or a chipped tooth?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Yes. We hold dedicated priority slots each morning and evening at our ${clinicData.area} clinic for acute tooth pain, swollen gums, knocked-out or chipped teeth, and loose crowns. Message us on WhatsApp or call reception directly so we can stabilize your comfort the very same day.`,
      },
    },
    {
      "@type": "Question",
      name: "What does post-procedure recovery and follow-up care look like?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Every treatment concludes with a written comfort roadmap from ${clinicData.doctor}—detailing soft-diet tips, desensitizing care, and direct WhatsApp check-ins the next morning. For implants, extractions, or microscopic RCTs, complimentary healing reviews are always included.`,
      },
    },
    {
      "@type": "Question",
      name: "What happens during my first consultation, and do you treat children and seniors?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Your first visit is unhurried and completely pressure-free. ${clinicData.doctor} listens to your concerns, takes a low-radiation digital scan or HD intraoral view so you can see everything on screen, and shares a conservative roadmap. We welcome young children, anxious adults, and senior citizens alike.`,
      },
    },
    {
      "@type": "Question",
      name: "Do you support ECHS, CGHS, and corporate health insurance reimbursement?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Yes. At ${clinicData.clinic}, we provide itemized medical receipts, pre- and post-treatment digital RVG radiographs, and signed specialist certificates required for corporate OPD dental claims and reimbursement, alongside dedicated guidance for eligible ECHS and CGHS beneficiaries.`,
      },
    },
  ];
}

export function buildClinicSeo(
  clinicData: ClinicConfig,
  origin: string,
  pathname = "/"
): ClinicSeoPayload {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const normalizedPath =
    pathname && pathname !== "/"
      ? pathname.startsWith("/")
        ? pathname
        : `/${pathname}`
      : clinicData.slug && clinicData.slug !== "default"
        ? `/${clinicData.slug}`
        : "/";

  const canonicalUrl = cleanOrigin
    ? `${cleanOrigin}${normalizedPath}`
    : normalizedPath;
  const ogImageUrl = cleanOrigin
    ? `${cleanOrigin}${OG_IMAGE_PATH}`
    : OG_IMAGE_PATH;

  const title = `${clinicData.clinic} — Precision Dental & Implant Care in ${clinicData.area}`;
  const socialTitle = `${clinicData.clinic} | Painless Dental & Implant Sanctuary in ${clinicData.area}`;
  const description = `Rated ${clinicData.rating}★ (${clinicData.reviewCount} reviews) in ${clinicData.area}. Single-sitting painless microscopic RCT, Swiss dental implants & clear aligners with ${clinicData.doctor}. Book via WhatsApp.`;
  const keywords = [
    clinicData.clinic,
    `dentist in ${clinicData.area}`,
    `dental clinic ${clinicData.area}`,
    `dental implants ${clinicData.area}`,
    `painless root canal ${clinicData.area}`,
    `clear aligners ${clinicData.area}`,
    clinicData.doctor,
    "microscopic RCT",
    "Swiss dental implants",
    "laser teeth whitening",
    "Class-B sterilization dental clinic",
  ].join(", ");

  const ogImageAlt = `${clinicData.clinic} — Bespoke Swiss-inspired dental & implant sanctuary in ${clinicData.area}`;

  const ratingValue = parseRatingValue(clinicData.rating);
  const reviewCount = parseReviewCount(clinicData.reviewCount);

  const clinicEntityId = `${canonicalUrl}#clinic`;
  const websiteEntityId = `${cleanOrigin || canonicalUrl}#website`;

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Dentist", "MedicalClinic"],
        "@id": clinicEntityId,
        name: clinicData.clinic,
        description,
        url: canonicalUrl,
        image: ogImageUrl,
        telephone: `+${clinicData.phone}`,
        priceRange: "₹₹",
        medicalSpecialty: [
          "Endodontics",
          "Implantology",
          "Orthodontics",
          "CosmeticDentistry",
          "PediatricDentistry",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: clinicData.address,
          addressLocality: clinicData.area,
          addressRegion: clinicData.area.toLowerCase().includes("gurugram")
            ? "Haryana"
            : "Delhi",
          addressCountry: "IN",
        },
        areaServed: {
          "@type": "Place",
          name: clinicData.area,
        },
        founder: {
          "@type": "Person",
          name: clinicData.doctor,
          jobTitle: clinicData.specialtyBadge,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "14:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "17:00",
            closes: "20:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday"],
            opens: "10:30",
            closes: "14:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue,
          bestRating: 5,
          worstRating: 1,
          reviewCount,
        },
        review: clinicData.reviews.slice(0, 5).map((r) => ({
          "@type": "Review",
          author: {
            "@type": "Person",
            name: r.name,
          },
          reviewRating: {
            "@type": "Rating",
            ratingValue: r.rating,
            bestRating: 5,
          },
          reviewBody: r.text,
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Signature Dental Treatments",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "MedicalProcedure",
                name: "Painless Microscopic Root Canal Treatment (Single Sitting)",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "MedicalProcedure",
                name: "Swiss & German Dental Implants",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "MedicalProcedure",
                name: "3D Digital Clear Aligners",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "MedicalProcedure",
                name: "Sensitivity-Free Laser Teeth Whitening",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "MedicalProcedure",
                name: "Zirconia & Ceramic Crowns (CAD/CAM)",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "MedicalProcedure",
                name: "Painless Wisdom Tooth & Family Dentistry",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: buildFaqSchemaItems(clinicData),
      },
      {
        "@type": "WebSite",
        "@id": websiteEntityId,
        url: cleanOrigin || canonicalUrl,
        name: clinicData.clinic,
        publisher: {
          "@id": clinicEntityId,
        },
      },
    ],
  };

  return {
    title,
    socialTitle,
    description,
    keywords,
    canonicalUrl,
    ogImageUrl,
    ogImageAlt,
    siteName: clinicData.clinic,
    author: clinicData.doctor,
    jsonLd,
  };
}

export function buildSeoHeadTags(seo: ClinicSeoPayload): string {
  const t = escapeHtmlAttr(seo.title);
  const st = escapeHtmlAttr(seo.socialTitle);
  const d = escapeHtmlAttr(seo.description);
  const k = escapeHtmlAttr(seo.keywords);
  const u = escapeHtmlAttr(seo.canonicalUrl);
  const img = escapeHtmlAttr(seo.ogImageUrl);
  const imgAlt = escapeHtmlAttr(seo.ogImageAlt);
  const site = escapeHtmlAttr(seo.siteName);
  const author = escapeHtmlAttr(seo.author);

  return [
    `    <title>${t}</title>`,
    `    <meta name="description" content="${d}" />`,
    `    <meta name="keywords" content="${k}" />`,
    `    <meta name="author" content="${author}" />`,
    `    <link rel="canonical" href="${u}" />`,
    `    <!-- Open Graph / WhatsApp / LinkedIn / Facebook / iMessage -->`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:locale" content="en_IN" />`,
    `    <meta property="og:site_name" content="${site}" />`,
    `    <meta property="og:url" content="${u}" />`,
    `    <meta property="og:title" content="${st}" />`,
    `    <meta property="og:description" content="${d}" />`,
    `    <meta property="og:image" content="${img}" />`,
    `    <meta property="og:image:secure_url" content="${img}" />`,
    `    <meta property="og:image:type" content="image/jpeg" />`,
    `    <meta property="og:image:width" content="1280" />`,
    `    <meta property="og:image:height" content="720" />`,
    `    <meta property="og:image:alt" content="${imgAlt}" />`,
    `    <!-- Twitter / X Card -->`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:url" content="${u}" />`,
    `    <meta name="twitter:title" content="${st}" />`,
    `    <meta name="twitter:description" content="${d}" />`,
    `    <meta name="twitter:image" content="${img}" />`,
    `    <meta name="twitter:image:alt" content="${imgAlt}" />`,
    `    <!-- Structured Data (Schema.org Dentist + MedicalClinic + FAQPage) -->`,
    `    <script id="clinic-jsonld" type="application/ld+json">${sanitizeJsonLd(seo.jsonLd)}</script>`,
  ].join("\n");
}

function upsertMetaTag(
  selector: string,
  attrName: "name" | "property",
  attrValue: string,
  content: string
): void {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function applyClientSeo(clinicData: ClinicConfig): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const pathname =
    clinicData.slug && clinicData.slug !== "default"
      ? window.location.pathname && window.location.pathname !== "/"
        ? window.location.pathname
        : `/${clinicData.slug}`
      : "/";

  const seo = buildClinicSeo(clinicData, window.location.origin, pathname);

  document.title = seo.title;

  upsertMetaTag('meta[name="description"]', "name", "description", seo.description);
  upsertMetaTag('meta[name="keywords"]', "name", "keywords", seo.keywords);
  upsertMetaTag('meta[name="author"]', "name", "author", seo.author);

  upsertMetaTag('meta[property="og:type"]', "property", "og:type", "website");
  upsertMetaTag('meta[property="og:locale"]', "property", "og:locale", "en_IN");
  upsertMetaTag('meta[property="og:site_name"]', "property", "og:site_name", seo.siteName);
  upsertMetaTag('meta[property="og:url"]', "property", "og:url", seo.canonicalUrl);
  upsertMetaTag('meta[property="og:title"]', "property", "og:title", seo.socialTitle);
  upsertMetaTag(
    'meta[property="og:description"]',
    "property",
    "og:description",
    seo.description
  );
  upsertMetaTag('meta[property="og:image"]', "property", "og:image", seo.ogImageUrl);
  upsertMetaTag(
    'meta[property="og:image:secure_url"]',
    "property",
    "og:image:secure_url",
    seo.ogImageUrl
  );
  upsertMetaTag(
    'meta[property="og:image:alt"]',
    "property",
    "og:image:alt",
    seo.ogImageAlt
  );

  upsertMetaTag(
    'meta[name="twitter:card"]',
    "name",
    "twitter:card",
    "summary_large_image"
  );
  upsertMetaTag('meta[name="twitter:url"]', "name", "twitter:url", seo.canonicalUrl);
  upsertMetaTag('meta[name="twitter:title"]', "name", "twitter:title", seo.socialTitle);
  upsertMetaTag(
    'meta[name="twitter:description"]',
    "name",
    "twitter:description",
    seo.description
  );
  upsertMetaTag('meta[name="twitter:image"]', "name", "twitter:image", seo.ogImageUrl);
  upsertMetaTag(
    'meta[name="twitter:image:alt"]',
    "name",
    "twitter:image:alt",
    seo.ogImageAlt
  );

  let canonical = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", seo.canonicalUrl);

  let ldScript = document.getElementById(
    "clinic-jsonld"
  ) as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement("script");
    ldScript.id = "clinic-jsonld";
    ldScript.type = "application/ld+json";
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(seo.jsonLd);
}
