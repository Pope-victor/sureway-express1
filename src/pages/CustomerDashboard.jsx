import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUserShipments } from "../services/shipmentService";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CustomerDashboard() {
const { user } = useAuth();

const [shipments, setShipments] =
useState([]);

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

const generateInvoice = (shipment) => {
  // Placeholder invoice generation logic
  console.log("Generating invoice for shipment:", shipment);
  alert(`Invoice generated for tracking number ${shipment.trackingNumber}`);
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
      <div className="grid md:grid-cols-4 gap-6 mb-10">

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

      {/* ACTIVE SHIPMENTS */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">

        <h2 className="text-2xl font-bold mb-8">
          Active Shipments
        </h2>

        {activeShipments.length ===
        0 ? (
          <div className="text-center text-gray-500 py-8">
            No active shipments.
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-6">

            {activeShipments.map(
              (
                shipment
              ) => (
                <div
                  key={
                    shipment.id
                  }
                  className="border rounded-xl p-6"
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

  <Footer />
</>

);
}

export default CustomerDashboard;