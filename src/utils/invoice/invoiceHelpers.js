/*
=========================================
 SUREWAY EXPRESS
 Invoice Helper Functions
=========================================
*/

import {
  STATUS_COLORS,
  DEFAULT_FUEL_SURCHARGE,
  DEFAULT_TAX
} from "./invoiceConstants";

/*
-----------------------------------------
 Safe Value
-----------------------------------------
*/

export function safe(value) {

  if (
    value === undefined ||
    value === null ||
    value === ""
  ) {
    return "N/A";
  }

  return value;

}

/*
-----------------------------------------
 Currency
-----------------------------------------
*/

export function money(value) {

  return `$${Number(
    value || 0
  ).toLocaleString()}`;

}

/*
-----------------------------------------
 Date Formatter
-----------------------------------------
*/

export function formatDate(value) {

  if (!value) {

    return new Date().toLocaleDateString();

  }

  return new Date(value)
    .toLocaleDateString();

}

/*
-----------------------------------------
 Status Color
-----------------------------------------
*/

export function getStatusColor(status){

  return (
    STATUS_COLORS[status] ||
    STATUS_COLORS["Shipment Created"]
  );

}

/*
-----------------------------------------
 Invoice Number
-----------------------------------------
*/

export function invoiceNumber(shipment){

  return `INV-${shipment.trackingNumber}`;

}

/*
-----------------------------------------
 Calculate Charges
-----------------------------------------
*/

export function calculateCharges(
  shipment
){

  const shipping =
    Number(
      shipment.shippingCost || 0
    );

  const insurance =
    Number(
      shipment.insuranceCost || 0
    );

  const fuel =
    Number(
      shipment.fuelSurcharge ??
      DEFAULT_FUEL_SURCHARGE
    );

  const tax =
    Number(
      shipment.tax ??
      DEFAULT_TAX
    );

  const total =
    shipping +
    insurance +
    fuel +
    tax;

  return {

    shipping,

    insurance,

    fuel,

    tax,

    total

  };

}

/*
-----------------------------------------
 Delivery Progress
-----------------------------------------
*/

export function shipmentProgress(
  status
){

  switch(status){

    case "Shipment Created":
      return 20;

    case "Picked Up":
      return 35;

    case "In Transit":
      return 55;

    case "Arrived at Hub":
      return 75;

    case "Out for Delivery":
      return 90;

    case "Delivered":
      return 100;

    default:
      return 20;

  }

}

/*
-----------------------------------------
 Route Builder
-----------------------------------------
*/

export function shipmentRoute(
  shipment
){

  if(
    shipment.route &&
    shipment.route.length
  ){

    return shipment.route;

  }

  return [

    shipment.origin,

    shipment.currentLocation,

    shipment.destination

  ].filter(Boolean);

}