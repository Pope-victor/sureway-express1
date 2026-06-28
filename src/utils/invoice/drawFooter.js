/*
=========================================
 SUREWAY EXPRESS
 Footer
=========================================
*/

import {
  COMPANY,
  COLORS
} from "./invoiceConstants";

export function drawFooter(pdf){

  const pageHeight =
    pdf.internal.pageSize.getHeight();

  // Blue Footer

  pdf.setFillColor(
    ...COLORS.primary
  );

  pdf.rect(
    0,
    pageHeight - 22,
    210,
    22,
    "F"
  );

  pdf.setTextColor(
    255,
    255,
    255
  );

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setFontSize(10);

  pdf.text(
    COMPANY.name,
    15,
    pageHeight - 14
  );

  pdf.setFont(
    "helvetica",
    "normal"
  );

  pdf.setFontSize(8);

  pdf.text(
    COMPANY.website,
    15,
    pageHeight - 8
  );

  pdf.text(
    COMPANY.email,
    75,
    pageHeight - 8
  );

  pdf.text(
    COMPANY.phone,
    145,
    pageHeight - 8
  );

  // Disclaimer

  pdf.setTextColor(
    120
  );

  pdf.setFontSize(8);

  pdf.text(
    "This invoice is electronically generated and does not require a signature.",
    15,
    pageHeight - 30
  );

  pdf.text(
    "Thank you for choosing SureWay Express.",
    15,
    pageHeight - 25
  );

}