import jsPDF from "jspdf";

export const generateLabel = (shipment, img) => {
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: [100, 150],
  });

  if (img) {
    pdf.addImage(
      img,
      "PNG",
      5,
      3,
      20,
      12
    );
  }

  // BLUE HEADER
  pdf.setFillColor(15, 23, 42);
  pdf.rect(0, 0, 100, 20, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(16);

  pdf.text(
    "SUREWAY EXPRESS",
    8,
    13
  );

  pdf.setTextColor(0, 0, 0);

  // TRACKING NUMBER
  pdf.setFontSize(12);

  pdf.text(
    "TRACKING NUMBER",
    10,
    35
  );

  pdf.setFontSize(18);

  pdf.text(
    shipment.trackingNumber,
    10,
    45
  );

  // FROM SECTION
  pdf.setDrawColor(0);

  pdf.rect(8, 55, 84, 25);

  pdf.setFontSize(10);

  pdf.text("FROM", 12, 63);

  pdf.text(
    shipment.senderName,
    12,
    70
  );

  pdf.text(
    shipment.origin,
    12,
    76
  );

  // TO SECTION
  pdf.rect(8, 90, 84, 35);

  pdf.setFontSize(10);

  pdf.text("TO", 12, 100);

  pdf.setFontSize(13);

  pdf.text(
    shipment.receiverName,
    12,
    110
  );

  pdf.text(
    shipment.destination,
    12,
    118
  );

  if (shipment.qrCode) {
  pdf.addImage(
    shipment.qrCode,
    "PNG",
    130,
    20,
    50,
    50
  );
}

  // STATUS BOX
  pdf.setFillColor(34, 197, 94);

  pdf.rect(8, 130, 84, 12, "F");

  pdf.setTextColor(255, 255, 255);

  pdf.text(
    shipment.status,
    35,
    138
  );

  pdf.save(
    `${shipment.trackingNumber}-label.pdf`
  );
};