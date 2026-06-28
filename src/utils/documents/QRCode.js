import QRCode from "qrcode";

/*
==================================================
 DRAW QR CODE
==================================================
*/

export async function drawQRCode(
  pdf,
  trackingNumber,
  x = 165,
  y = 48,
  size = 25
) {

  if (!trackingNumber) return;

  // URL that opens the tracking page
  const trackingUrl =
    `${window.location.origin}/tracking/${trackingNumber}`;

  // Generate QR image
  const qrImage = await QRCode.toDataURL(
    trackingUrl,
    {
      margin: 1,
      width: 300,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
    }
  );

  // Draw QR Code
  pdf.addImage(
    qrImage,
    "PNG",
    x,
    y,
    size,
    size
  );

  // Caption
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);

  pdf.text(
    "Scan to Track",
    x + size / 2,
    y + size + 5,
    {
      align: "center",
    }
  );

}