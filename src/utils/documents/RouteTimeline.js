import { COLORS, FONTS } from "./Branding";

/*
==================================================
 ROUTE TIMELINE
==================================================
*/

export function drawRouteTimeline(pdf, shipment) {

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(FONTS.heading);
  pdf.setTextColor(...COLORS.primary);

  pdf.text(
    "SHIPMENT ROUTE",
    15,
    125
  );

  const route = [

    {
      label: "Origin",
      value: shipment.origin || "N/A",
      completed: true
    },

    {
      label: "Current Location",
      value:
        shipment.currentLocation || "Unknown",
      completed: true
    },

    {
      label: "Destination",
      value:
        shipment.destination || "Pending",
      completed:
        shipment.status === "Delivered"
    }

  ];

  let y = 140;

  route.forEach((step, index) => {

    // Vertical Line

    if (index < route.length - 1) {

      pdf.setDrawColor(...COLORS.border);

      pdf.setLineWidth(0.8);

      pdf.line(
        25,
        y + 3,
        25,
        y + 23
      );

    }

    // Timeline Circle

    if (step.completed) {

      pdf.setFillColor(...COLORS.success);

    } else {

      pdf.setFillColor(...COLORS.border);

    }

    pdf.circle(
      25,
      y,
      3,
      "F"
    );

    // Label

    pdf.setFont(
      "helvetica",
      "bold"
    );

    pdf.setFontSize(FONTS.normal);

    pdf.setTextColor(...COLORS.dark);

    pdf.text(
      step.label,
      35,
      y
    );

    // Value

    pdf.setFont(
      "helvetica",
      "normal"
    );

    pdf.setFontSize(9);

    pdf.setTextColor(90);

    pdf.text(
      step.value,
      35,
      y + 6
    );

    y += 28;

  });

}