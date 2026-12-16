import { PDFDocument, PDFFont, StandardFonts, rgb } from "pdf-lib";

export interface EicrQuotePdfData {
  quoteRef: string;
  date: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  customerMessage?: string;
  streetAddress: string;
  town: string;
  postcode: string;
  propertyType: string;
  bedLabel: string;
  cuLabel: string;
  price: number;
  requiresVisit?: boolean;
}

const WIN_ANSI_EXTRA = new Set([
  0x20ac, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021, 0x02c6, 0x2030,
  0x0160, 0x2039, 0x0152, 0x017d, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022,
  0x2013, 0x2014, 0x02dc, 0x2122, 0x0161, 0x203a, 0x0153, 0x017e, 0x0178,
]);

function sanitizePdfText(input: string): string {
  const normalised = input.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  let out = "";
  for (const ch of normalised) {
    const code = ch.codePointAt(0) ?? 32;
    if (ch === "\n" || ch === "\t") {
      out += ch === "\t" ? "  " : "\n";
    } else if ((code >= 0x20 && code <= 0x7e) || (code >= 0xa0 && code <= 0xff) || WIN_ANSI_EXTRA.has(code)) {
      out += ch;
    } else {
      out += " ";
    }
  }
  return out;
}

function wrapText(text: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const safe = sanitizePdfText(text);
  const paragraphs = safe.split("\n");
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }

    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = `${current} ${words[i]}`;
      if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }

  return lines;
}

export function getQuotePdfFilename(quoteRef: string): string {
  const safeRef = quoteRef.replace(/[^A-Za-z0-9_-]/g, "") || "EICR";
  return `Harrogate-Electrical-Quote-${safeRef}.pdf`;
}

