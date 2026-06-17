import { useState } from "react";
import {trackShipment,listenToShipment,} from "../services/shipmentService";
import TrackingTimeline from "../components/TrackingTimeline";
import ShipmentHistory from "../components/ShipmentHistory";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

import { Helmet } from "react-helmet-async";

<Helmet>
  <title>
    Track Shipment | SureWay Express
  </title>

  <meta
    name="description"
    content="Track your shipment in real time with SureWay Express."
  />
</Helmet>

function Tracking() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [shipment, setShipment] = useState(null);
  const [error, setError] = useState("");

  const handleTrack = async () => {
  try {
    setError("");

    const results =
      await trackShipment(trackingNumber);

    if (results.length === 0) {
      setShipment(null);
      setError("Shipment not found");
      return;
    }

    const shipmentData = results[0];

    setShipment(shipmentData);

    listenToShipment(
      trackingNumber,
      (updatedShipment) => {
        setShipment(updatedShipment);
      }
    );
  } catch (err) {
    console.error(err);
    setError("Error tracking shipment");
  }
};

  return (
    <div className="max-w-5xl mx-auto p-6">
      <img
  src={logo}
  alt="SureWay Express"
  className="h-24 mb-4"
/>

      <h1 className="text-4xl font-bold mb-6">
        Track Shipment
      </h1>

      <div className="flex gap-4 mb-8">
        <input
          type="text"
          placeholder="Enter Tracking Number"
          value={trackingNumber}
          onChange={(e) => setTrackingNumber(e.target.value)}
          className="flex-1 border p-3 rounded"
        />

        <button
          onClick={handleTrack}
          className="bg-blue-900 text-white px-6 py-3 rounded"
        >
          Track
        </button>
      </div>

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded">
          {error}
        </div>
      )}

      {shipment && (
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">
            Shipment Details
          </h2>

          <Link to={`/tracking/${shipment.trackingNumber}`}
          className="inline-block mt-4 bg-blue-900 text-white px-4 py-2 rounded">
            Open Full Tracking Page
          </Link>

          <div className="grid md:grid-cols-2 gap-4">
            <p>
              <strong>Tracking Number:</strong>{" "}
              {shipment.trackingNumber}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {shipment.status}
            </p>

            <p>
              <strong>Origin:</strong>{" "}
              {shipment.origin}
            </p>

            <p>
              <strong>Destination:</strong>{" "}
              {shipment.destination}
            </p>

            <p>
              <strong>Current Location:</strong>{" "}
              {shipment.currentLocation}
            </p>
          </div>

          <TrackingTimeline
            status={shipment.status}
          />

          <ShipmentHistory
            history={shipment.history}
          />
        </div>
      )}
    </div>
  );
}

export default Tracking;