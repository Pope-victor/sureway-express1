import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import { useAuth } from "../context/AuthContext";
import { getUserShipments } from "../services/shipmentService";
import logo from "../assets/logo.png";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CustomerDashboard() {
const { user } = useAuth();

const [shipments, setShipments] =
useState([]);

const [
  selectedShipment,
  setSelectedShipment
] = useState(null);

const getStatusColor = (
  status
) => {

  switch (status) {

    case "Delivered":
      return "bg-green-500";

    case "Out for Delivery":
      return "bg-orange-500";

    case "In Transit":
      return "bg-blue-500";

    case "Arrived at Hub":
      return "bg-purple-500";

    default:
      return "bg-gray-500";

  }

};

const [search, setSearch] =
useState("");

useEffect(() => {
const loadShipments =
async () => {
if (!user) return;

    const data =
  await getUserShipments(
    user.uid
  );

console.log("USER UID:", user.uid);
console.log("SHIPMENTS FOUND:", data);

setShipments(data);
  };

loadShipments();

}, [user]);

const activeShipments =
shipments.filter(
(s) =>
s.status !== "Delivered"
);

const deliveredShipments =
shipments.filter(
(s) =>
s.status === "Delivered"
);

const createdCount =
  shipments.filter(
    (s) =>
      s.status ===
      "Shipment Created"
  ).length;

const transitCount =
  shipments.filter(
    (s) =>
      s.status ===
      "In Transit"
  ).length;

const outForDeliveryCount =
  shipments.filter(
    (s) =>
      s.status ===
      "Out for Delivery"
  ).length;

  const recentActivities =
  shipments
    .flatMap((shipment) =>
      (shipment.history || []).map(
        (item) => ({
          ...item,
          trackingNumber:
            shipment.trackingNumber,
        })
      )
    )
    .sort(
      (a, b) =>
        new Date(b.timestamp) -
        new Date(a.timestamp)
    )
    .slice(0, 5);

const filteredShipments =
shipments.filter((shipment) =>
  shipment.trackingNumber
    ?.toLowerCase()
    .includes(
      search.toLowerCase()
    )
);

const generateInvoice = (shipment) => {
  // Placeholder invoice generation logic
  console.log("Generating invoice for shipment:", shipment);
  alert(`Invoice generated for tracking number ${shipment.trackingNumber}`);
};

const generateLabel = (shipment) => {
  // Placeholder label generation logic
  console.log("Generating label for shipment:", shipment);
  alert(`Label generated for tracking number ${shipment.trackingNumber}`);
};

const downloadInvoice = (
  shipment
) => {

  const pdf =
    new jsPDF();

    pdf.addImage(
  logo,
  "PNG",
  15,
  10,
  40,
  20
);

  pdf.setFillColor(
  10,
  37,
  99
);

pdf.rect(
  0,
  0,
  210,
  35,
  "F"
);

pdf.setTextColor(
  255,
  255,
  255
);

pdf.setFontSize(22);

pdf.text(
  "SUREWAY EXPRESS",
  65,
  18
);

pdf.setFontSize(12);

pdf.text(
  "Global Courier & Logistics",
  65,
  28
);

pdf.setTextColor(
  0,
  0,
  0
);

pdf.setFontSize(18);

pdf.text(
  "INVOICE",
  20,
  50
);

pdf.setFillColor(
  34,
  197,
  94
);

pdf.roundedRect(
  150,
  42,
  35,
  12,
  3,
  3,
  "F"
);

pdf.setTextColor(
  255,
  255,
  255
);

pdf.setFontSize(10);

pdf.text(
  "PAID",
  162,
  50
);

pdf.setTextColor(
  0,
  0,
  0
);

pdf.setFontSize(11);

pdf.text(
  `Invoice No: INV-${shipment.trackingNumber}`,
  20,
  65
);

pdf.text(
  `Tracking No: ${shipment.trackingNumber}`,
  20,
  75
);

pdf.text(
  `Date: ${new Date().toLocaleDateString()}`,
  20,
  85
);

// COMPANY INFORMATION

pdf.setDrawColor(220);

pdf.line(
15,
92,
195,
92
);

pdf.setFontSize(11);

pdf.setTextColor(10,37,99);

pdf.text(
"SureWay Express Ltd.",
20,
100
);

pdf.setFontSize(9);

pdf.setTextColor(80);

pdf.text(
"Head Office:",
20,
107
);

pdf.text(
"Bahnhofstrasse 15",
20,
113
);

pdf.text(
"8001 Zurich, Switzerland",
20,
119
);

pdf.text(
"Phone: +41 44 555 8888",
110,
107
);

pdf.text(
"support@surewayexpress.com",
110,
113
);

pdf.text(
"www.surewayexpress.com",
110,
119
);

pdf.line(
15,
125,
195,
125
);

// BILL TO

pdf.setFillColor(245,247,250);

pdf.roundedRect(
  15,
  130,
  85,
  42,
  3,
  3,
  "F"
);

pdf.setTextColor(10,37,99);

pdf.setFontSize(13);

pdf.text(
  "BILL TO",
  20,
  105
);

pdf.setFontSize(10);

pdf.setTextColor(0,0,0);

pdf.text(
  shipment.senderName || "N/A",
  20,
  150
);

pdf.text(
  shipment.customerEmail || "customer@email.com",
  20,
  158
);

pdf.text(
  shipment.senderPhone || "+1 000 000 0000",
  20,
  166
);


// SHIP TO

pdf.setFillColor(245,247,250);

pdf.roundedRect(
  110,
  95,
  85,
  42,
  3,
  3,
  "F"
);

pdf.setTextColor(10,37,99);

pdf.setFontSize(13);

pdf.text(
  "SHIP TO",
  150,
  105
);

pdf.setFontSize(10);

pdf.setTextColor(0,0,0);

pdf.text(
  shipment.receiverName || "N/A",
  115,
  115
);

pdf.text(
  shipment.destination || "N/A",
  115,
  158
);

pdf.text(
  shipment.receiverPhone || "+1 000 000 0000",
  115,
  166
);

// SHIPMENT DETAILS

pdf.setFillColor(245, 247, 250);

pdf.roundedRect(
  15,
  180,
  180,
  45,
  3,
  3,
  "F"
);

pdf.setFontSize(14);

pdf.setTextColor(10, 37, 99);

pdf.text(
  "SHIPMENT DETAILS",
  20,
  190
);

pdf.setFontSize(11);

pdf.setTextColor(0, 0, 0);

pdf.text(
  `Status: ${shipment.status}`,
  20,
  200
);

pdf.text(
  `Current Location: ${shipment.currentLocation || "N/A"}`,
  20,
  208
);

pdf.text(
  `Service Type: ${
    shipment.serviceType ||
    "Express Delivery"
  }`,
  110,
  160
);

pdf.text(
  `Weight: ${
    shipment.weight || 0
  } kg`,
  110,
  168
);


// COST BREAKDOWN

pdf.setFillColor(
  10,
  37,
  99
);

pdf.rect(
  15,
  180,
  180,
  10,
  "F"
);

pdf.setTextColor(
  255,
  255,
  255
);

pdf.text(
  "COST BREAKDOWN",
  20,
  187
);

pdf.setTextColor(
  0,
  0,
  0
);

pdf.rect(
  15,
  190,
  180,
  35
);

pdf.text(
  `Shipping Cost`,
  20,
  202
);

pdf.text(
  `$${shipment.shippingCost || 0}`,
  160,
  202
);

pdf.text(
  `Insurance Cost`,
  20,
  212
);

pdf.text(
  `$${shipment.insuranceCost || 0}`,
  160,
  212
);

const total =
  (shipment.shippingCost || 0) +
  (shipment.insuranceCost || 0);

pdf.setFontSize(13);

pdf.setTextColor(
  10,
  37,
  99
);

pdf.setFillColor(
  16,
  185,
  129
);

pdf.roundedRect(
  125,
  230,
  70,
  18,
  3,
  3,
  "F"
);

pdf.setTextColor(
  255,
  255,
  255
);

pdf.setFontSize(14);

pdf.text(
  `TOTAL: $${total}`,
  135,
  253
);

pdf.setDrawColor(
  180,
  180,
  180
);

pdf.line(
  130,
  255,
  185,
  255
);

pdf.setFontSize(10);

pdf.text(
  "Authorized Signature",
  138,
  262
);

// FOOTER

pdf.setDrawColor(
  200,
  200,
  200
);

pdf.line(
  15,
  265,
  195,
  265
);

pdf.setFontSize(9);

pdf.setTextColor(
  100,
  100,
  100
);

pdf.text(
  "SureWay Express | Global Courier & Logistics",
  20,
  275
);

pdf.text(
  "support@surewayexpress.com",
  20,
  282
);

pdf.text(
  "www.surewayexpress.com",
  130,
  282
);

  pdf.save(
    `${shipment.trackingNumber}-invoice.pdf`
  );

};

return (
<> <Navbar />

  <div className="min-h-screen bg-gray-100">

    {/* Hero */}
    <section className="bg-gradient-to-r from-blue-950 to-blue-800 text-white py-14">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-3">
          Customer Dashboard
        </h1>

        <p className="text-blue-100">
          Welcome back{" "}
          {user?.email}
        </p>

      </div>

    </section>

    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* KPI CARDS */}
      <div className="grid md:grid-cols-7 gap-6 mb-10">

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-4xl font-bold text-blue-900">
            {shipments.length}
          </h3>

          <p className="text-gray-600 mt-2">
            Total Shipments
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-4xl font-bold text-orange-500">
            {
              activeShipments.length
            }
          </h3>

          <p className="text-gray-600 mt-2">
            Active Shipments
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-4xl font-bold text-green-600">
            {
              deliveredShipments.length
            }
          </h3>

          <p className="text-gray-600 mt-2">
            Delivered
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-4xl font-bold text-purple-600">
            24/7
          </h3>

          <p className="text-gray-600 mt-2">
            Live Tracking
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
  <h3 className="text-4xl font-bold text-blue-500">
    {createdCount}
  </h3>

  <p className="text-gray-600 mt-2">
    Created
  </p>
</div>

<div className="bg-white rounded-2xl shadow-lg p-6">
  <h3 className="text-4xl font-bold text-orange-500">
    {transitCount}
  </h3>

  <p className="text-gray-600 mt-2">
    In Transit
  </p>
</div>

<div className="bg-white rounded-2xl shadow-lg p-6">
  <h3 className="text-4xl font-bold text-green-500">
    {outForDeliveryCount}
  </h3>

  <p className="text-gray-600 mt-2">
    Out For Delivery
  </p>
</div>

      </div>

      {/* QUICK ACTIONS */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">

        <h2 className="text-2xl font-bold mb-6">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-3 gap-5">

          <a
            href="/tracking"
            className="bg-blue-900 text-white p-5 rounded-xl text-center font-semibold"
          >
            Track Shipment
          </a>

          <a
            href="/quote"
            className="bg-green-600 text-white p-5 rounded-xl text-center font-semibold"
          >
            Request Quote
          </a>

          <a
            href="/contact"
            className="bg-purple-600 text-white p-5 rounded-xl text-center font-semibold"
          >
            Contact Support
          </a>

        </div>

      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">

  <h2 className="text-2xl font-bold mb-6">
    Recent Activity
  </h2>

  {recentActivities.length === 0 ? (
    <p className="text-gray-500">
      No shipment activity yet.
    </p>
  ) : (
    <div className="space-y-4">

      {recentActivities.map(
        (activity, index) => (
          <div
            key={index}
            className="border-l-4 border-blue-900 pl-4 py-2"
          >

            <p className="font-semibold">
              {
                activity.trackingNumber
              }
            </p>

            <p className="text-gray-700">
              {activity.status}
            </p>

            <p className="text-gray-500 text-sm">
              {activity.location}
            </p>

            <p className="text-gray-400 text-xs">
              {new Date(
                activity.timestamp
              ).toLocaleString()}
            </p>

          </div>
        )
      )}

    </div>
  )}

</div>

      {/* ACTIVE SHIPMENTS */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">

        <h2 className="text-2xl font-bold mb-8">
          Active Shipments
        </h2>

        <input
  type="text"
  placeholder="Search Tracking Number..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
  className="w-full border p-3 rounded-lg mb-6"
/>

        {activeShipments.length ===
        0 ? (
          <div className="text-center text-gray-500 py-8">
            No active shipments.
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-6">

            {filteredShipments
  .filter(
    (s) =>
      s.status !== "Delivered"
  )
  .map(
              (
                shipment
              ) => (
               <div
  key={
    shipment.id
  }
  onClick={() =>
    setSelectedShipment(
      shipment
    )
  }
  className="border rounded-xl p-6 cursor-pointer hover:shadow-lg transition"
>

                  <button
  onClick={() =>
    generateInvoice(
      shipment
    )
  }
>
  Invoice
</button>

<button
  onClick={() =>
    generateLabel(
      shipment
    )
  }
>
  Label
</button>

                  <div className="flex justify-between mb-4">

                    <h3 className="font-bold text-lg">
                      {
                        shipment.trackingNumber
                      }
                    </h3>

                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">
                      {
                        shipment.status
                      }
                    </span>

                  </div>

                  <p className="mb-2">
                    <strong>
                      Destination:
                    </strong>{" "}
                    {
                      shipment.destination
                    }
                  </p>

                  <p>
                    <strong>
                      Current:
                    </strong>{" "}
                    {
                      shipment.currentLocation
                    }
                  </p>

                </div>
              )
            )}

          </div>
        )}

      </div>

      {/* DELIVERED */}
      <div className="bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-2xl font-bold mb-8">
          Delivered Shipments
        </h2>

        {deliveredShipments.length ===
        0 ? (
          <div className="text-center text-gray-500 py-8">
            No delivered shipments.
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="p-4 text-left">
                    Tracking
                  </th>

                  <th className="p-4 text-left">
                    Destination
                  </th>

                  <th className="p-4 text-left">
                    Status
                  </th>

                  <th className="p-3">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {deliveredShipments.map(
                  (
                    shipment
                  ) => (
                    <tr
                      key={
                        shipment.id
                      }
                      className="border-b"
                    >

                      <td className="p-4 font-semibold">
                        {
                          shipment.trackingNumber
                        }
                      </td>

                      <td className="p-4">
                        {
                          shipment.destination
                        }
                      </td>

                      <td className="p-4">

                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">

                          Delivered

                        </span>

                      </td>

                      <td className="p-3">

                        <a
                           href={`/tracking/${shipment.trackingNumber}`}
                          className="bg-blue-900 text-white px-3 py-2 rounded" >
                          View
                        </a>

                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>

  </div>

  {selectedShipment && (

<div className="fixed inset-0 bg-blue-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"> 

    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto">

      <div className="bg-gradient-to-r from-blue-950 to-blue-700 text-white p-6 rounded-2xl mb-6">

  <div className="flex justify-between items-center">

    <div>

      <p className="text-blue-200 uppercase tracking-widest text-sm">
        Shipment Overview
      </p>

      <h2 className="text-3xl font-bold">
        Shipment Details
      </h2>

      <p className="text-blue-200 mt-1">
        {
          selectedShipment.trackingNumber
        }
      </p>

    </div>

    <button
  onClick={() =>
    setSelectedShipment(null)
  }
  className="bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-full text-white font-bold"
>
  ✕
</button>

  </div>

</div>

{/* SHIPMENT SUMMARY */}

<div className="grid md:grid-cols-4 gap-4 mb-8">

  <div className="bg-blue-50 p-4 rounded-xl">
    <p className="text-sm text-gray-500">
      Service
    </p>

    <p className="font-bold text-blue-900">
      {selectedShipment.serviceType || "Express Delivery"}
    </p>
  </div>

  <div className="bg-green-50 p-4 rounded-xl">
    <p className="text-sm text-gray-500">
      Weight
    </p>

    <p className="font-bold text-green-700">
      {selectedShipment.weight || 0} kg
    </p>
  </div>

  <div className="bg-orange-50 p-4 rounded-xl">
    <p className="text-sm text-gray-500">
      Shipping Cost
    </p>

    <p className="font-bold text-orange-700">
      ${selectedShipment.shippingCost || 0}
    </p>
  </div>

  <div className="bg-purple-50 p-4 rounded-xl">
    <p className="text-sm text-gray-500">
      Delivery Date
    </p>

    <p className="font-bold text-purple-700">
      {selectedShipment.estimatedDelivery || "Pending"}
    </p>
  </div>

</div>

{/* SHIPMENT STATS */}

<div className="grid md:grid-cols-4 gap-4 mb-8">

  <div className="bg-white border rounded-xl p-4 shadow-sm">

  <p className="text-gray-500 text-sm">
    Shipment ID
  </p>

  <p className="font-bold text-blue-900">
    {selectedShipment.id}
  </p>

</div>

  <div className="bg-white border rounded-xl p-4 shadow-sm">

    <p className="text-gray-500 text-sm">
      Tracking Number
    </p>

    <p className="font-bold text-blue-900">
      {selectedShipment.trackingNumber}
    </p>

  </div>

  <div className="bg-white border rounded-xl p-4 shadow-sm">

    <p className="text-gray-500 text-sm">
      Current Status
    </p>

    <p className="font-bold text-green-600">
      {selectedShipment.status}
    </p>

  </div>

  <div className="bg-white border rounded-xl p-4 shadow-sm">

    <p className="text-gray-500 text-sm">
      Created Date
    </p>

    <p className="font-bold">
      {selectedShipment.createdAt
        ? new Date(
            selectedShipment.createdAt.seconds
              ? selectedShipment.createdAt.seconds * 1000
              : selectedShipment.createdAt
          ).toLocaleDateString()
        : "N/A"}
    </p>

  </div>

  <div className="bg-white border rounded-xl p-4 shadow-sm">

    <p className="text-gray-500 text-sm">
      Driver
    </p>

    <p className="font-bold">
      {selectedShipment.driverName ||
        "Not Assigned"}
    </p>

  </div>

</div>

<div className="mb-8">

  <div className="flex justify-between mb-2">

    <span className="font-semibold">
      Delivery Progress
    </span>

    <span className="font-semibold text-blue-900">
      {selectedShipment.status === "Delivered"
        ? "100%"
        : selectedShipment.status === "Out for Delivery"
        ? "90%"
        : selectedShipment.status === "Arrived at Hub"
        ? "70%"
        : selectedShipment.status === "In Transit"
        ? "50%"
        : "20%"}
    </span>

  </div>

  <div className="w-full bg-gray-200 rounded-full h-3">

    <div
      className="bg-green-500 h-3 rounded-full"
      style={{
        width:
          selectedShipment.status === "Delivered"
            ? "100%"
            : selectedShipment.status === "Out for Delivery"
            ? "90%"
            : selectedShipment.status === "Arrived at Hub"
            ? "70%"
            : selectedShipment.status === "In Transit"
            ? "50%"
            : "20%"
      }}
    />

  </div>

</div>

<div className="bg-white border rounded-2xl p-6 mb-8">

  <h3 className="text-xl font-bold mb-4">
    Customer Information
  </h3>

  <div className="grid md:grid-cols-2 gap-4">

    <div>
      <p className="text-gray-500">
        Customer Name
      </p>

      <p className="font-semibold">
        {selectedShipment.customerName || "N/A"}
      </p>
    </div>

    <div>
      <p className="text-gray-500">
        Customer Email
      </p>

      <p className="font-semibold">
        {selectedShipment.customerEmail || "N/A"}
      </p>
    </div>

  </div>

</div>

<div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 mb-8">

  <h3 className="text-xl font-bold mb-4">
    Shipment Charges
  </h3>

  <div className="grid md:grid-cols-2 gap-4">

    <div>
      <p className="text-gray-500">
        Shipping Cost
      </p>

      <p className="text-2xl font-bold text-green-600">
        ${selectedShipment.shippingCost || 0}
      </p>
    </div>

    <div>
      <p className="text-gray-500">
        Insurance Cost
      </p>

      <p className="text-2xl font-bold text-blue-600">
        ${selectedShipment.insuranceCost || 0}
      </p>
    </div>

  </div>

</div>

{/* ROUTE JOURNEY */}

<div className="bg-gray-50 rounded-2xl p-6 mb-8">

  <h3 className="text-xl font-bold mb-6">
    Shipment Route
  </h3>

  <div className="flex flex-wrap items-center gap-3">

    {(selectedShipment.route || []).map(
      (location, index) => {

        const isCurrent =
          location ===
          selectedShipment.currentLocation;

        return (
          <div
            key={index}
            className="flex items-center"
          >

            <div
              className={`px-4 py-2 rounded-full font-semibold ${
                isCurrent
                  ? "bg-green-500 text-white"
                  : "bg-white border"
              }`}
            >
              {location}
            </div>

            {index !==
              selectedShipment.route.length - 1 && (
              <span className="mx-2 text-gray-400 text-xl">
                →
              </span>
            )}

          </div>
        );
      }
    )}

  </div>

</div>

     <div className="p-6 grid md:grid-cols-2 gap-6">

  <div className="bg-gray-50 p-4 rounded-xl">
    <p className="text-sm text-gray-500">
      Tracking Number
    </p>
    <p className="font-bold">
      {selectedShipment.trackingNumber}
    </p>
  </div>

  <div className="bg-blue-50 p-4 rounded-lg">

  <p className="text-sm text-gray-500">
    Status
  </p>

  <span
    className={`${getStatusColor(
      selectedShipment.status
    )} text-white px-4 py-2 rounded-full text-sm font-semibold`}
  >
    {selectedShipment.status}
  </span>

</div>

  <div className="bg-gray-50 p-4 rounded-xl">
    <p className="text-sm text-gray-500">
      Origin
    </p>
    <p className="font-bold">
      {selectedShipment.origin}
    </p>
  </div>

  <div className="bg-gray-50 p-4 rounded-xl">
    <p className="text-sm text-gray-500">
      Destination
    </p>
    <p className="font-bold">
      {selectedShipment.destination}
    </p>
  </div>

  <div className="bg-gray-50 p-4 rounded-xl">
    <p className="text-sm text-gray-500">
      Current Location
    </p>
    <p className="font-bold">
      {selectedShipment.currentLocation}
    </p>
  </div>

  <div className="bg-gray-50 p-4 rounded-xl">
    <p className="text-sm text-gray-500">
      Sender
    </p>
    <p className="font-bold">
      {selectedShipment.senderName}
    </p>
  </div>

  <div className="bg-gray-50 p-4 rounded-xl md:col-span-2">
    <p className="text-sm text-gray-500">
      Receiver
    </p>
    <p className="font-bold">
      {selectedShipment.receiverName}
    </p>
  </div>

  <div className="md:col-span-2 mt-6">
  <h3 className="text-xl font-bold mb-4">
    Shipment Journey
  </h3>

  <div className="space-y-3">
    {(selectedShipment.history || []).map(
      (item, index) => (
        <div
          key={index}
          className="border-l-4 border-blue-900 pl-4 py-2 bg-gray-50 rounded"
        >
          <p className="font-semibold">
            {item.status}
          </p>

          <p className="text-gray-600">
            {item.location}
          </p>

          <p className="text-sm text-gray-400">
            {new Date(
              item.timestamp
            ).toLocaleString()}
          </p>
        </div>
      )
    )}
  </div>
</div>

<div className="md:col-span-2 mt-6 flex gap-4">

  <button
    onClick={() =>
      downloadInvoice(
        selectedShipment
      )
    }
    className="bg-blue-900 text-white px-6 py-3 rounded-xl hover:bg-blue-800"
  >
    Download Invoice
  </button>

</div>

</div>

    </div>

  </div>

)}

  <Footer />
</>

);
}

export default CustomerDashboard;