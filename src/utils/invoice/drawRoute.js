/*
=========================================
 SUREWAY EXPRESS
 Shipment Route Timeline
=========================================
*/

import { COLORS } from "./invoiceConstants";

import {
  shipmentRoute
} from "./invoiceHelpers";

export function drawRoute(pdf, shipment){

  const route =
    shipmentRoute(shipment);

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setFontSize(16);

  pdf.setTextColor(
    ...COLORS.primary
  );

  pdf.text(
    "SHIPMENT ROUTE",
    15,
    65
  );

  let y = 80;

  route.forEach((location,index)=>{

    const current =
      location === shipment.currentLocation;

    // Timeline Circle

    pdf.setFillColor(

      ...(current
        ? COLORS.success
        : COLORS.secondary)

    );

    pdf.circle(
      22,
      y,
      3,
      "F"
    );

    // Connecting Line

    if(index < route.length-1){

      pdf.setDrawColor(
        ...COLORS.secondary
      );

      pdf.setLineWidth(0.6);

      pdf.line(
        22,
        y+3,
        22,
        y+15
      );

    }

    // Location

    pdf.setFont(
      "helvetica",
      "bold"
    );

    pdf.setFontSize(10);

    pdf.setTextColor(
      ...COLORS.dark
    );

    pdf.text(
      location,
      32,
      y+1
    );

    if(current){

      pdf.setFont(
        "helvetica",
        "normal"
      );

      pdf.setTextColor(
        ...COLORS.success
      );

      pdf.text(
        "Current Location",
        110,
        y+1
      );

    }

    y += 18;

  });

}