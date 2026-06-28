import { useEffect, useState } from "react";
import {
  getShipments,
  deleteShipment,
} from "../services/shipmentService";
import { getDrivers } from "../services/driverService";
import { updateShipment } from "../services/shipmentService";

import { updateShipmentWithNotification } from "../utils/shipmentActions";
import { generateInvoice, } from "../utils/generateInvoice";
import { generateLabel, } from "../utils/generateLabel";

import CreateShipmentForm from "../components/CreateShipmentForm";
import AnalyticsChart from "../components/AnalyticsChart";
import QuotesManager from "../components/QuotesManager";
import UploadDocument from "../components/UploadDocument";
import UserManager from "../components/UserManager";
import ActivityLogs from "../components/ActivityLogs";
import TicketManager from "../components/TicketManager";
import DriverManager from "../components/DriverManager";

function Admin() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [drivers, setDrivers] = useState([]);

  const fetchData = async () => {
    try {
      const data = await getShipments();
      setShipments(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const loadData = async () => {
    await fetchData();

    const driverData =
      await getDrivers();

    setDrivers(driverData);
  };

  loadData();
}, []);

  const handleStatusChange = async (
    shipment,
    status
  ) => {
    try {
      await updateShipmentWithNotification(
        shipment,
        { status }
      );

      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  const handleLocationUpdate = async (
    shipment,
    currentLocation
  ) => {
    try {
      await updateShipmentWithNotification(
        shipment,
        {
          currentLocation,
        }
      );

      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteShipment(id);
      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  const markDelivered = async (
  shipment
) => {

  const recipientName =
    prompt(
      "Recipient Name"
    );

  if (!recipientName) return;

  const deliveryNotes =
    prompt(
      "Delivery Notes"
    ) || "";

  await updateShipmentWithNotification(
    shipment,
    {
      status: "Delivered",

      deliveredTo:
        recipientName,

      deliveredAt:
        new Date().toISOString(),

      deliveryNotes,
    }
  );

  fetchData();
};

  const copyTrackingLink = (
    trackingNumber
  ) => {
    const link =
      `${window.location.origin}/tracking/${trackingNumber}`;

    navigator.clipboard.writeText(link);

    alert("Tracking link copied!");
  };

  const totalRevenue = shipments.reduce(
  (sum, shipment) =>
    sum +
    Number(shipment.shippingCost || 0) +
    Number(shipment.insuranceCost || 0),
  0
);

  const deliveredCount = shipments.filter(
    (s) => s.status === "Delivered"
  ).length;

  const successRate =
    shipments.length > 0
      ? (
          (deliveredCount /
            shipments.length) *
          100
        ).toFixed(1)
      : 0;

  const filteredShipments =
    shipments.filter((shipment) => {
      const term =
        search.toLowerCase();

      return (
        shipment.trackingNumber
          ?.toLowerCase()
          .includes(term) ||
        shipment.origin
          ?.toLowerCase()
          .includes(term) ||
        shipment.destination
          ?.toLowerCase()
          .includes(term) ||
        shipment.status
          ?.toLowerCase()
          .includes(term)
      );
    });

    const destinationStats = {};

shipments.forEach((s) => {
  destinationStats[s.destination] =
    (destinationStats[s.destination] || 0) + 1;
});

const topDestinations =
  Object.entries(destinationStats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  if (loading) {
    return (
      <div className="p-6">
        Loading shipments...
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      <CreateShipmentForm
        onCreated={fetchData}
      />

      {/* Analytics */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-900 text-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">
            Total Shipments
          </h3>

          <p className="text-3xl">
            {shipments.length}
          </p>
        </div>

        <div className="bg-green-700 text-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">
            Active
          </h3>

          <p className="text-3xl">
            {
              shipments.filter(
                (s) =>
                  s.status !==
                  "Delivered"
              ).length
            }
          </p>
        </div>

        <div className="bg-gray-800 text-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">
            Delivered
          </h3>

          <p className="text-3xl">
            {deliveredCount}
          </p>
        </div>

        <div className="bg-purple-700 text-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">
            Success Rate
          </h3>

          <p className="text-3xl">
            {successRate}%
          </p>
        </div>

        <div className="bg-yellow-600 text-white p-4 rounded-lg shadow">
  <h3 className="font-semibold">
    Total Revenue
  </h3>

  <p className="text-3xl">
    ${totalRevenue.toLocaleString()}
  </p>
</div>

<div className="bg-white p-6 rounded-lg shadow mt-8">
  <h2 className="text-xl font-bold mb-4">
    Top Destinations
  </h2>

  {topDestinations.map(([city, count]) => (
    <div
      key={city}
      className="flex justify-between border-b py-2"
    >
      <span>{city}</span>
      <span>{count}</span>
    </div>
  ))}
</div>
      </div>

      <div className="mb-8">
        <AnalyticsChart
          shipments={shipments}
        />
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search tracking number, origin, destination, status..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="w-full border rounded p-3"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">
                Tracking
              </th>

              <th className="p-3 text-left">
                Status
              </th>

              <th className="p-3 text-left">
                Current Location
              </th>

              <th className="p-3 text-left">
                Origin
              </th>

              <th className="p-3 text-left">
                Destination
              </th>

              <th className="p-3 text-left">
                Actions
              </th>

              <th className="p-3">
               Documents
              </th>

              <th className="p-3 text-left">
               Driver
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredShipments.map(
              (shipment) => (
                <tr
                  key={shipment.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-3 font-medium">
                    {
                      shipment.trackingNumber
                    }
                  </td>

                  <td className="p-3">
                    <select
                      value={
                        shipment.status
                      }
                      onChange={(e) =>
                        handleStatusChange(
                          shipment,
                          e.target.value
                        )
                      }
                      className="border rounded px-2 py-1"
                    >
                      <option>
                        Shipment Created
                      </option>

                      <option>
                        Picked Up
                      </option>

                      <option>
                        In Transit
                      </option>

                      <option>
                        Arrived at Hub
                      </option>

                      <option>
                        Out for Delivery
                      </option>

                      <option>
                        Delivered
                      </option>
                    </select>
                  </td>

                  <td className="p-3">
                    <input
                      type="text"
                      defaultValue={
                        shipment.currentLocation ||
                        ""
                      }
                      onBlur={(e) =>
                        handleLocationUpdate(
                          shipment,
                          e.target.value
                        )
                      }
                      className="border rounded px-2 py-1 w-full"
                    />
                  </td>

                  <td className="p-3">
                    {shipment.origin}
                  </td>

                  <td className="p-3">
                    {
                      shipment.destination
                    }
                  </td>

                  <td className="p-3">
  <div className="flex flex-wrap gap-2">

    <button
      onClick={() =>
        copyTrackingLink(
          shipment.trackingNumber
        )
      }
      className="bg-blue-600 text-white px-3 py-1 rounded"
    >
      Link
    </button>

    <button
      onClick={() =>
        generateInvoice(shipment)
      }
      className="bg-purple-600 text-white px-3 py-1 rounded"
    >
      Invoice
    </button>

    <button
      onClick={() =>
        generateLabel(shipment)
      }
      className="bg-orange-600 text-white px-3 py-1 rounded"
    >
      Label
    </button>

    <button
      onClick={() =>
        markDelivered(shipment)
      }
      className="bg-green-600 text-white px-3 py-1 rounded"
    >
      Deliver
    </button>

    <button
      onClick={() =>
        handleDelete(
          shipment.id
        )
      }
      className="bg-red-600 text-white px-3 py-1 rounded"
    >
      Delete
    </button>

  </div>
</td>

                  <td className="p-3">
  <UploadDocument
    shipment={shipment}
    onUploaded={fetchData}
  />
</td>

<td className="p-3">

  <select
    value={shipment.driverId || ""}

    onChange={async (e) => {

      const driver =
        drivers.find(
          d => d.id === e.target.value
        );

      if (!driver) return;

      await updateShipment(
        shipment.id,
        {
          driverId: driver.id,
          driverName: driver.name,
        }
      );

      fetchData();
    }}

    className="border rounded p-2"
  >

    <option value="">
      Assign Driver
    </option>

    {drivers.map(driver => (
      <option
        key={driver.id}
        value={driver.id}
      >
        {driver.name}
      </option>
    ))}

  </select>

</td>
                </tr>
              )
            )}
          </tbody>
        </table>

        {filteredShipments.length ===
          0 && (
          <div className="p-6 text-center text-gray-500">
            No shipments found.
          </div>
        )}

        <div className="mt-10">
  <TicketManager />
</div>

        <div className="mt-10">
  <ActivityLogs />
</div> 

        <div className="mt-10">
        <UserManager />
        </div>

        <div className="mt-10">
        <QuotesManager />
        </div>

        <div className="mt-10">
        <DriverManager />
        </div>

      </div>
    </div>
  );
}

export default Admin;