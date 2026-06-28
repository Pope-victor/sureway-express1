import { COLORS, FONTS } from "./Branding";

/*
==================================================
 DELIVERY PROGRESS BAR
==================================================
*/

export function drawProgressBar(pdf, shipment) {

  const status = shipment.status || "";

  let progress = 20;

  switch (status) {

    case "Shipment Created":
      progress = 20;
      break;

    case "Picked Up":
      progress = 35;
      break;

    case "In Transit":
      progress = 55;
      break;

    case "Arrived at Hub":
      progress = 75;
      break;

    case "Out for Delivery":
      progress = 90;
      break;

    case "Delivered":
      progress = 100;
      break;

    default:
      progress = 20;
  }

  // =============================
  // Title
  // =============================

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(FONTS.heading);
  pdf.setTextColor(...COLORS.primary);

  pdf.text(
    "DELIVERY PROGRESS",
    15,
    220
  );

  // =============================
  // Background Bar
  // =============================

  pdf.setFillColor(230,230,230);

  pdf.roundedRect(
    15,
    228,
    180,
    8,
    3,
    3,
    "F"
  );

  // =============================
  // Progress Fill
  // =============================

  let barColor = COLORS.warning;

  if (progress >= 100) {

    barColor = COLORS.success;

  } else if (progress >= 50) {

    barColor = COLORS.secondary;

  }

  pdf.setFillColor(...barColor);

  pdf.roundedRect(
    15,
    228,
    (180 * progress) / 100,
    8,
    3,
    3,
    "F"
  );

  // =============================
  // Percentage
  // =============================

  pdf.setFont("helvetica","bold");
  pdf.setFontSize(9);
  pdf.setTextColor(...COLORS.dark);

  pdf.text(
    `${progress}% Completed`,
    150,
    245
  );

}