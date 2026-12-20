import { jsPDF } from "jspdf";

export type DonationReceiptData = {
  tracking_id: string;
  donor_name: string;
  amount: number;
  payment_status: "pending" | "approved" | "rejected";
  receipt_number: string | null;
  created_at: string;
  approved_at: string | null;
};

const ORGANIZATION = "MUSHIKA UNION";

const COLORS = {
  navy: [11, 16, 32] as const,
  gold: [217, 169, 74] as const,
  cream: [255, 248, 230] as const,
  gray: [100, 105, 115] as const,
};

export async function generateDonationReceipt(
  donation: DonationReceiptData
) {
  if (
    donation.payment_status !== "approved" ||
    !donation.receipt_number
  ) {
    throw new Error(
      "Receipt is available only for approved donations."
    );
  }

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();

  // Letterhead background
  pdf.setFillColor(...COLORS.navy);
  pdf.rect(0, 0, pageWidth, 43, "F");

  // Organization name
  pdf.setTextColor(...COLORS.gold);
  pdf.setFont("times", "bold");
  pdf.setFontSize(23);

  pdf.text(ORGANIZATION, pageWidth / 2, 20, {
    align: "center",
  });

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(...COLORS.cream);

  pdf.text(
    "A Journey of Faith, Service and Compassion",
    pageWidth / 2,
    29,
    { align: "center" }
  );

  // Decorative divider
  pdf.setDrawColor(...COLORS.gold);
  pdf.setLineWidth(0.6);
  pdf.line(20, 49, 190, 49);

  // Title
  pdf.setFont("times", "bold");
  pdf.setFontSize(21);
  pdf.setTextColor(...COLORS.navy);

  pdf.text(
    "Letter of Appreciation",
    pageWidth / 2,
    64,
    { align: "center" }
  );

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.setTextColor(...COLORS.gray);

  pdf.text(
    "DONATION ACKNOWLEDGEMENT",
    pageWidth / 2,
    72,
    { align: "center" }
  );

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

  const amount = Number(donation.amount);

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Invalid donation amount.");
  }

  const formattedAmount = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

  // Receipt metadata
  pdf.setFontSize(9);
  pdf.setTextColor(...COLORS.gray);

  pdf.text(
    `Receipt No: ${donation.receipt_number}`,
    20,
    86
  );

  pdf.text(
    `Date: ${formatDate(
      donation.approved_at || donation.created_at
    )}`,
    190,
    86,
    { align: "right" }
  );

  // Greeting
  pdf.setFont("times", "bold");
  pdf.setFontSize(14);
  pdf.setTextColor(...COLORS.navy);

  pdf.text(`Dear ${donation.donor_name},`, 20, 101);

  // Paragraph helper
  let y = 112;

  function addParagraph(text: string) {
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10.5);
    pdf.setTextColor(...COLORS.navy);

    const lines = pdf.splitTextToSize(text, 170);

    pdf.text(lines, 20, y);

    y += lines.length * 5.5 + 7;
  }

  addParagraph(
    "On behalf of Mushika Union, we extend our heartfelt " +
    "gratitude for your generous contribution. Your kindness " +
    "is more than a donation; it is a meaningful expression " +
    "of compassion, faith and service."
  );

  addParagraph(
    "Your thoughtful support strengthens our mission and " +
    "inspires us to continue serving our community with " +
    "dedication and sincerity."
  );

  // Donation details panel
  const boxY = y + 2;

  pdf.setFillColor(248, 246, 239);
  pdf.roundedRect(20, boxY, 170, 44, 3, 3, "F");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);

  pdf.text("DONATION DETAILS", 28, boxY + 9);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);

  pdf.text(
    `Donor: ${donation.donor_name}`,
    28,
    boxY + 18
  );

  pdf.text(
    `Amount: INR ${formattedAmount}`,
    28,
    boxY + 26
  );

  pdf.text(
    `Date: ${formatDate(donation.created_at)}`,
    28,
    boxY + 34
  );

  y = boxY + 54;

  addParagraph(
    "We sincerely thank you for standing with us. " +
    "Every contribution, regardless of its size, carries " +
    "the power to make a meaningful difference. " +
    "May your generosity bring happiness, peace and " +
    "blessings to you and your family."
  );

  // Signature section
  const signatureY = Math.max(y + 10, 246);

  pdf.setFont("times", "italic");
  pdf.setFontSize(12);
  pdf.setTextColor(...COLORS.navy);

  pdf.text(
    "With heartfelt gratitude and blessings,",
    20,
    signatureY
  );

  pdf.setDrawColor(...COLORS.gold);
  pdf.line(20, signatureY + 18, 75, signatureY + 18);

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);

  pdf.text(
    "Authorized Signatory",
    20,
    signatureY + 24
  );

  pdf.setFontSize(9);
  pdf.text(
    ORGANIZATION,
    20,
    signatureY + 30
  );

  // Footer
  pdf.setDrawColor(...COLORS.gold);
  pdf.line(20, 281, 190, 281);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor(...COLORS.gray);

  pdf.text(
    "Mushika Union | With Faith, Love and Service",
    pageWidth / 2,
    287,
    { align: "center" }
  );

  pdf.save(
    `Mushika-Union-Receipt-${donation.receipt_number}.pdf`
  );
}