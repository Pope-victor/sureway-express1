import { COMPANY, COLORS } from "./Branding";

/*
==================================================
 FOOTER
==================================================
*/

export function drawFooter(pdf) {

  const pageHeight = pdf.internal.pageSize.getHeight();
  const pageWidth = pdf.internal.pageSize.getWidth();

  // Divider Line
  pdf.setDrawColor(...COLORS.border);

  pdf.line(
    15,
    pageHeight - 21,
    pageWidth - 15,
    pageHeight - 21
  );

  // Company Name
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  pdf.setTextColor(...COLORS.primary);

  pdf.text(
    COMPANY.name,
    15,
    pageHeight - 15
  );

  // Contact Information
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor(...COLORS.dark);

  pdf.text(
    `${COMPANY.website}   |   ${COMPANY.email}   |   ${COMPANY.phone}`,
    15,
    pageHeight - 9
  );

  // Right Side Message
  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(8);

  pdf.text(
    "Thank you for choosing SureWay Express.",
    pageWidth - 15,
    pageHeight - 9,
    {
      align: "right",
    }
  );

}