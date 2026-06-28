import { COLORS, FONTS } from "./Branding";

/*
==================================================
 COURIER INFORMATION
==================================================
*/

export function drawCourierSection(pdf, shipment) {

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(FONTS.heading);
  pdf.setTextColor(...COLORS.primary);

  pdf.text("COURIER INFORMATION", 15, 238);

  // Card
  pdf.setFillColor(...COLORS.light);
  pdf.setDrawColor(...COLORS.border);

  pdf.roundedRect(
    15,
    243,
    180,
    40,
    3,
    3,
    "FD"
  );

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(FONTS.normal);
  pdf.setTextColor(...COLORS.dark);

  /*
  =========================
  LEFT COLUMN
  =========================
  */

  pdf.setFont("helvetica","bold");
  pdf.text("Driver",20,255);

  pdf.setFont("helvetica","normal");
  pdf.text(
    shipment.driverName || "Not Assigned",
    55,
    255
  );

  pdf.setFont("helvetica","bold");
  pdf.text("Vehicle",20,265);

  pdf.setFont("helvetica","normal");
  pdf.text(
    shipment.vehicleNumber || "Pending",
    55,
    265
  );

  pdf.setFont("helvetica","bold");
  pdf.text("Dispatch Hub",20,275);

  pdf.setFont("helvetica","normal");
  pdf.text(
    shipment.dispatchHub || "Zurich Hub",
    55,
    275
  );

  /*
  =========================
  RIGHT COLUMN
  =========================
  */

  pdf.setFont("helvetica","bold");
  pdf.text("Insurance",110,255);

  pdf.setFont("helvetica","normal");

  pdf.text(
    shipment.insuranceCost
      ? `Yes ($${shipment.insuranceCost})`
      : "No",
    150,
    255
  );

  pdf.setFont("helvetica","bold");
  pdf.text("Shipping Cost",110,265);

  pdf.setFont("helvetica","normal");

  pdf.text(
    `$${shipment.shippingCost || 0}`,
    150,
    265
  );

  pdf.setFont("helvetica","bold");
  pdf.text("Payment",110,275);

  pdf.setFont("helvetica","normal");

  pdf.text(
    shipment.status === "Delivered"
      ? "Paid"
      : "Pending",
    150,
    275
  );

}