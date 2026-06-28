/*
=========================================
 SUREWAY EXPRESS
 Shipment Details
=========================================
*/

import {
  COLORS
} from "./invoiceConstants";

import {
  safe,
  shipmentProgress,
  getStatusColor
} from "./invoiceHelpers";

export function drawShipment(
  pdf,
  shipment
){

  // SECTION TITLE

  pdf.setFont("helvetica","bold");
  pdf.setFontSize(16);
  pdf.setTextColor(...COLORS.primary);

  pdf.text(
    "SHIPMENT DETAILS",
    15,
    150
  );

  // CARD

  pdf.setFillColor(...COLORS.light);

  pdf.roundedRect(
    15,
    156,
    180,
    78,
    3,
    3,
    "F"
  );

  pdf.setDrawColor(...COLORS.border);

  pdf.roundedRect(
    15,
    156,
    180,
    78,
    3,
    3
  );

  pdf.setFontSize(10);
  pdf.setFont("helvetica","normal");
  pdf.setTextColor(...COLORS.dark);

  // LEFT COLUMN

  pdf.text("Tracking Number",20,170);
  pdf.text(
    safe(shipment.trackingNumber),
    70,
    170
  );

  pdf.text("Service Type",20,180);
  pdf.text(
    safe(
      shipment.serviceType
    ),
    70,
    180
  );

  pdf.text("Weight",20,190);
  pdf.text(
    `${shipment.weight || 0} kg`,
    70,
    190
  );

  pdf.text("Dimensions",20,200);
  pdf.text(
    safe(
      shipment.dimensions
    ),
    70,
    200
  );

  // RIGHT COLUMN

  pdf.text("Priority",110,170);
  pdf.text(
    safe(
      shipment.priority
    ),
    145,
    170
  );

  pdf.text("Current Location",110,180);
  pdf.text(
    safe(
      shipment.currentLocation
    ),
    145,
    180
  );

  pdf.text("Estimated Delivery",110,190);
  pdf.text(
    safe(
      shipment.estimatedDelivery
    ),
    145,
    190
  );

  pdf.text("Reference",110,200);
  pdf.text(
    safe(
      shipment.reference
    ),
    145,
    200
  );

  // STATUS BADGE

  const statusColor =
    getStatusColor(
      shipment.status
    );

  pdf.setFillColor(
    ...statusColor
  );

  pdf.roundedRect(
    20,
    210,
    48,
    10,
    3,
    3,
    "F"
  );

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setTextColor(
    255,
    255,
    255
  );

  pdf.text(
    shipment.status || "Pending",
    25,
    217
  );

  // PROGRESS TITLE

  pdf.setTextColor(...COLORS.dark);

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.text(
    "Delivery Progress",
    80,
    217
  );

  // PROGRESS BAR

  const progress =
    shipmentProgress(
      shipment.status
    );

  pdf.setFillColor(225);

  pdf.roundedRect(
    80,
    222,
    95,
    6,
    3,
    3,
    "F"
  );

  pdf.setFillColor(
    ...COLORS.success
  );

  pdf.roundedRect(
    80,
    222,
    progress * 0.95,
    6,
    3,
    3,
    "F"
  );

  pdf.setFont(
    "helvetica",
    "normal"
  );

  pdf.setFontSize(9);

  pdf.setTextColor(...COLORS.dark);

  pdf.text(
    `${progress}%`,
    180,
    227
  );

}