/*
=========================================
 SUREWAY EXPRESS
 Invoice Header
=========================================
*/

import logo from "../../assets/logo.png";

import {
  COMPANY,
  COLORS
} from "./invoiceConstants";

import {
  invoiceNumber,
  formatDate,
  getStatusColor
} from "./invoiceHelpers";

export function drawHeader(
  pdf,
  shipment
) {

  // Background Banner

  pdf.setFillColor(...COLORS.primary);

  pdf.rect(
    0,
    0,
    210,
    40,
    "F"
  );

  // Company Logo

  try {

    pdf.addImage(
      logo,
      "PNG",
      15,
      8,
      22,
      22
    );

  } catch {

    // Ignore if logo fails

  }

  // Company Name

  pdf.setTextColor(
    255,
    255,
    255
  );

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setFontSize(22);

  pdf.text(
    COMPANY.name,
    45,
    16
  );

  pdf.setFontSize(10);

  pdf.setFont(
    "helvetica",
    "normal"
  );

  pdf.text(
    COMPANY.slogan,
    45,
    23
  );

  pdf.text(
    COMPANY.address,
    45,
    29
  );

  pdf.text(
    COMPANY.website,
    45,
    35
  );

  // Right Side

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setFontSize(20);

  pdf.text(
    "INVOICE",
    150,
    16
  );

  pdf.setFont(
    "helvetica",
    "normal"
  );

  pdf.setFontSize(9);

  pdf.text(
    `Invoice: ${invoiceNumber(shipment)}`,
    130,
    24
  );

  pdf.text(
    `Tracking: ${shipment.trackingNumber}`,
    130,
    30
  );

  pdf.text(
    `Date: ${formatDate(
      shipment.createdAt
    )}`,
    130,
    36
  );

  // Status Badge

  const badgeColor =
    getStatusColor(
      shipment.status
    );

  pdf.setFillColor(
    ...badgeColor
  );

  pdf.roundedRect(
    150,
    43,
    42,
    10,
    3,
    3,
    "F"
  );

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setFontSize(9);

  pdf.setTextColor(
    255,
    255,
    255
  );

  pdf.text(
    shipment.status || "Pending",
    155,
    50
  );

  // Divider

  pdf.setDrawColor(
    220,
    220,
    220
  );

  pdf.line(
    15,
    58,
    195,
    58
  );

  // Reset

  pdf.setTextColor(
    ...COLORS.dark
  );

}