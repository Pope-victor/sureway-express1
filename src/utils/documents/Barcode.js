import JsBarcode from "jsbarcode";

/*
==================================================
 DRAW CODE128 BARCODE
==================================================
*/

export function drawBarcode(
  pdf,
  trackingNumber,
  x = 15,
  y = 48,
  width = 90,
  height = 18
) {

  if (!trackingNumber) return;

  // Create temporary canvas
  const canvas = document.createElement("canvas");

  JsBarcode(canvas, trackingNumber, {
    format: "CODE128",
    width: 2,
    height: 50,
    displayValue: false,
    margin: 0,
    background: "#FFFFFF",
    lineColor: "#000000",
  });

  // Convert barcode to image
  const barcodeImage = canvas.toDataURL("image/png");

  // Draw barcode on PDF
  pdf.addImage(
    barcodeImage,
    "PNG",
    x,
    y,
    width,
    height
  );

  // Tracking number under barcode
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);

  pdf.text(
    trackingNumber,
    x + width / 2,
    y + height + 6,
    {
      align: "center",
    }
  );

}