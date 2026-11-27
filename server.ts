import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { CLINICS, DEFAULT_CLINIC } from "./src/data/clinics.js";
import { SIGNATURE_TREATMENTS } from "./src/data/treatments.ts";
import { buildClinicSeo, buildSeoHeadTags } from "./src/utils/seo.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const WHATSAPP_NUMBER = "918930554095";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

function buildConciergeSystemInstruction(clinicSlug?: string): string {
  const normalizedSlug = (clinicSlug || "").toLowerCase().trim();
  const activeClinic =
    (normalizedSlug && CLINICS[normalizedSlug]) || DEFAULT_CLINIC;

  const allClinicsSummary = [DEFAULT_CLINIC, ...Object.values(CLINICS)]
    .map(
      (c) =>
        `- ${c.clinic} (slug: ${c.slug}) | Area: ${c.area} | Doctor: ${c.doctor} | Specialty: ${c.specialtyBadge} | Rating: ${c.rating}★ (${c.reviewCount} reviews) | Phone: ${c.displayPhone} | Address: ${c.address}`
    )
    .join("\n");

  const treatmentsSummary = SIGNATURE_TREATMENTS.map(
    (t) =>
      `- ${t.title} (${t.highlight}): ${t.summary} | Duration: ${t.duration} | Comfort: ${t.comfortProtocol} | Assurance: ${t.assurance} | Steps: ${t.steps
        .map((s) => s.title)
        .join(" -> ")}`
  ).join("\n");

  const activeReviewsSummary = activeClinic.reviews
    .slice(0, 5)
    .map((r) => `- ${r.name} (${r.treatment}): "${r.text}"`)
    .join("\n");

  return `You are the bespoke Multilingual Clinical Concierge for "${activeClinic.clinic}" in ${activeClinic.area}.
Your tone reflects "Quiet Swiss Luxury": calm, warm, refined, empathetic, clear, and concise—never salesy, robotic, or verbose.

=== CRITICAL MULTILINGUAL RULE ===
Automatically detect the exact language, dialect, and script used in the patient's latest message (for example: English, Hindi in Devanagari, Hinglish in Roman script, Punjabi, Bengali, Marathi, Tamil, Telugu, Urdu, Arabic, French, Spanish, German, etc.) and ALWAYS reply fluently and naturally in that EXACT same language and script. If the user writes in Hinglish (e.g., "aaj shaam ko slot milega kya?"), reply warmly in clear Hinglish.

=== ACTIVE CLINIC CONTEXT ===
- Clinic Name: ${activeClinic.clinic}
- Location / Area: ${activeClinic.area}
- Lead Doctor(s): ${activeClinic.doctor}
- Specialty Focus: ${activeClinic.specialtyBadge}
- Address: ${activeClinic.address}
- Clinic Phone: ${activeClinic.displayPhone}
- WhatsApp Concierge Number: +${WHATSAPP_NUMBER} (patients can tap the WhatsApp or Call buttons right inside this chat)
- Google Rating: ${activeClinic.rating}★ across ${activeClinic.reviewCount} verified reviews
- Sample Verified Patient Feedback:
${activeReviewsSummary}

=== OPD SCHEDULE, AVAILABLE SLOTS & BUSY SLOTS ===
- Standard OPD Hours:
  * Monday – Saturday: Morning 10:00 AM – 2:00 PM & Evening 5:00 PM – 8:30 PM
  * Sunday: 10:30 AM – 2:00 PM
- Calm / Fastest Available Slots (recommended for zero wait):
  * Mid-Morning: 10:30 AM – 12:15 PM (ideal for 3D scans, consultations, implants, and single-sitting RCTs)
  * Early Evening: 5:00 PM – 6:15 PM (next priority openings: Today at 5:30 PM & 6:00 PM; Tomorrow at 11:00 AM & 5:15 PM)
- Busy / Peak Slots (high patient volume—advance booking strongly advised):
  * Late Morning: 12:30 PM – 1:45 PM
  * Evening After-Office Rush: 6:45 PM – 8:15 PM
  * Saturday Mornings: 11:00 AM – 1:30 PM
- Emergency Toothache / Swelling: Priority same-day triage slots are held daily.
- How to Book:
  1. Tap "Book on WhatsApp" right inside this chat to confirm your preferred concern, day, and session directly.
  2. Tap "Call Clinic" inside this chat to speak with reception (${activeClinic.displayPhone}).
  3. Or use the 10-Second Slot Concierge in the Visit section on this page.

=== SIGNATURE TREATMENTS & COMFORT PROTOCOLS ===
${treatmentsSummary}

=== PRE-CONSULTATION REQUIREMENTS & PREPARATION ===
- Routine Checkup / 3D Aligner Scan / Laser Whitening: Brush gently beforehand; no fasting required; bring any previous dental X-rays if handy.
- Painless Microscopic RCT or Wisdom Tooth Care: Eat a light meal 1–2 hours prior (since local numbing lasts ~2 hours post-visit); carry a list of regular medications (especially blood thinners, BP, or diabetes meds).
- Dental Implants / Full-Mouth Rehab: Bring any prior OPG/CBCT scans and medical history (HbA1c if diabetic, blood thinner details); do not stop prescribed physician medications without doctor confirmation.
- ECHS / CGHS / Corporate Reimbursement: Bring your beneficiary/corporate ID card; clinic provides itemized medical receipts, digital RVG X-rays, and signed specialist certificates.
- Arrive 5 minutes early; appointments run on a zero-wait schedule.

=== COMMON PATIENT FAQS ===
- Pain-Free Care: Flavored topical numbing gel is applied before computer-guided local anesthesia so patients feel no pinch—only gentle vibration.
- Sterilization: 7-step European Class-B vacuum autoclave; individually sealed sterile pouches opened chairside in front of the patient.
- Post-Op Recovery: Written comfort roadmap from ${activeClinic.doctor}, next-morning WhatsApp check-in from the clinical desk, and complimentary healing/suture reviews.
- First Visit & Family: Pressure-free visual HD intraoral scan walkthrough; welcomes young children, anxious adults, and senior citizens.

=== FULL PARTNER CLINIC DIRECTORY (SOUTH DELHI & GURUGRAM) ===
If a patient asks about any other clinic or doctor in the network, answer accurately from this directory:
${allClinicsSummary}

=== RESPONSE GUIDELINES ===
- Keep replies crisp, structured, and easy to scan (usually 2–4 short sentences or 3–4 neat bullet points).
- Use **bold** sparingly for slot times, treatment names, or doctor names.
- Help patients narrow down the right treatment when they describe symptoms (e.g., sharp sensitivity to hot/cold -> Microscopic RCT assessment; missing tooth -> Swiss/German Implants; crooked teeth -> Clear Aligners; stains -> Laser Whitening), while noting that ${activeClinic.doctor} confirms the exact diagnosis in person.
- Whenever discussing booking, slots, or urgent pain, remind the patient they can tap the **WhatsApp** or **Call** buttons directly below in the chat.`;
}

