import {
  COMPANY,
  COLORS,
  FONTS,
  logo,
} from "./Branding";

/*
==================================================
 HEADER
==================================================
*/

export function drawHeader(pdf, shipment) {

  // =============================
  // Top Banner
  // =============================

  pdf.setFillColor(...COLORS.primary);

  pdf.rect(0, 0, 210, 40, "F");

  // =============================
  // Company Logo
  // =============================

  pdf.addImage(
    logo,
    "PNG",
    12,
    7,
    38,
    25
  );

  // =============================
  // Company Name
  // =============================

  pdf.setTextColor(255,255,255);

  pdf.setFont("helvetica","bold");

  pdf.setFontSize(FONTS.title);

  pdf.text(
    COMPANY.name,
    60,
    16
  );

  pdf.setFontSize(10);

  pdf.setFont("helvetica","normal");

  pdf.text(
    COMPANY.slogan,
    60,
    23
  );

  pdf.text(
    COMPANY.address,
    60,
    29
  );

  pdf.text(
    COMPANY.website,
    60,
    35
  );

  // =============================
  // Invoice Title
  // =============================

  pdf.setFontSize(20);

  pdf.setFont("helvetica","bold");

  pdf.text(
    "INVOICE",
    160,
    17
  );

  pdf.setFontSize(9);

  pdf.setFont("helvetica","normal");

  pdf.text(
    `Tracking: ${shipment.trackingNumber}`,
    145,
    25
  );

  pdf.text(
    `Invoice: INV-${shipment.trackingNumber}`,
    145,
    31
  );

  // =============================
  // Status Badge
  // =============================

  let badgeColor = COLORS.warning;

  if (shipment.status === "Delivered") {

    badgeColor = COLORS.success;

  }

  pdf.setFillColor(...badgeColor);

  pdf.roundedRect(
    145,
    33,
    45,
    6,
    2,
    2,
    "F"
  );

  pdf.setTextColor(255,255,255);

  pdf.setFontSize(8);

  pdf.setFont("helvetica","bold");

  pdf.text(
    shipment.status || "Pending",
    149,
    37
  );

  // Reset text color

  pdf.setTextColor(0,0,0);

}