export async function generateEicrQuotePdf(
  data: EicrQuotePdfData,
  logoPngBytes?: Uint8Array
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4 portrait
  const { width, height } = page.getSize();

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Brand colours
  const darkSlate = rgb(46 / 255, 51 / 255, 56 / 255); // #2E3338
  const cyan = rgb(117 / 255, 248 / 255, 254 / 255); // #75F8FE
  const slate900 = rgb(15 / 255, 23 / 255, 42 / 255);
  const slate700 = rgb(51 / 255, 65 / 255, 85 / 255);
  const slate500 = rgb(100 / 255, 116 / 255, 139 / 255);
  const borderLight = rgb(226 / 255, 232 / 255, 240 / 255);
  const softBg = rgb(248 / 255, 250 / 255, 252 / 255);
  const amberBg = rgb(255 / 255, 251 / 255, 235 / 255);
  const amberBorder = rgb(245 / 255, 158 / 255, 11 / 255);
  const amberText = rgb(120 / 255, 53 / 255, 15 / 255);

  const margin = 46;
  const contentWidth = width - margin * 2;
  const isVisit = Boolean(data.requiresVisit);
  const safePrice = Number.isFinite(Number(data.price)) ? Number(data.price) : 0;

  // Top brand accent strip
  page.drawRectangle({ x: 0, y: height - 10, width, height: 10, color: darkSlate });
  page.drawRectangle({ x: 0, y: height - 13, width, height: 3, color: cyan });

  let y = height - 42;

  // Header left: logo or title + company details
  let headerLeftBottomY = y;
  if (logoPngBytes) {
    try {
      const logoImg = await pdfDoc.embedPng(logoPngBytes);
      const targetHeight = 44;
      const scale = targetHeight / logoImg.height;
      const targetWidth = logoImg.width * scale;
      page.drawImage(logoImg, {
        x: margin,
        y: y - targetHeight + 10,
        width: targetWidth,
        height: targetHeight,
      });
      headerLeftBottomY = y - targetHeight - 4;
    } catch {
      page.drawText("Harrogate Electrical", {
        x: margin,
        y: y - 10,
        size: 20,
        font: fontBold,
        color: darkSlate,
      });
      headerLeftBottomY = y - 24;
    }
  } else {
    page.drawText("Harrogate Electrical", {
      x: margin,
      y: y - 10,
      size: 20,
      font: fontBold,
      color: darkSlate,
    });
    headerLeftBottomY = y - 24;
  }

  const companyLines = [
    "Harrogate Electrical Limited",
    "3 Harlow Crescent, Harrogate, HG2 0AP",
    "josh@harrogateelectrical.co.uk · www.harrogateelectrical.co.uk",
    "07837 877744 / 07491 327367",
  ];
  let cy = headerLeftBottomY;
  for (const line of companyLines) {
    page.drawText(sanitizePdfText(line), {
      x: margin,
      y: cy,
      size: 8.5,
      font: fontRegular,
      color: slate500,
    });
    cy -= 12;
  }

  // Header right: Quote Ref + Date
  const refHeading = sanitizePdfText(
    `${isVisit ? "VISIT REQUEST" : "QUOTE"} ${data.quoteRef}`
  );
  const refWidth = fontBold.widthOfTextAtSize(refHeading, 14);
  page.drawText(refHeading, {
    x: width - margin - refWidth,
    y: y - 6,
    size: 14,
    font: fontBold,
    color: darkSlate,
  });

  const dateText = sanitizePdfText(data.date);
  const dateWidth = fontRegular.widthOfTextAtSize(dateText, 9.5);
  page.drawText(dateText, {
    x: width - margin - dateWidth,
    y: y - 22,
    size: 9.5,
    font: fontRegular,
    color: slate500,
  });

  const badgeText = "NAPIT Registered Electrician";
  const badgeWidth = fontBold.widthOfTextAtSize(badgeText, 8);
  page.drawText(badgeText, {
    x: width - margin - badgeWidth,
    y: y - 36,
    size: 8,
    font: fontBold,
    color: slate700,
  });

  // Divider
  y = Math.min(cy, y - 50) - 8;
  page.drawLine({
    start: { x: margin, y },
    end: { x: width - margin, y },
    thickness: 1,
    color: borderLight,
  });
  y -= 20;

  // Customer Details block
  const addressLine = [data.streetAddress, data.town, data.postcode.toUpperCase()]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(", ");

  page.drawText("PREPARED FOR", {
    x: margin,
    y,
    size: 8,
    font: fontBold,
    color: slate500,
  });
  y -= 14;

  page.drawText(sanitizePdfText(data.customerName.trim() || "Customer"), {
    x: margin,
    y,
    size: 11.5,
    font: fontBold,
    color: slate900,
  });
  y -= 14;

  for (const addrLine of wrapText(addressLine || "Property Address", fontRegular, 9.5, contentWidth)) {
    page.drawText(addrLine, {
      x: margin,
      y,
      size: 9.5,
      font: fontRegular,
      color: slate700,
    });
    y -= 13;
  }

  const contactBits = [
    data.customerEmail?.trim() ? `Email: ${data.customerEmail.trim()}` : "",
    data.customerPhone?.trim() ? `Phone: ${data.customerPhone.trim()}` : "",
  ].filter(Boolean);
  if (contactBits.length > 0) {
    page.drawText(sanitizePdfText(contactBits.join("   ·   ")), {
      x: margin,
      y,
      size: 9,
      font: fontRegular,
      color: slate500,
    });
    y -= 14;
  }

  // Optional customer message box
  const trimmedMsg = data.customerMessage?.trim() ?? "";
  if (trimmedMsg) {
    y -= 4;
    const msgLines = wrapText(trimmedMsg, fontRegular, 9, contentWidth - 20).slice(0, 5);
    const boxHeight = 20 + msgLines.length * 12;
    page.drawRectangle({
      x: margin,
      y: y - boxHeight,
      width: contentWidth,
      height: boxHeight,
      color: softBg,
      borderColor: borderLight,
      borderWidth: 0.8,
    });
    page.drawRectangle({
      x: margin,
      y: y - boxHeight,
      width: 3,
      height: boxHeight,
      color: darkSlate,
    });
    page.drawText("CUSTOMER MESSAGE / NOTES", {
      x: margin + 10,
      y: y - 13,
      size: 7.5,
      font: fontBold,
      color: slate500,
    });
    let my = y - 25;
    for (const line of msgLines) {
      page.drawText(line, {
        x: margin + 10,
        y: my,
        size: 9,
        font: fontRegular,
        color: slate700,
      });
      my -= 12;
    }
    y = y - boxHeight - 14;
  } else {
    y -= 8;
  }

  // Table header
  const colQtyX = margin;
  const colDetailsX = margin + 36;
  const colTotalRightX = width - margin;
  const detailsMaxWidth = contentWidth - 36 - 92;

  page.drawRectangle({
    x: margin,
    y: y - 20,
    width: contentWidth,
    height: 20,
    color: darkSlate,
  });
  page.drawText("QTY", {
    x: colQtyX + 6,
    y: y - 13.5,
    size: 8.5,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  page.drawText("DETAILS", {
    x: colDetailsX,
    y: y - 13.5,
    size: 8.5,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  const totalHdr = isVisit ? "ESTIMATE" : "TOTAL (£)";
  const totalHdrW = fontBold.widthOfTextAtSize(totalHdr, 8.5);
  page.drawText(totalHdr, {
    x: colTotalRightX - 6 - totalHdrW,
    y: y - 13.5,
    size: 8.5,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  y -= 34;

  // Row 1: Qty, Title, Total
  page.drawText("1", {
    x: colQtyX + 8,
    y,
    size: 10,
    font: fontRegular,
    color: slate900,
  });

  const priceStr = isVisit ? "Free Visit" : safePrice.toFixed(2);
  const priceW = fontBold.widthOfTextAtSize(priceStr, 10.5);
  page.drawText(priceStr, {
    x: colTotalRightX - 6 - priceW,
    y,
    size: 10.5,
    font: fontBold,
    color: slate900,
  });

  const itemTitle = `Electrical Installation Condition Report (EICR) — ${data.propertyType} (${data.bedLabel}, ${data.cuLabel})`;
  for (const line of wrapText(itemTitle, fontBold, 10, detailsMaxWidth)) {
    page.drawText(line, {
      x: colDetailsX,
      y,
      size: 10,
      font: fontBold,
      color: slate900,
    });
    y -= 13.5;
  }

  y -= 4;
  page.drawText("Standard EICR Scope (BS 7671):", {
    x: colDetailsX,
    y,
    size: 8.5,
    font: fontBold,
    color: slate700,
  });
  y -= 12.5;

  const scopeBullets = [
    "100% of accessible electrical circuits tested.",
    "100% visual inspection of accessible electrical accessories.",
    "Approximately 25% of accessory connections checked internally (switches, sockets, etc.).",
    "Care & Downlights: We always aim not to cause any damage during testing. We generally do not inspect 25% of downlight connections due to clip damage risk and volume, inspecting them only where easy and safe to do so without damage.",
    "Painted / Filled-in Accessories: Where switches or sockets are painted or filled into the wall, we may need to score around the edges for access. We may reduce the number of points opened where this applies, though minor decorative damage or paint flaking can occasionally be unavoidable.",
    "Digital EICR certificate issued upon completion.",
  ];

  for (const bullet of scopeBullets) {
    const bulletLines = wrapText(bullet, fontRegular, 8.3, detailsMaxWidth - 10);
    bulletLines.forEach((line, idx) => {
      if (idx === 0) {
        page.drawText("•", {
          x: colDetailsX + 1,
          y,
          size: 8.3,
          font: fontBold,
          color: slate700,
        });
      }
      page.drawText(line, {
        x: colDetailsX + 10,
        y,
        size: 8.3,
        font: fontRegular,
        color: slate700,
      });
      y -= 11.2;
    });
    y -= 2;
  }

  // Row bottom divider
  y -= 4;
  page.drawLine({
    start: { x: margin, y },
    end: { x: width - margin, y },
    thickness: 0.8,
    color: borderLight,
  });
  y -= 22;

  // GBP Total box right-aligned
  const totalLabel = isVisit ? "ESTIMATE" : "GBP TOTAL";
  const totalLabelW = fontBold.widthOfTextAtSize(totalLabel, 8);
  page.drawText(totalLabel, {
    x: colTotalRightX - totalLabelW,
    y,
    size: 8,
    font: fontBold,
    color: slate500,
  });
  y -= 20;

  const grandTotal = isVisit ? "Free On-Site Quote Visit" : `£${safePrice.toFixed(2)}`;
  const grandTotalSize = isVisit ? 14 : 20;
  const grandTotalW = fontBold.widthOfTextAtSize(grandTotal, grandTotalSize);
  page.drawText(grandTotal, {
    x: colTotalRightX - grandTotalW,
    y,
    size: grandTotalSize,
    font: fontBold,
    color: darkSlate,
  });
  y -= 22;

  // Prominent fixed-price honesty notice box
  if (!isVisit) {
    const noticeText =
      "Please note: This fixed price is based on honest completion of the quote form. Any additional rooms and/or consumer units found on site will incur additional charges.";
    const noticeLines = wrapText(noticeText, fontBold, 8.5, contentWidth - 20);
    const noticeHeight = 14 + noticeLines.length * 11.5;

    page.drawRectangle({
      x: margin,
      y: y - noticeHeight,
      width: contentWidth,
      height: noticeHeight,
      color: amberBg,
      borderColor: amberBorder,
      borderWidth: 0.9,
    });
    let ny = y - 14;
    for (const line of noticeLines) {
      page.drawText(line, {
        x: margin + 10,
        y: ny,
        size: 8.5,
        font: fontBold,
        color: amberText,
      });
      ny -= 11.5;
    }
    y = y - noticeHeight - 16;
  }

  // Footer terms
  page.drawLine({
    start: { x: margin, y },
    end: { x: width - margin, y },
    thickness: 0.8,
    color: borderLight,
  });
  y -= 14;

  const footerParagraphs = [
    "Unless specifically stated, this quote does not include remedial works or any making good such as filling wall chases or decorative work. Any remedial works required will be quoted separately with no obligation.",
    "Any alterations to this quote can be made without a follow-up visit and can be discussed in more detail over the phone. To proceed with this quotation or if you have any queries, please reply by email or contact us on 07837 877744 (call or WhatsApp).",
  ];

  for (const para of footerParagraphs) {
    for (const line of wrapText(para, fontRegular, 8, contentWidth)) {
      page.drawText(line, {
        x: margin,
        y,
        size: 8,
        font: fontRegular,
        color: slate500,
      });
      y -= 10.5;
    }
    y -= 4;
  }

  page.drawText("Company Registration Number: 15703596", {
    x: margin,
    y: y - 2,
    size: 8.5,
    font: fontBold,
    color: slate700,
  });

  return pdfDoc.save();
}
