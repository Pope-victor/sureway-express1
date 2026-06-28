import logo from "../../assets/logo.png";

import JsBarcode from "jsbarcode";

import QRCode from "qrcode";

export async function drawHeader(
  pdf,
  shipment
){

  /*
  ======================================
  LOGO
  ======================================
  */

  pdf.addImage(
    logo,
    "PNG",
    15,
    10,
    42,
    20
  );

  /*
  ======================================
  COMPANY
  ======================================
  */

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setFontSize(22);

  pdf.text(
    "SUREWAY EXPRESS",
    65,
    18
  );

  pdf.setFontSize(9);

  pdf.setFont(
    "helvetica",
    "normal"
  );

  pdf.text(
    "Global Logistics & Freight Services",
    65,
    24
  );

  pdf.text(
    "Zurich, Switzerland",
    65,
    29
  );

  /*
  ======================================
  TITLE
  ======================================
  */

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setFontSize(18);

  pdf.text(
    "INVOICE",
    165,
    18
  );

  pdf.setFontSize(9);

  pdf.text(
    `Tracking : ${shipment.trackingNumber}`,
    140,
    25
  );

  pdf.text(
    `Invoice : INV-${shipment.trackingNumber}`,
    140,
    30
  );

  /*
  ======================================
  BARCODE
  ======================================
  */

  const canvas =
    document.createElement("canvas");

  JsBarcode(
    canvas,
    shipment.trackingNumber,
    {
      format:"CODE128",
      width:2,
      height:28,
      displayValue:false,
      margin:0
    }
  );

  const barcode =
    canvas.toDataURL("image/png");

  pdf.addImage(
    barcode,
    "PNG",
    15,
    40,
    90,
    18
  );

  /*
  ======================================
  QR CODE
  ======================================
  */

  const qr =
    await QRCode.toDataURL(

      `${window.location.origin}/tracking/${shipment.trackingNumber}`

    );

  pdf.addImage(
    qr,
    "PNG",
    160,
    40,
    28,
    28
  );

  /*
  ======================================
  STATUS BADGE
  ======================================
  */

  const delivered =
    shipment.status === "Delivered";

  pdf.setFillColor(

    ...(delivered
      ? [34,197,94]
      : [249,115,22])

  );

  pdf.roundedRect(
    130,
    42,
    25,
    8,
    2,
    2,
    "F"
  );

  pdf.setTextColor(
    255,
    255,
    255
  );

  pdf.setFontSize(8);

  pdf.text(
    delivered
      ? "PAID"
      : "TRANSIT",
    136,
    47
  );

  pdf.setTextColor(
    0,
    0,
    0
  );

}