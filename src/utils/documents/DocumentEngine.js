import jsPDF from "jspdf";

import { drawHeader } from "./Header";
import { drawBarcode } from "./Barcode";
import { drawQRCode } from "./QRCode";
import { drawCustomerSection } from "./CustomerSection";
import { drawShipmentSection } from "./ShipmentSection";
import { drawProgressBar } from "./ProgressBar";

import {
  COMPANY,
  PAGE,
  COLORS,
} from "./Branding";

/*
==================================================
 DOCUMENT ENGINE
==================================================
*/

export async function generateInvoice(shipment) {

  // ----------------------------------------
  // Create PDF
  // ----------------------------------------

  const pdf = new jsPDF({

    orientation: "portrait",

    unit: "mm",

    format: "a4"

  });

  // ----------------------------------------
  // Document Properties
  // ----------------------------------------

  pdf.setProperties({

    title:
      `Invoice - ${shipment.trackingNumber}`,

    subject:
      "Shipment Invoice",

    author:
      COMPANY.name,

    creator:
      COMPANY.name

  });

  // ==========================================
  // PAGE 1
  // ==========================================

  drawHeader(
    pdf,
    shipment
  );

  // ------------------------------------------
  // Barcode
  // ------------------------------------------

  drawBarcode(

    pdf,

    shipment.trackingNumber,

    15,

    45,

    90,

    18

  );

  // ------------------------------------------
  // QR Code
  // ------------------------------------------

  await drawQRCode(

    pdf,

    shipment.trackingNumber,

    165,

    44,

    25

  );

  // ------------------------------------------
  // Customer
  // ------------------------------------------

  drawCustomerSection(

    pdf,

    shipment

  );

  // ------------------------------------------
  // Shipment
  // ------------------------------------------

  drawShipmentSection(

    pdf,

    shipment

  );

  // ------------------------------------------
  // Progress
  // ------------------------------------------

  drawProgressBar(

    pdf,

    shipment

  );

    // ==========================================
  // PAGE 2
  // ==========================================

  pdf.addPage();

  const {
    drawChargesTable,
  } = await import("./ChargesTable");

  const {
    drawRouteTimeline,
  } = await import("./RouteTimeline");

  const {
    drawCourierSection,
  } = await import("./CourierSection");

  const {
    drawFooter,
  } = await import("./Footer");

  // ------------------------------------------
  // Charges Table
  // ------------------------------------------

  drawChargesTable(
    pdf,
    shipment
  );

  // ------------------------------------------
  // Route Timeline
  // ------------------------------------------

  drawRouteTimeline(
    pdf,
    shipment
  );

  // ------------------------------------------
  // Courier Information
  // ------------------------------------------

  drawCourierSection(
    pdf,
    shipment
  );

  // ------------------------------------------
  // Footer
  // ------------------------------------------

  drawFooter(pdf);

  // ------------------------------------------
  // Add footer to first page as well
  // ------------------------------------------

  pdf.setPage(1);

  drawFooter(pdf);

  // ------------------------------------------
  // Page Numbers
  // ------------------------------------------

  const totalPages = pdf.getNumberOfPages();

  for (let page = 1; page <= totalPages; page++) {

    pdf.setPage(page);

    pdf.setFont("helvetica", "normal");

    pdf.setFontSize(8);

    pdf.setTextColor(120);

    pdf.text(

      `Page ${page} of ${totalPages}`,

      PAGE.width - 15,

      PAGE.height - 5,

      {

        align: "right"

      }

    );

  }

  // ------------------------------------------
  // Save PDF
  // ------------------------------------------

  pdf.save(

    `Invoice-${shipment.trackingNumber}.pdf`

  );

}