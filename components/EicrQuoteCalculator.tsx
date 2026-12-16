"use client";

import React, { useRef, useState } from "react";
import {
  LOCAL_POSTCODE_PREFIXES,
  PROPERTY_TYPES,
  calculateEicrQuote,
  generateQuoteRef,
  type PropertyType,
} from "@/lib/eicrPricing";

type BookingChannel = "whatsapp" | "email" | null;

function checkPostcode(raw: string): "empty" | "local" | "outside" {
  const clean = raw.trim().toUpperCase().replace(/\s+/g, "");
  if (!clean) return "empty";
  return LOCAL_POSTCODE_PREFIXES.some((p) => clean.startsWith(p)) ? "local" : "outside";
}

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.849L0 24l6.335-1.505A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.001-1.366l-.36-.214-3.727.977.994-3.63-.235-.374A9.818 9.818 0 1112 21.818z" />
  </svg>
);

const MailIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

export default function EicrQuoteCalculator() {
  const [propertyType, setPropertyType] = useState<PropertyType>("Semi-Detached");
  const [bedrooms, setBedrooms] = useState<number>(3); // 7 = 7+
  const [consumerUnits, setConsumerUnits] = useState<number>(1); // 4 = 4+
  const [postcode, setPostcode] = useState<string>("");
  const [postcodeError, setPostcodeError] = useState<string | null>(null);

  const [bookingChannel, setBookingChannel] = useState<BookingChannel>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [town, setTown] = useState("");
  const [customerMessage, setCustomerMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [quoteRef] = useState(() => generateQuoteRef());

  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const postcodeInputRef = useRef<HTMLInputElement>(null);

  const { price: rawPrice, requiresVisit, bedLabel, cuLabel } = calculateEicrQuote(
    bedrooms,
    consumerUnits
  );
  const postcodeStatus = checkPostcode(postcode);

  const todayFormatted = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  function selectChannel(channel: Exclude<BookingChannel, null>) {
    setStatusMessage(null);
    setBookingChannel((current) => (current === channel ? null : channel));
  }

  function buildWhatsAppMessage() {
    const addressLine = [streetAddress.trim(), town.trim(), postcode.trim().toUpperCase()]
      .filter(Boolean)
      .join(", ");

    const lines: string[] = [];

    if (requiresVisit) {
      lines.push("Hi Josh, I'd like to arrange a free on-site EICR quote visit:");
      lines.push("");
      lines.push("*HARROGATE ELECTRICAL — ON-SITE QUOTE REQUEST*");
      lines.push(`Ref: ${quoteRef} | ${todayFormatted}`);
    } else {
      lines.push("Hi Josh, I'd like to book an EICR using this formal quote:");
      lines.push("");
      lines.push("*HARROGATE ELECTRICAL — FORMAL QUOTE*");
      lines.push(`QUOTE ${quoteRef} | ${todayFormatted}`);
    }

    lines.push("Harrogate Electrical Limited · 3 Harlow Crescent, Harrogate, HG2 0AP");
    lines.push("josh@harrogateelectrical.co.uk · www.harrogateelectrical.co.uk");

    lines.push("");
    lines.push("*Prepared For*");
    lines.push(`Name: ${customerName.trim()}`);
    lines.push(`Property: ${addressLine}`);
    if (customerEmail.trim()) lines.push(`Email: ${customerEmail.trim()}`);
    if (customerPhone.trim()) lines.push(`Phone: ${customerPhone.trim()}`);

    if (customerMessage.trim()) {
      lines.push("");
      lines.push("*Customer Message*");
      lines.push(customerMessage.trim());
    }

    lines.push("");
    lines.push("*Quote Details*");
    lines.push(
      `1 x Electrical Installation Condition Report (EICR) — ${propertyType} (${bedLabel}, ${cuLabel})`
    );
    lines.push(
      requiresVisit
        ? "*Estimate:* Free On-Site Quote Visit"
        : `*GBP Total:* £${rawPrice.toFixed(2)}`
    );

    lines.push("");
    lines.push("*Standard EICR Scope (BS 7671):*");
    lines.push("• 100% of accessible electrical circuits tested.");
    lines.push("• 100% visual inspection of accessible electrical accessories.");
    lines.push(
      "• Approximately 25% of accessory connections checked internally (switches, sockets, etc.)."
    );
    lines.push(
      "• *Care & Downlights:* We always aim not to cause any damage during testing. We generally do not inspect 25% of downlight connections due to clip damage risk and volume, inspecting them only where easy and safe to do so without damage."
    );
    lines.push(
      "• *Painted / Filled-in Accessories:* Where switches or sockets are painted or filled into the wall, we may need to score around the edges for access. We may reduce the number of points opened where this applies, though minor decorative damage or paint flaking can occasionally be unavoidable."
    );
    lines.push("• Digital EICR certificate issued upon completion.");

    lines.push("");
    if (!requiresVisit) {
      lines.push(
        "*Please note:* This fixed price is based on honest completion of the quote form. Any additional rooms and/or consumer units found on site will incur additional charges."
      );
      lines.push("");
    }
    lines.push(
      "Unless specifically stated, this quote does not include remedial works or any making good such as filling wall chases or decorative work. Any remedial works required will be quoted separately with no obligation."
    );
    lines.push(
      "Any alterations to this quote can be made without a follow-up visit and can be discussed in more detail over the phone."
    );
    lines.push("Company Registration Number: 15703596");

    return lines.join("\n");
  }

  async function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!bookingChannel) return;

    if (!postcode.trim()) {
      setPostcodeError("Please enter the property postcode before sending.");
      setStatusMessage({ type: "error", text: "Please enter the property postcode (step 4)." });
      postcodeInputRef.current?.focus();
      postcodeInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (!customerName.trim() || !streetAddress.trim() || !town.trim()) {
      setStatusMessage({
        type: "error",
        text: "Please complete all required customer and address fields.",
      });
      return;
    }

    if (bookingChannel === "whatsapp") {
      const waUrl = `https://wa.me/447837877744?text=${encodeURIComponent(buildWhatsAppMessage())}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      // Silently email Josh a PDF copy marked as received on WhatsApp
      fetch("/api/send-eicr-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          channel: "whatsapp",
          quoteRef,
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          customerPhone: customerPhone.trim(),
          customerMessage: customerMessage.trim(),
          companyWebsite,
          streetAddress: streetAddress.trim(),
          town: town.trim(),
          postcode: postcode.trim().toUpperCase(),
          propertyType,
          bedrooms,
          consumerUnits,
        }),
      }).catch(() => {
        // Non-blocking background copy; WhatsApp is already open
      });

      setStatusMessage({
        type: "success",
        text: "WhatsApp opened with your formal quote and message ready to send to Josh.",
      });
      return;
    }

    if (!customerEmail.trim()) {
      setStatusMessage({
        type: "error",
        text: "Please enter your email address first.",
      });
      return;
    }

    setSending(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/send-eicr-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quoteRef,
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          customerPhone: customerPhone.trim(),
          customerMessage: customerMessage.trim(),
          companyWebsite,
          streetAddress: streetAddress.trim(),
          town: town.trim(),
          postcode: postcode.trim().toUpperCase(),
          propertyType,
          bedrooms,
          consumerUnits,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send quote.");

      setStatusMessage({
        type: "success",
        text: requiresVisit
          ? `Visit request & PDF sent to Josh (confirmation sent to ${customerEmail.trim()}).`
          : `Formal quote PDF & message emailed to ${customerEmail.trim()} (copy sent to Josh).`,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setStatusMessage({ type: "error", text: message });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="print:hidden rounded-2xl bg-[#2E3338] border border-white/10 p-6 sm:p-8 text-white shadow-xl">
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#75F8FE]/10 border border-[#75F8FE]/30 px-3 py-1 text-xs font-semibold text-[#75F8FE]">
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
            Instant Fixed-Price Estimate
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight">
            EICR Quote Calculator
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Plain-English fixed pricing for domestic properties across Harrogate &amp; North Yorkshire.
          </p>
        </div>

        {/* 1. Property Type */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-200 mb-2">
            1. Property Type
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PROPERTY_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setPropertyType(type)}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition border ${
                  propertyType === type
                    ? "bg-[#75F8FE] text-[#2E3338] border-[#75F8FE]"
                    : "bg-[#3A4148] text-slate-200 border-white/10 hover:border-[#75F8FE]/50"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Need an HMO or commercial EICR? We quote those separately—just call or WhatsApp us.
          </p>
        </div>

        {/* 2. Bedrooms */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-200 mb-2">
            2. Number of Bedrooms
          </label>
          <div className="grid grid-cols-7 gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setBedrooms(num)}
                className={`rounded-xl py-2.5 text-sm font-bold transition border ${
                  bedrooms === num
                    ? "bg-[#75F8FE] text-[#2E3338] border-[#75F8FE]"
                    : "bg-[#3A4148] text-slate-200 border-white/10 hover:border-[#75F8FE]/50"
                }`}
              >
                {num === 7 ? "7+" : num}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Consumer Units */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-200 mb-2">
            3. Number of Fuse Boards (Consumer Units)
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setConsumerUnits(num)}
                className={`rounded-xl py-2.5 text-sm font-bold transition border ${
                  consumerUnits === num
                    ? "bg-[#75F8FE] text-[#2E3338] border-[#75F8FE]"
                    : "bg-[#3A4148] text-slate-200 border-white/10 hover:border-[#75F8FE]/50"
                }`}
              >
                {num === 4 ? "4+" : num}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Postcode (Mandatory) */}
        <div className="mb-6">
          <label htmlFor="eicr-postcode" className="block text-sm font-semibold text-slate-200 mb-2">
            4. Property Postcode <span className="text-[#75F8FE]">*</span>
          </label>
          <input
            id="eicr-postcode"
            ref={postcodeInputRef}
            type="text"
            required
            form={bookingChannel ? "eicr-booking-form" : undefined}
            value={postcode}
            onChange={(e) => {
              setPostcode(e.target.value);
              if (postcodeError) setPostcodeError(null);
            }}
            placeholder="e.g. HG1 1AA"
            className={`w-full sm:w-56 rounded-xl bg-[#3A4148] border px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none ${
              postcodeError
                ? "border-red-400 focus:border-red-400"
                : "border-white/10 focus:border-[#75F8FE]"
            }`}
          />
          {postcodeError && (
            <p className="mt-1.5 text-xs font-medium text-red-400">{postcodeError}</p>
          )}
          {!postcodeError && postcodeStatus === "local" && (
            <p className="mt-1.5 text-xs font-medium text-[#75F8FE]">
              ✓ Great — you’re right in our local Harrogate &amp; North Yorkshire service area.
            </p>
          )}
          {!postcodeError && postcodeStatus === "outside" && (
            <p className="mt-1.5 text-xs text-amber-300">
              That looks slightly outside our usual patch—drop us a quick message and we’ll let you know if we can cover it.
            </p>
          )}
        </div>

        {/* Result & Book Box */}
        <div className="rounded-xl bg-[#3A4148] border border-white/10 p-5">
          {requiresVisit ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#75F8FE]">
                Larger Property — Over a Day’s Testing
              </p>
              <p className="mt-1 text-2xl font-extrabold text-white">
                Free On-Site Quote Visit
              </p>
              <p className="mt-1 text-sm text-slate-300">
                Properties above £395 ({bedLabel}, {cuLabel}) typically take more than a day to test thoroughly, so we prefer to pop round and give you an accurate fixed quote.
              </p>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#75F8FE]">
                  Your Fixed EICR Price
                </p>
                <p className="text-4xl font-extrabold text-white mt-0.5">£{rawPrice}</p>
                <p className="text-xs text-slate-300 mt-1">
                  {propertyType} · {bedLabel} · {cuLabel}
                </p>
              </div>
              <p className="text-xs text-slate-300 sm:max-w-[230px]">
                Includes full BS 7671 inspection &amp; digital EICR certificate. Any remedial work is quoted separately with no obligation.
              </p>
            </div>
          )}

          {/* Prominent Fixed-Price Accuracy Notice */}
          {!requiresVisit && (
            <div className="mt-4 rounded-lg bg-amber-400/10 border border-amber-300/30 px-3.5 py-2.5 text-xs text-amber-100 leading-relaxed">
              <strong className="font-semibold text-amber-200">Please note:</strong> Fixed price is
              based on honest completion of this form. Any additional rooms and/or consumer units
              found on site will incur additional charges.
            </div>
          )}

          {/* Primary Booking CTAs (WhatsApp or Email) */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => selectChannel("whatsapp")}
              aria-expanded={bookingChannel === "whatsapp"}
              className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold py-3 px-4 text-sm transition cursor-pointer ${
                bookingChannel === "whatsapp" ? "ring-2 ring-white ring-offset-2 ring-offset-[#3A4148]" : ""
              }`}
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              {requiresVisit ? "Arrange via WhatsApp" : "Book via WhatsApp"}
            </button>
            <button
              type="button"
              onClick={() => selectChannel("email")}
              aria-expanded={bookingChannel === "email"}
              className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#75F8FE] hover:bg-[#5cecf3] text-[#2E3338] font-bold py-3 px-4 text-sm transition cursor-pointer ${
                bookingChannel === "email" ? "ring-2 ring-white ring-offset-2 ring-offset-[#3A4148]" : ""
              }`}
            >
              <MailIcon className="w-4 h-4 shrink-0" />
              {requiresVisit ? "Arrange via Email" : "Book via Email"}
            </button>
          </div>

          {/* Customer Details Form (prompted by clicking WhatsApp or Email) */}
          {bookingChannel && (
            <form
              id="eicr-booking-form"
              onSubmit={handleBookingSubmit}
              className="mt-5 pt-4 border-t border-white/10 space-y-3"
            >
              <div>
                <p className="text-sm font-semibold text-white">
                  {bookingChannel === "whatsapp"
                    ? requiresVisit
                      ? "Enter your details to send your visit request on WhatsApp"
                      : "Enter your details to send your formal quote via WhatsApp"
                    : requiresVisit
                      ? "Enter your details to email your visit request & PDF"
                      : "Enter your details to email your formal PDF quote"}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  {bookingChannel === "whatsapp"
                    ? "This pre-fills a WhatsApp message to Josh with your formal quote and your notes."
                    : "Generates your formal A4 PDF quote and emails it along with your message to both you and Josh."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name * (e.g. Jane Smith)"
                  className="rounded-lg bg-[#2E3338] border border-white/10 px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#75F8FE]"
                />
                <input
                  type="email"
                  required={bookingChannel === "email"}
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder={
                    bookingChannel === "email"
                      ? "Email * (e.g. jane@example.com)"
                      : "Email (optional)"
                  }
                  className="rounded-lg bg-[#2E3338] border border-white/10 px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#75F8FE]"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Phone Number (optional)"
                  className="rounded-lg bg-[#2E3338] border border-white/10 px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#75F8FE]"
                />
                <input
                  type="text"
                  required
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  placeholder="Street Address * (e.g. 14 High St)"
                  className="rounded-lg bg-[#2E3338] border border-white/10 px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#75F8FE]"
                />
                <input
                  type="text"
                  required
                  value={town}
                  onChange={(e) => setTown(e.target.value)}
                  placeholder="Town / City * (e.g. Harrogate)"
                  className="sm:col-span-2 rounded-lg bg-[#2E3338] border border-white/10 px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#75F8FE]"
                />
              </div>

              <textarea
                rows={3}
                maxLength={1500}
                value={customerMessage}
                onChange={(e) => setCustomerMessage(e.target.value)}
                placeholder="Your message / preferred dates or access notes (optional)"
                className="w-full rounded-lg bg-[#2E3338] border border-white/10 px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#75F8FE] resize-y"
              />

              {/* Honeypot field to catch automated form spam */}
              <input
                type="text"
                name="companyWebsite"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={companyWebsite}
                onChange={(e) => setCompanyWebsite(e.target.value)}
                className="hidden"
              />

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                {bookingChannel === "whatsapp" ? (
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold py-2.5 px-4 text-sm transition cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    {requiresVisit
                      ? "Send Visit Request on WhatsApp"
                      : "Send Formal Quote on WhatsApp"}
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={sending}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#75F8FE] hover:bg-[#5cecf3] disabled:opacity-60 text-[#2E3338] font-bold py-2.5 px-4 text-sm transition cursor-pointer"
                  >
                    <MailIcon className="w-4 h-4 shrink-0" />
                    {sending
                      ? "Generating PDF & Sending..."
                      : requiresVisit
                        ? "Email Visit Request & PDF"
                        : "Email Formal PDF Quote"}
                  </button>
                )}

                {!requiresVisit && (
                  <button
                    type="button"
                    onClick={() => setShowPreview((v) => !v)}
                    className="rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold py-2.5 px-4 text-sm transition cursor-pointer"
                  >
                    {showPreview ? "Hide A4 Preview" : "Preview / Print A4 PDF"}
                  </button>
                )}
              </div>

              {statusMessage && (
                <p
                  className={`text-xs font-medium leading-relaxed ${
                    statusMessage.type === "success" ? "text-[#22C55E]" : "text-red-400"
                  }`}
                >
                  {statusMessage.text}
                </p>
              )}
            </form>
          )}

          {/* Quick link to A4 preview even before choosing WhatsApp/Email */}
          {!requiresVisit && !bookingChannel && (
            <div className="mt-4 pt-3 border-t border-white/10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowPreview((v) => !v)}
                className="text-xs font-semibold text-[#75F8FE] hover:underline cursor-pointer"
              >
                {showPreview ? "Hide A4 Quote Preview" : "Preview / Print Formal A4 Quote (PDF)"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Printable A4 Formal Quote Preview */}
      {!requiresVisit && showPreview && (
        <div className="mt-6 bg-white text-slate-900 rounded-xl shadow-2xl p-8 sm:p-10 print:mt-0 print:shadow-none print:rounded-none print:p-0">
          <div className="print:hidden flex justify-end mb-4">
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-lg bg-[#2E3338] text-white text-xs font-bold px-4 py-2 hover:bg-black cursor-pointer"
            >
              Print / Save as PDF
            </button>
          </div>

          <div className="flex justify-between items-start border-b border-slate-200 pb-6">
            <div>
              <h3 className="text-2xl font-extrabold text-[#2E3338]">Harrogate Electrical</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Harrogate Electrical Limited<br />
                3 Harlow Crescent, Harrogate, HG2 0AP<br />
                josh@harrogateelectrical.co.uk · www.harrogateelectrical.co.uk<br />
                07837 877744 / 07491 327367
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-extrabold text-[#2E3338]">QUOTE {quoteRef}</p>
              <p className="text-xs text-slate-600 mt-1">{todayFormatted}</p>
            </div>
          </div>

          <div className="mt-6 text-sm">
            <p className="font-bold text-slate-900">{customerName.trim() || "Customer Name"}</p>
            <p className="text-slate-600">
              {streetAddress.trim() || "Property Address"}
              {town.trim() ? `, ${town.trim()}` : ""}
              {postcode.trim() ? `, ${postcode.trim().toUpperCase()}` : ""}
            </p>
            {customerPhone.trim() && (
              <p className="text-slate-600 text-xs mt-0.5">{customerPhone.trim()}</p>
            )}
          </div>

          <table className="w-full mt-6 text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-800 text-left text-xs uppercase text-slate-600">
                <th className="py-2 pr-3">Qty</th>
                <th className="py-2 pr-3">Details</th>
                <th className="py-2 text-right">Total (£)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200 align-top">
                <td className="py-4 pr-3 font-medium">1</td>
                <td className="py-4 pr-3 space-y-2">
                  <p className="font-bold text-slate-900">
                    Electrical Installation Condition Report (EICR) — {propertyType} ({bedLabel}, {cuLabel})
                  </p>
                  <p className="text-xs font-semibold text-slate-800 pt-1">Standard EICR Scope (BS 7671):</p>
                  <ul className="list-disc pl-4 text-xs text-slate-700 space-y-1">
                    <li>100% of accessible electrical circuits tested.</li>
                    <li>100% visual inspection of accessible electrical accessories.</li>
                    <li>Approximately 25% of accessory connections checked internally (switches, sockets, etc.).</li>
                    <li>
                      <strong>Care &amp; Downlights:</strong> We always aim not to cause any damage during testing. We generally do not inspect 25% of downlight connections due to clip damage risk and volume, inspecting them only where easy and safe to do so without damage.
                    </li>
                    <li>
                      <strong>Painted / Filled-in Accessories:</strong> Where switches or sockets are painted or filled into the wall, we may need to score around the edges for access. We may reduce the number of points opened where this applies, though minor decorative damage or paint flaking can occasionally be unavoidable.
                    </li>
                    <li>Digital EICR certificate issued upon completion.</li>
                  </ul>
                </td>
                <td className="py-4 text-right font-bold">{rawPrice.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-4 flex justify-end">
            <div className="text-right">
              <p className="text-xs text-slate-500 uppercase">GBP Total</p>
              <p className="text-2xl font-extrabold text-[#2E3338]">£{rawPrice.toFixed(2)}</p>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200 text-xs text-slate-600 space-y-2">
            <p className="font-semibold text-slate-800">
              Please note: This fixed price is based on honest completion of the quote form. Any
              additional rooms and/or consumer units found on site will incur additional charges.
            </p>
            <p>
              Unless specifically stated this quote does not include remedial works or any making good such as filling wall chases or decorative work. Any remedial works required will be quoted separately with no obligation.
            </p>
            <p>
              Any alterations to this quote can be made without a follow-up visit and can be discussed in more detail over the phone. If you would like to proceed with the above quotation or have any other queries please contact us via phone or email.
            </p>
            <p className="pt-2 font-semibold text-slate-700">
              Company Registration Number: 15703596
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
