import { COLORS, FONTS } from "./Branding";

/*
==================================================
 CUSTOMER INFORMATION
==================================================
*/

export function drawCustomerSection(pdf, shipment) {

  // Section Title
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(FONTS.heading);
  pdf.setTextColor(...COLORS.primary);

  pdf.text("CUSTOMER INFORMATION", 15, 85);

  // Sender Card
  pdf.setFillColor(...COLORS.light);
  pdf.setDrawColor(...COLORS.border);

  pdf.roundedRect(
    15,
    90,
    85,
    52,
    3,
    3,
    "FD"
  );

  // Receiver Card
  pdf.roundedRect(
    110,
    90,
    85,
    52,
    3,
    3,
    "FD"
  );

  // ------------------------
  // Sender
  // ------------------------

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(FONTS.subHeading);
  pdf.setTextColor(...COLORS.secondary);

  pdf.text("SENDER", 20, 100);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(FONTS.normal);
  pdf.setTextColor(...COLORS.dark);

  pdf.text(
    `Name: ${shipment.senderName || "N/A"}`,
    20,
    110
  );

  pdf.text(
    `Phone: ${shipment.senderPhone || "N/A"}`,
    20,
    117
  );

  pdf.text(
    `Origin: ${shipment.origin || "N/A"}`,
    20,
    124
  );

  pdf.text(
    `Country: ${shipment.originCountry || "N/A"}`,
    20,
    131
  );

  // ------------------------
  // Receiver
  // ------------------------

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(FONTS.subHeading);
  pdf.setTextColor(...COLORS.secondary);

  pdf.text("RECEIVER", 115, 100);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(FONTS.normal);
  pdf.setTextColor(...COLORS.dark);

  pdf.text(
    `Name: ${shipment.receiverName || "N/A"}`,
    115,
    110
  );

  pdf.text(
    `Phone: ${shipment.receiverPhone || "N/A"}`,
    115,
    117
  );

  pdf.text(
    `Destination: ${shipment.destination || "N/A"}`,
    115,
    124
  );

  pdf.text(
    `Country: ${shipment.destinationCountry || "N/A"}`,
    115,
    131
  );

}