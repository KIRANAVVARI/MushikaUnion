import { NextRequest, NextResponse } from "next/server";
import {
  PDFDocument,
  StandardFonts,
  rgb,
  type PDFFont,
  type PDFPage,
} from "pdf-lib";
import { readFile } from "fs/promises";
import path from "path";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

const NAVY = rgb(0.043, 0.063, 0.125);
const GOLD = rgb(0.90, 0.71, 0.17);
const CREAM = rgb(0.99, 0.98, 0.95);
const GRAY = rgb(0.35, 0.38, 0.43);
const BLESSING_BG = rgb(0.95, 0.91, 0.83);
const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;

function formatAmount(amount: number) {
  return `Rs. ${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number) {
  const lines: string[] = [];
  let current = "";
  for (const word of text.split(/\s+/)) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawParagraph(
  page: PDFPage,
  text: string,
  x: number,
  startY: number,
  font: PDFFont,
  size = 11,
  lineHeight = 19,
  maxWidth = 495
) {
  let y = startY;
  for (const line of wrapText(text, font, size, maxWidth)) {
    page.drawText(line, { x, y, size, font, color: NAVY });
    y -= lineHeight;
  }
  return y;
}

async function embedPngIfPresent(pdf: PDFDocument, filename: string) {
  try {
    const bytes = await readFile(path.join(process.cwd(), "public", filename));
    return await pdf.embedPng(bytes);
  } catch {
    return null;
  }
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const trackingId = request.nextUrl.searchParams.get("tracking_id")?.trim();
    if (!trackingId || !/^MU-[A-F0-9]{12}$/i.test(trackingId)) {
      return NextResponse.json({ error: "Valid tracking ID required." }, { status: 400 });
    }

    const { id } = await context.params;
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
      return NextResponse.json({ error: "Invalid donation ID." }, { status: 400 });
    }

    const { data: donation, error } = await supabaseAdmin
      .from("donations")
      .select("id, donor_name, amount, receipt_number, approved_at, payment_status")
      .eq("id", id)
      .eq("tracking_id", trackingId.toUpperCase())
      .single();

    if (error || !donation) {
      return NextResponse.json({ error: "Donation not found." }, { status: 404 });
    }
    if (donation.payment_status !== "approved" || !donation.receipt_number || !donation.approved_at) {
      return NextResponse.json({ error: "Receipt is not available yet." }, { status: 403 });
    }

    const pdf = await PDFDocument.create();
    const page = pdf.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    const regular = await pdf.embedFont(StandardFonts.Helvetica);
    const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
    const serif = await pdf.embedFont(StandardFonts.TimesRoman);
    const serifBold = await pdf.embedFont(StandardFonts.TimesRomanBold);
    const italic = await pdf.embedFont(StandardFonts.TimesRomanItalic);

    page.drawRectangle({ x: 0, y: 0, width: PAGE_WIDTH, height: PAGE_HEIGHT, color: CREAM });
    page.drawRectangle({ x: 0, y: PAGE_HEIGHT - 164, width: PAGE_WIDTH, height: 164, color: NAVY });
    page.drawRectangle({ x: 0, y: PAGE_HEIGHT - 170, width: PAGE_WIDTH, height: 6, color: GOLD });

    // Fit the original logo into the letterhead without stretching it.
    const logo = await embedPngIfPresent(pdf, "logo.png");
    if (logo) {
      const maxWidth = 115;
      const maxHeight = 120;
      const scale = Math.min(maxWidth / logo.width, maxHeight / logo.height);
      const width = logo.width * scale;
      const height = logo.height * scale;
      page.drawImage(logo, {
        x: 43 + (115 - width) / 2,
        y: PAGE_HEIGHT - 164 + (164 - height) / 2,
        width,
        height,
      });
    }

    page.drawText("MUSHIKA UNION", { x: 165, y: PAGE_HEIGHT - 67, size: 27, font: serifBold, color: GOLD });
    page.drawText("GVP Colony | Tadipatri", { x: 167, y: PAGE_HEIGHT - 93, size: 10, font: regular, color: GOLD });
    page.drawText("FAITH | UNITY | TRADITION", { x: 167, y: PAGE_HEIGHT - 117, size: 9, font: bold, color: GOLD });

    const devotionalTitle = "With the blessings of Lord Ganesha";
    page.drawText(devotionalTitle, {
      x: (PAGE_WIDTH - italic.widthOfTextAtSize(devotionalTitle, 13)) / 2,
      y: 635,
      size: 13,
      font: italic,
      color: GOLD,
    });
    page.drawLine({ start: { x: 196, y: 622 }, end: { x: PAGE_WIDTH - 196, y: 622 }, thickness: 1, color: GOLD });
    page.drawText("Jai Ganesha...Jai Jai Ganesha !!!", {
      x: 50, y: 584, size: 23, font: serifBold, color: NAVY,
    });

    let y = 549;
    y = drawParagraph(page, `Dear ${donation.donor_name},`, 51, y, serif, 12);
    y -= 18;
    y = drawParagraph(
      page,
      "With folded hands and heartfelt gratitude, we thank you for being part of the Mushika Union family. Our Ganesh Utsav is more than a celebration; it is a cherished moment when families, friends and generations of GVP Colony come together in faith, devotion and joy.",
      51, y, regular, 11, 19
    );
    y -= 20;
    y = drawParagraph(
      page,
      "Your thoughtful contribution is received with sincere appreciation. It is the spirit behind your gesture, your love for Lord Ganesha and your care for our community, that makes these celebrations truly meaningful.",
      51, y, regular, 11, 19
    );
    y -= 20;
    drawParagraph(
      page,
      "As we gather for prayers, Annadanam and the traditions we hold close to our hearts, may every shared moment deepen our unity and create beautiful memories for years to come.",
      51, y, regular, 11, 19
    );

    page.drawRectangle({ x: 50, y: 181, width: PAGE_WIDTH - 100, height: 90, color: BLESSING_BG });
    drawParagraph(
      page,
      "May Lord Ganesha remove obstacles from your path, bless your home with peace and prosperity, and fill your family's days with good health, happiness and harmony.",
      70, 252, italic, 11, 19, PAGE_WIDTH - 140
    );

    page.drawLine({ start: { x: 51, y: 161 }, end: { x: PAGE_WIDTH - 51, y: 161 }, thickness: 1, color: GOLD });
    page.drawText("ACKNOWLEDGMENT", { x: 52, y: 145, size: 8, font: bold, color: GOLD });

    const drawDetail = (label: string, value: string, x: number, rowY: number, offset: number, maxWidth: number) => {
      page.drawText(label, { x, y: rowY, size: 9, font: regular, color: GRAY });
      const valueX = x + offset;
      const available = Math.max(20, Math.min(maxWidth, PAGE_WIDTH - 51 - valueX));
      const measured = bold.widthOfTextAtSize(value, 9);
      const fontSize = measured > available ? Math.max(6, 9 * available / measured) : 9;
      page.drawText(value, { x: valueX, y: rowY, size: fontSize, font: bold, color: NAVY, maxWidth: available });
    };

    drawDetail("Donor", donation.donor_name, 52, 125, 88, 145);
    drawDetail("Amount", formatAmount(Number(donation.amount)), 52, 107, 88, 145);
    drawDetail("Receipt", donation.receipt_number, 300, 125, 66, 175);
    drawDetail("Date", formatDate(donation.approved_at), 300, 107, 66, 175);

    // The signature is centered in a dedicated area below the acknowledgment.
    const signatureLineY = 57;
    const signature = await embedPngIfPresent(pdf, "signature.png");
    if (signature) {
      const scale = Math.min(155 / signature.width, 38 / signature.height);
      const width = signature.width * scale;
      const height = signature.height * scale;
      const areaX = PAGE_WIDTH - 222;
      page.drawImage(signature, {
        x: areaX + (171 - width) / 2,
        y: signatureLineY + 3,
        width,
        height,
      });
    }

    page.drawLine({
      start: { x: PAGE_WIDTH - 222, y: signatureLineY },
      end: { x: PAGE_WIDTH - 51, y: signatureLineY },
      thickness: 1,
      color: GOLD,
    });
    page.drawText("Kiran Avvari | President", {
      x: PAGE_WIDTH - 218, y: 42, size: 9, font: bold, color: NAVY,
    });
    page.drawText("Mushika Union", {
      x: PAGE_WIDTH - 218, y: 30, size: 8, font: regular, color: GRAY,
    });
    page.drawText("Donation acknowledgment only. Not a tax invoice or 80G certificate.", {
      x: 51, y: 14, size: 7, font: regular, color: GRAY,
    });

    const pdfBytes = await pdf.save();
    return new NextResponse(new Uint8Array(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="Mushika-Union-${donation.receipt_number}.pdf"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("Receipt generation failed:", error);
    return NextResponse.json({ error: "Unable to generate receipt." }, { status: 500 });
  }
}
