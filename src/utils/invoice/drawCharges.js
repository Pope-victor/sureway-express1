/*
=========================================
 SUREWAY EXPRESS
 Charges Table
=========================================
*/

import autoTable from "jspdf-autotable";

import { COLORS } from "./invoiceConstants";

import { money, calculateCharges } from "./invoiceHelpers";

export function drawCharges(pdf, shipment) {

  const charges =
    calculateCharges(shipment);

  pdf.setFont("helvetica","bold");

  pdf.setFontSize(16);

  pdf.setTextColor(...COLORS.primary);

  pdf.text(
    "CHARGES",
    15,
    20
  );

  autoTable(pdf,{

    startY:28,

    head:[[
      "Description",
      "Qty",
      "Unit Price",
      "Amount"
    ]],

    body:[

      [
        shipment.serviceType ||
        "Express Delivery",

        "1",

        money(charges.shipping),

        money(charges.shipping)
      ],

      [
        "Insurance",

        "1",

        money(charges.insurance),

        money(charges.insurance)
      ],

      [
        "Fuel Surcharge",

        "1",

        money(charges.fuel),

        money(charges.fuel)
      ],

      [
        "Tax",

        "1",

        money(charges.tax),

        money(charges.tax)
      ]

    ],

    theme:"grid",

    headStyles:{

      fillColor:COLORS.primary,

      textColor:[255,255,255],

      halign:"center",

      fontStyle:"bold"

    },

    styles:{

      fontSize:10,

      cellPadding:4,

      lineColor:COLORS.border,

      lineWidth:0.2

    },

    columnStyles:{

      1:{
        halign:"center"
      },

      2:{
        halign:"right"
      },

      3:{
        halign:"right"
      }

    }

  });

  const finalY =
    pdf.lastAutoTable.finalY;

  pdf.setFillColor(...COLORS.primary);

  pdf.roundedRect(

    120,

    finalY + 8,

    75,

    14,

    2,

    2,

    "F"

  );

  pdf.setFont("helvetica","bold");

  pdf.setFontSize(12);

  pdf.setTextColor(255,255,255);

  pdf.text(

    `TOTAL  ${money(charges.total)}`,

    127,

    finalY + 17

  );

}