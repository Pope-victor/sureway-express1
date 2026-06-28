import jsPDF from "jspdf";

import { drawHeader } from "./Header";
import { drawCustomerSection } from "./CustomerSection";
import { drawShipmentSection } from "./ShipmentSection";
import { drawChargesTable } from "./ChargesTable";
import { drawRouteTimeline } from "./RouteTimeline";
import { drawFooter } from "./Footer";
import { drawBarcode } from "./Barcode";
import { drawQRCode } from "./QRCode";

export async function generateInvoice(shipment) {

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  /*
  ===========================
  PAGE 1
  ===========================
  */

  await drawHeader(pdf, shipment);

  await drawBarcode(pdf, shipment);

  await drawQRCode(pdf, shipment);

  drawCustomerSection(pdf, shipment);

  drawShipmentSection(pdf, shipment);

  /*
  ===========================
  PAGE 2
  ===========================
  */

  pdf.addPage();

  await drawHeader(pdf, shipment);

  drawChargesTable(pdf, shipment);

  drawRouteTimeline(pdf, shipment);

  drawFooter(pdf);

  pdf.save(
    `${shipment.trackingNumber}-Invoice.pdf`
  );

}