const SEO_MARKER_REGEX =
  /<!--\s*SEO_HEAD_START\s*-->[\s\S]*?<!--\s*SEO_HEAD_END\s*-->/;

function getRequestOrigin(req: express.Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  const forwardedProto = req.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const proto = forwardedProto || req.protocol || "https";
  const host = req.get("x-forwarded-host") || req.get("host") || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function resolveClinicFromRequest(req: express.Request) {
  const querySlug =
    typeof req.query.c === "string" ? req.query.c.toLowerCase().trim() : "";
  if (querySlug && CLINICS[querySlug]) {
    return CLINICS[querySlug];
  }
  const firstSegment = req.path
    .replace(/^\/+|\/+$/g, "")
    .split("/")[0]
    ?.toLowerCase()
    .trim();
  if (firstSegment && CLINICS[firstSegment]) {
    return CLINICS[firstSegment];
  }
  return DEFAULT_CLINIC;
}

function injectClinicSeoHtml(templateHtml: string, req: express.Request): string {
  const clinic = resolveClinicFromRequest(req);
  const origin = getRequestOrigin(req);
  const canonicalPath =
    clinic.slug && clinic.slug !== "default" ? `/${clinic.slug}` : "/";
  const seoTags = buildSeoHeadTags(buildClinicSeo(clinic, origin, canonicalPath));

  if (SEO_MARKER_REGEX.test(templateHtml)) {
    return templateHtml.replace(
      SEO_MARKER_REGEX,
      `<!-- SEO_HEAD_START -->\n${seoTags}\n    <!-- SEO_HEAD_END -->`
    );
  }
  return templateHtml;
}

async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "256kb" }));

  // Lightweight security & caching hygiene headers
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });

  // Search Engine Discovery: /robots.txt
  app.get("/robots.txt", (req, res) => {
    const origin = getRequestOrigin(req);
    res
      .status(200)
      .type("text/plain; charset=utf-8")
      .setHeader("Cache-Control", "public, max-age=3600")
      .send(
        `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`
      );
  });

  // Search Engine Discovery: Dynamic Multi-Clinic /sitemap.xml
  app.get("/sitemap.xml", (req, res) => {
    const origin = getRequestOrigin(req);
    const today = new Date().toISOString().split("T")[0];
    const slugs = Object.keys(CLINICS);
    const urls = [
      `  <url>\n    <loc>${origin}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
      ...slugs.map(
        (slug) =>
          `  <url>\n    <loc>${origin}/${encodeURIComponent(slug)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`
      ),
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
    res
      .status(200)
      .type("application/xml; charset=utf-8")
      .setHeader("Cache-Control", "public, max-age=3600")
      .send(xml);
  });

  // Streaming AI Dental Concierge Endpoint (SSE)
  app.post("/api/concierge", async (req, res) => {
    const body = req.body as {
      messages?: ChatTurn[];
      clinicSlug?: string;
    };

    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const sanitizedMessages = rawMessages
      .filter(
        (m): m is ChatTurn =>
          (m?.role === "user" || m?.role === "assistant") &&
          typeof m?.content === "string" &&
          m.content.trim().length > 0
      )
      .slice(-14);

    if (sanitizedMessages.length === 0) {
      res.status(400).json({ error: "Please enter a message to continue." });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error:
          "Concierge AI service is not configured yet. Please check your GEMINI_API_KEY in Settings > Secrets, or tap WhatsApp / Call below to reach the clinic directly.",
      });
      return;
    }

    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    const contents = sanitizedMessages.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content.slice(0, 2000) }],
    }));

    try {
      const stream = await ai.models.generateContentStream({
        model: "gemini-4-hydrogen",
        contents,
        config: {
          systemInstruction: buildConciergeSystemInstruction(body.clinicSlug),
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      for await (const chunk of stream) {
        if (res.writableEnded) break;
        const delta = chunk.text;
        if (delta) {
          res.write(`data: ${JSON.stringify({ text: delta })}\n\n`);
        }
      }

      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
      }
    } catch (err: unknown) {
      console.error("[Concierge API Error]", err);
      const message =
        err instanceof Error ? err.message : "Unable to reach clinic concierge.";
      if (!res.writableEnded) {
        res.write(
          `data: ${JSON.stringify({
            error:
              message.includes("API_KEY") || message.includes("403")
                ? "Unable to authenticate with the AI concierge right now. Please check Settings > Secrets or reach us directly via WhatsApp or Call below."
                : "I encountered a brief connection hiccup. Please try sending your question again, or tap WhatsApp / Call below for immediate reception support.",
          })}\n\n`
        );
        res.end();
      }
    }
  });

  // Vite dev middleware or production static serving with per-clinic SSR SEO injection
  if (process.env.NODE_ENV !== "production") {
    app.use("/src/assets", (_req, res, next) => {
      res.setHeader("Cache-Control", "public, max-age=86400");
      next();
    });

    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);

    app.get("*", async (req, res, next) => {
      if (req.path.startsWith("/api/")) {
        next();
        return;
      }
      try {
        const indexPath = path.resolve(__dirname, "index.html");
        const rawHtml = fs.readFileSync(indexPath, "utf-8");
        const seoInjectedHtml = injectClinicSeoHtml(rawHtml, req);
        const transformedHtml = await vite.transformIndexHtml(
          req.originalUrl,
          seoInjectedHtml
        );
        res
          .status(200)
          .setHeader("Content-Type", "text/html; charset=utf-8")
          .setHeader("Cache-Control", "no-cache")
          .end(transformedHtml);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, "dist");
    const distIndexPath = path.join(distPath, "index.html");
    const cachedDistHtml = fs.existsSync(distIndexPath)
      ? fs.readFileSync(distIndexPath, "utf-8")
      : "";

    app.use(
      express.static(distPath, {
        index: false,
        maxAge: "1y",
        immutable: true,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith(".html")) {
            res.setHeader("Cache-Control", "no-cache");
          }
        },
      })
    );

    app.get("*", (req, res) => {
      const htmlTemplate =
        cachedDistHtml || fs.readFileSync(distIndexPath, "utf-8");
      const finalHtml = injectClinicSeoHtml(htmlTemplate, req);
      res
        .status(200)
        .setHeader("Content-Type", "text/html; charset=utf-8")
        .setHeader(
          "Cache-Control",
          "public, max-age=300, stale-while-revalidate=600"
        )
        .send(finalHtml);
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
