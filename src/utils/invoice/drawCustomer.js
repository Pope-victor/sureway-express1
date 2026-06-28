/*
=========================================
 SUREWAY EXPRESS
 Customer Information Section
=========================================
*/

import {
  COLORS
} from "./invoiceConstants";

import {
  safe
} from "./invoiceHelpers";

export function drawCustomer(
  pdf,
  shipment
){

  // -----------------------------
  // SECTION TITLE
  // -----------------------------

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setFontSize(16);

  pdf.setTextColor(
    ...COLORS.primary
  );

  pdf.text(
    "CUSTOMER INFORMATION",
    15,
    72
  );

  // -----------------------------
  // SENDER CARD
  // -----------------------------

  pdf.setFillColor(
    ...COLORS.light
  );

  pdf.roundedRect(
    15,
    78,
    85,
    55,
    3,
    3,
    "F"
  );

  pdf.setDrawColor(
    ...COLORS.border
  );

  pdf.roundedRect(
    15,
    78,
    85,
    55,
    3,
    3
  );

  pdf.setFontSize(12);

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setTextColor(
    ...COLORS.secondary
  );

  pdf.text(
    "SENDER",
    20,
    88
  );

  pdf.setFontSize(10);

  pdf.setFont(
    "helvetica",
    "normal"
  );

  pdf.setTextColor(
    ...COLORS.dark
  );

  pdf.text(
    safe(
      shipment.senderName
    ),
    20,
    98
  );

  pdf.text(
    safe(
      shipment.senderPhone
    ),
    20,
    106
  );

  pdf.text(
    safe(
      shipment.senderEmail
    ),
    20,
    114
  );

  pdf.text(
    safe(
      shipment.origin
    ),
    20,
    122
  );

  // -----------------------------
  // RECEIVER CARD
  // -----------------------------

  pdf.setFillColor(
    ...COLORS.light
  );

  pdf.roundedRect(
    110,
    78,
    85,
    55,
    3,
    3,
    "F"
  );

  pdf.setDrawColor(
    ...COLORS.border
  );

  pdf.roundedRect(
    110,
    78,
    85,
    55,
    3,
    3
  );

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setFontSize(12);

  pdf.setTextColor(
    ...COLORS.secondary
  );

  pdf.text(
    "RECEIVER",
    115,
    88
  );

  pdf.setFontSize(10);

  pdf.setFont(
    "helvetica",
    "normal"
  );

  pdf.setTextColor(
    ...COLORS.dark
  );

  pdf.text(
    safe(
      shipment.receiverName
    ),
    115,
    98
  );

  pdf.text(
    safe(
      shipment.receiverPhone
    ),
    115,
    106
  );

  pdf.text(
    safe(
      shipment.receiverEmail
    ),
    115,
    114
  );

  pdf.text(
    safe(
      shipment.destination
    ),
    115,
    122
  );

}