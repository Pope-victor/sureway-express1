import { COLORS, FONTS } from "./Branding";

/*
==================================================
 SHIPMENT DETAILS
==================================================
*/

export function drawShipmentSection(pdf, shipment) {

  // Section Title
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(FONTS.heading);
  pdf.setTextColor(...COLORS.primary);

  pdf.text("SHIPMENT DETAILS", 15, 155);

  // Card Background
  pdf.setFillColor(...COLORS.light);
  pdf.setDrawColor(...COLORS.border);

  pdf.roundedRect(
    15,
    160,
    180,
    65,
    3,
    3,
    "FD"
  );

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(FONTS.normal);
  pdf.setTextColor(...COLORS.dark);

  /*
  ==========================
  LEFT COLUMN
  ==========================
  */

  pdf.setFont("helvetica","bold");
  pdf.text("Tracking Number",20,172);

  pdf.setFont("helvetica","normal");
  pdf.text(
    shipment.trackingNumber || "N/A",
    60,
    172
  );

  pdf.setFont("helvetica","bold");
  pdf.text("Service",20,182);

  pdf.setFont("helvetica","normal");
  pdf.text(
    shipment.serviceType || "Express Delivery",
    60,
    182
  );

  pdf.setFont("helvetica","bold");
  pdf.text("Weight",20,192);

  pdf.setFont("helvetica","normal");
  pdf.text(
    `${shipment.weight || 0} kg`,
    60,
    192
  );

  pdf.setFont("helvetica","bold");
  pdf.text("Pieces",20,202);

  pdf.setFont("helvetica","normal");
  pdf.text(
    `${shipment.quantity || 1}`,
    60,
    202
  );

  /*
  ==========================
  RIGHT COLUMN
  ==========================
  */

  pdf.setFont("helvetica","bold");
  pdf.text("Status",110,172);

  let statusColor = COLORS.warning;

  if (shipment.status === "Delivered") {
    statusColor = COLORS.success;
  } else if (
    shipment.status === "In Transit" ||
    shipment.status === "Out for Delivery"
  ) {
    statusColor = COLORS.secondary;
  }

  pdf.setTextColor(...statusColor);

  pdf.setFont("helvetica","bold");
  pdf.text(
    shipment.status || "Pending",
    145,
    172
  );

  pdf.setTextColor(...COLORS.dark);

  pdf.setFont("helvetica","bold");
  pdf.text("Current Location",110,182);

  pdf.setFont("helvetica","normal");
  pdf.text(
    shipment.currentLocation || "Unknown",
    145,
    182
  );

  pdf.setFont("helvetica","bold");
  pdf.text("Estimated Delivery",110,192);

  pdf.setFont("helvetica","normal");
  pdf.text(
    shipment.estimatedDelivery || "Pending",
    145,
    192
  );

  pdf.setFont("helvetica","bold");
  pdf.text("Priority",110,202);

  pdf.setFont("helvetica","normal");
  pdf.text(
    shipment.priority || "Standard",
    145,
    202
  );

}