import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  calculateEicrQuote,
  generateQuoteRef,
  isValidPropertyType,
} from "@/lib/eicrPricing";
import { generateEicrQuotePdf, getQuotePdfFilename } from "@/lib/generateEicrQuotePdf";

const EMAIL_REGEX = /^[^\s@,;<>()[\]\\]+@[^\s@,;<>()[\]\\]+\.[^\s@,;<>()[\]\\]{2,}$/;
const QUOTE_REF_REGEX = /^EICR-\d{6}-\d{2}$/;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateLimitMap.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(ip, recent);

  // Prevent unbounded growth on long-lived instances
  if (rateLimitMap.size > 1000) {
    for (const [key, timestamps] of rateLimitMap) {
      if (timestamps.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        rateLimitMap.delete(key);
      }
    }
  }
  return false;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

async function loadLogoPng(): Promise<Uint8Array | undefined> {
  try {
    const buf = await readFile(path.join(process.cwd(), "public", "header.png"));
    return new Uint8Array(buf);
  } catch {
    return undefined;
  }
}

export async function POST(req: Request) {
  try {
    // Basic same-origin check when Origin header is present
    const origin = req.headers.get("origin");
    const host = req.headers.get("host");
    if (origin && host) {
      try {
        const originHost = new URL(origin).host;
        if (originHost !== host) {
          return NextResponse.json({ error: "Forbidden." }, { status: 403 });
        }
      } catch {
        return NextResponse.json({ error: "Forbidden." }, { status: 403 });
      }
    }

    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many quote requests. Please wait a few minutes or call 07837 877744." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Silent honeypot trap for automated spam bots
    if (typeof body?.companyWebsite === "string" && body.companyWebsite.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const isWhatsAppCopy = body?.channel === "whatsapp";

    const cleanName = cleanText(body?.customerName, 120);
    const cleanEmail = cleanText(body?.customerEmail, 254);
    const trimmedPhone = cleanText(body?.customerPhone, 30);
    const trimmedMessage = cleanText(body?.customerMessage, 1500);
    const cleanStreet = cleanText(body?.streetAddress, 160);
    const cleanTown = cleanText(body?.town, 100);
    const cleanPostcode = cleanText(body?.postcode, 16).toUpperCase();

    if (!cleanName) {
      return NextResponse.json({ error: "Full name is required." }, { status: 400 });
    }
    if (isWhatsAppCopy) {
      if (cleanEmail && (!EMAIL_REGEX.test(cleanEmail) || /[\r\n]/.test(cleanEmail))) {
        return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
      }
    } else if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail) || /[\r\n]/.test(cleanEmail)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!cleanStreet) {
      return NextResponse.json({ error: "Street address is required." }, { status: 400 });
    }
    if (!cleanTown) {
      return NextResponse.json({ error: "Town / City is required." }, { status: 400 });
    }
    if (!cleanPostcode) {
      return NextResponse.json({ error: "Property postcode is required." }, { status: 400 });
    }

    const rawPropertyType = body?.propertyType;
    if (!isValidPropertyType(rawPropertyType)) {
      return NextResponse.json({ error: "Invalid property type." }, { status: 400 });
    }

    const bedroomsNum = Number(body?.bedrooms);
    const consumerUnitsNum = Number(body?.consumerUnits);
    if (
      !Number.isInteger(bedroomsNum) ||
      bedroomsNum < 1 ||
      bedroomsNum > 7 ||
      !Number.isInteger(consumerUnitsNum) ||
      consumerUnitsNum < 1 ||
      consumerUnitsNum > 4
    ) {
      return NextResponse.json({ error: "Invalid property specification." }, { status: 400 });
    }

    // Recalculate quote authoritatively on the server to prevent price tampering
    const quote = calculateEicrQuote(bedroomsNum, consumerUnitsNum);
    const safeQuoteRef =
      typeof body?.quoteRef === "string" && QUOTE_REF_REGEX.test(body.quoteRef.trim())
        ? body.quoteRef.trim()
        : generateQuoteRef();
    const serverDate = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email service not configured yet (missing RESEND_API_KEY)." },
        { status: 500 }
      );
    }

    const addressLine = [cleanStreet, cleanTown, cleanPostcode].filter(Boolean).join(", ");
    const formattedPrice = quote.price.toFixed(2);
    const isVisitRequest = quote.requiresVisit;

    const logoBytes = await loadLogoPng();
    const pdfBytes = await generateEicrQuotePdf(
      {
        quoteRef: safeQuoteRef,
        date: serverDate,
        customerName: cleanName,
        customerEmail: cleanEmail,
        customerPhone: trimmedPhone,
        customerMessage: trimmedMessage,
        streetAddress: cleanStreet,
        town: cleanTown,
        postcode: cleanPostcode,
        propertyType: rawPropertyType,
        bedLabel: quote.bedLabel,
        cuLabel: quote.cuLabel,
        price: quote.price,
        requiresVisit: isVisitRequest,
      },
      logoBytes
    );
    const pdfFilename = getQuotePdfFilename(safeQuoteRef);
    const pdfBase64 = Buffer.from(pdfBytes).toString("base64");

    const messageBlock = trimmedMessage
      ? `
        <div style="background:#f1f5f9; border-left: 3px solid #2E3338; padding:12px 14px; border-radius:4px; margin:16px 0;">
          <p style="margin:0 0 4px; font-size:12px; font-weight:bold; text-transform:uppercase; color:#475569;">Customer Message</p>
          <p style="margin:0; font-size:14px; color:#1e293b; white-space:pre-line;">${escapeHtml(trimmedMessage)}</p>
        </div>
      `
      : "";

    const whatsAppBanner = isWhatsAppCopy
      ? `
        <div style="background:#ecfdf5; border:1px solid #34d399; color:#065f46; padding:12px 14px; border-radius:6px; font-size:13px; margin-bottom:18px;">
          <strong>Received on WhatsApp:</strong> This customer clicked to send their quote request via WhatsApp. A formal PDF copy is attached for your records.
        </div>
      `
      : "";

    const html = `
      <div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 640px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
        ${whatsAppBanner}
        <div style="display:flex; justify-content:space-between; border-bottom: 1px solid #cbd5e1; padding-bottom: 16px;">
          <div>
            <h2 style="margin:0; color:#2E3338;">Harrogate Electrical</h2>
            <p style="margin:4px 0 0; font-size:12px; color:#64748b;">
              Harrogate Electrical Limited · 3 Harlow Crescent, Harrogate, HG2 0AP<br/>
              josh@harrogateelectrical.co.uk · 07837 877744 / 07491 327367
            </p>
          </div>
          <div style="text-align:right;">
            <strong>${isVisitRequest ? "VISIT REQUEST" : "QUOTE"} ${escapeHtml(safeQuoteRef)}</strong><br/>
            <span style="font-size:12px; color:#64748b;">${escapeHtml(serverDate)}</span>
          </div>
        </div>

        <p style="margin-top:20px; font-size:14px; line-height:1.6;">
          <strong>Prepared for:</strong> ${escapeHtml(cleanName)}<br/>
          ${cleanEmail ? `<strong>Email:</strong> ${escapeHtml(cleanEmail)}<br/>` : ""}
          ${trimmedPhone ? `<strong>Phone:</strong> ${escapeHtml(trimmedPhone)}<br/>` : ""}
          <strong>Property:</strong> ${escapeHtml(addressLine)}
        </p>

        ${messageBlock}

        <div style="background:#f8fafc; padding:16px; border-radius:6px; margin:20px 0;">
          <p style="margin:0; font-weight:bold;">
            Electrical Installation Condition Report (EICR) — ${escapeHtml(rawPropertyType)} (${escapeHtml(quote.bedLabel)}, ${escapeHtml(quote.cuLabel)})
          </p>
          <p style="margin:8px 0 0; font-size:22px; font-weight:bold; color:#2E3338;">
            ${isVisitRequest ? "Free On-Site Quote Visit" : `Total: £${formattedPrice}`}
          </p>
          <p style="margin:6px 0 0; font-size:12px; color:#475569;">
            A formal PDF copy (${escapeHtml(pdfFilename)}) is attached to this email.
          </p>
        </div>

        ${
          !isVisitRequest
            ? `<div style="background:#fffbeb; border:1px solid #fcd34d; color:#78350f; padding:12px 14px; border-radius:6px; font-size:12px; margin-bottom:18px;">
                <strong>Please note:</strong> This fixed price is based on honest completion of the quote form. Any additional rooms and/or consumer units found on site will incur additional charges.
              </div>`
            : ""
        }

        <p style="font-size:13px; font-weight:bold; margin-bottom:6px;">Standard EICR Scope (BS 7671):</p>
        <ul style="font-size:13px; color:#334155; padding-left:18px; line-height:1.5;">
          <li>100% of accessible electrical circuits tested.</li>
          <li>100% visual inspection of accessible electrical accessories.</li>
          <li>Approximately 25% of accessory connections checked internally.</li>
          <li><strong>Care &amp; Downlights:</strong> We always aim not to cause any damage during testing. We generally do not inspect 25% of downlight connections due to damage risk and volume, inspecting them where possible and easy to do so without damage.</li>
          <li><strong>Painted / Filled-in Accessories:</strong> If switches or sockets are painted/filled into the wall, we may need to score around them for access; we may reduce points checked where this applies, though minor paint flaking can occasionally be unavoidable.</li>
          <li>Digital EICR certificate issued upon completion.</li>
        </ul>

        <p style="font-size:12px; color:#64748b; margin-top:20px; border-top:1px solid #e2e8f0; padding-top:14px;">
          Please note, unless specifically stated this quote does not include remedial works or any making good such as filling wall chases or decorative work. Any alterations to this quote can be discussed over the phone without a follow-up visit. To accept or discuss this ${isVisitRequest ? "request" : "quotation"}, simply reply to this email or call/WhatsApp 07837 877744.<br/><br/>
          <strong>Company Registration Number: 15703596</strong>
        </p>
      </div>
    `;

    const baseSubject = isVisitRequest
      ? `EICR On-Site Quote Visit Request (${safeQuoteRef}) | Harrogate Electrical`
      : `EICR Fixed Quote (${safeQuoteRef}) — £${formattedPrice} | Harrogate Electrical`;
    const subject = isWhatsAppCopy ? `[Received on WhatsApp] ${baseSubject}` : baseSubject;

    const resendPayload: Record<string, unknown> = {
      from: "Harrogate Electrical <josh@harrogateelectrical.co.uk>",
      to: isWhatsAppCopy ? ["josh@harrogateelectrical.co.uk"] : [cleanEmail],
      reply_to: isWhatsAppCopy ? cleanEmail || "josh@harrogateelectrical.co.uk" : "josh@harrogateelectrical.co.uk",
      subject,
      html,
      attachments: [
        {
          filename: pdfFilename,
          content: pdfBase64,
        },
      ],
    };

    if (!isWhatsAppCopy) {
      resendPayload.bcc = ["josh@harrogateelectrical.co.uk"];
    }

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(resendPayload),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      console.error("[send-eicr-quote] Resend API error:", resendRes.status, errText);
      return NextResponse.json(
        { error: "Unable to send quote email right now. Please try again or call 07837 877744." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, filename: pdfFilename });
  } catch (err) {
    console.error("[send-eicr-quote] Unexpected error:", err);
    return NextResponse.json({ error: "Failed to process quote request." }, { status: 500 });
  }
}
