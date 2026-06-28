import autoTable from "jspdf-autotable";

import { COLORS } from "./Branding";

/*
==================================================
 CHARGES TABLE
==================================================
*/

export function drawChargesTable(pdf, shipment) {

  const shippingCost =
    Number(shipment.shippingCost || 0);

  const insuranceCost =
    Number(shipment.insuranceCost || 0);

  const tax =
    Number(shipment.tax || 0);

  const handlingFee =
    Number(shipment.handlingFee || 0);

  const customsFee =
    Number(shipment.customsFee || 0);

  const total =
    shippingCost +
    insuranceCost +
    tax +
    handlingFee +
    customsFee;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(16);
  pdf.setTextColor(...COLORS.primary);

  pdf.text(
    "CHARGES SUMMARY",
    15,
    25
  );

  autoTable(pdf, {

    startY: 32,

    head: [[
      "Description",
      "Amount"
    ]],

    body: [

      [
        "Shipping Cost",
        `$${shippingCost.toFixed(2)}`
      ],

      [
        "Insurance",
        `$${insuranceCost.toFixed(2)}`
      ],

      [
        "Tax",
        `$${tax.toFixed(2)}`
      ],

      [
        "Handling Fee",
        `$${handlingFee.toFixed(2)}`
      ],

      [
        "Customs Fee",
        `$${customsFee.toFixed(2)}`
      ],

      [
        "TOTAL",
        `$${total.toFixed(2)}`
      ]

    ],

    theme: "grid",

    styles: {

      fontSize: 10,

      cellPadding: 4,

      lineColor: COLORS.border,

      lineWidth: 0.2

    },

    headStyles: {

      fillColor: COLORS.primary,

      textColor: [255,255,255],

      fontStyle: "bold"

    },

    alternateRowStyles: {

      fillColor: COLORS.light

    },

    columnStyles: {

      1: {

        halign: "right"

      }

    },

    didParseCell(data){

      if(
        data.row.index === 5
      ){

        data.cell.styles.fillColor =
          COLORS.success;

        data.cell.styles.textColor =
          [255,255,255];

        data.cell.styles.fontStyle =
          "bold";

      }

    }

  });

}