import jsPDF from "jspdf";

export const generateInvoice = (shipment) => {
  const pdf = new jsPDF();

  // HEADER
  pdf.setFillColor(10, 37, 99);
  pdf.rect(0, 0, 210, 35, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(24);
  pdf.text("SUREWAY EXPRESS", 15, 20);

  pdf.setFontSize(10);
  pdf.text("International Logistics & Courier Services", 15, 28);

  // Reset color
  pdf.setTextColor(0, 0, 0);

  // Invoice Info
  pdf.setFontSize(18);
  pdf.text("INVOICE", 150, 20);

  pdf.setFontSize(10);
  pdf.text(
    `Date: ${new Date().toLocaleDateString()}`,
    150,
    28
  );

  pdf.text(
    `Tracking: ${shipment.trackingNumber}`,
    150,
    34
  );

  // Sender Box
  pdf.setDrawColor(200);
  pdf.rect(15, 45, 85, 35);

  pdf.setFontSize(12);
  pdf.text("SENDER", 20, 55);

  pdf.setFontSize(10);
  pdf.text(
    shipment.senderName || "",
    20,
    65
  );

  pdf.text(
    shipment.senderPhone || "",
    20,
    72
  );

  pdf.text(
    shipment.origin || "",
    20,
    79
  );

  // Receiver Box
  pdf.rect(110, 45, 85, 35);

  pdf.setFontSize(12);
  pdf.text("RECEIVER", 115, 55);

  pdf.setFontSize(10);
  pdf.text(
    shipment.receiverName || "",
    115,
    65
  );

  pdf.text(
    shipment.receiverPhone || "",
    115,
    72
  );

  pdf.text(
    shipment.destination || "",
    115,
    79
  );

  // Shipment Details
  pdf.setFillColor(240, 240, 240);
  pdf.rect(15, 95, 180, 10, "F");

  pdf.setFontSize(12);
  pdf.text(
    "SHIPMENT INFORMATION",
    20,
    102
  );

  pdf.setFontSize(10);

  pdf.text(
    `Service Type: ${
      shipment.serviceType || ""
    }`,
    20,
    115
  );

  pdf.text(
    `Weight: ${
      shipment.weight || "N/A"
    } kg`,
    20,
    123
  );

  pdf.text(
    `Current Status: ${
      shipment.status
    }`,
    20,
    131
  );

  pdf.text(
    `Estimated Delivery: ${
      shipment.estimatedDelivery ||
      "N/A"
    }`,
    20,
    139
  );

  // Cost Table Header
  pdf.setFillColor(10, 37, 99);
  pdf.rect(15, 155, 180, 10, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.text("DESCRIPTION", 20, 162);
  pdf.text("AMOUNT", 165, 162);

  pdf.setTextColor(0, 0, 0);

  // Shipping Cost
  pdf.rect(15, 165, 180, 10);
  pdf.text("Shipping Cost", 20, 172);
  pdf.text(
    `$${shipment.shippingCost || 0}`,
    165,
    172
  );

  // Insurance
  pdf.rect(15, 175, 180, 10);
  pdf.text("Insurance", 20, 182);
  pdf.text(
    `$${shipment.insuranceCost || 0}`,
    165,
    182
  );

  // Total
  const total =
    Number(shipment.shippingCost || 0) +
    Number(shipment.insuranceCost || 0);

  pdf.setFillColor(220, 220, 220);
  pdf.rect(15, 190, 180, 12, "F");

  pdf.setFontSize(12);
  pdf.text("TOTAL", 20, 198);

  pdf.text(
    `$${total.toLocaleString()}`,
    160,
    198
  );

  if (shipment.qrCode) {
  pdf.addImage(
    shipment.qrCode,
    "PNG",
    150,
    20,
    40,
    40
  );
}

  // Footer
  pdf.setFontSize(9);

  pdf.text(
    "SureWay Express • Zurich, Switzerland",
    15,
    270
  );

  pdf.text(
    "support@surewayexpress.com",
    15,
    276
  );

  pdf.text(
    "www.surewayexpress.com",
    15,
    282
  );

  pdf.save(
    `${shipment.trackingNumber}-invoice.pdf`
  );
};