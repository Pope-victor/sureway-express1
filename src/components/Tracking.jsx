import { useState } from "react";
import { trackShipment } from "../services/shipmentService";
import TrackingTimeline from "./TrackingTimeline";

function Tracking() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [result, setResult] = useState(null);

  const handleTrack = async () => {
    const data = await trackShipment(trackingNumber);
    setResult(data[0]);
  };

  return (
    <section className="py-16 text-center">
      <h2 className="text-3xl font-bold mb-6">
        Track Your Shipment
      </h2>

      <div className="flex justify-center gap-4 mb-6">
        <input
          className="border px-4 py-2 w-64"
          placeholder="Enter Tracking Number"
          value={trackingNumber}
          onChange={(e) => setTrackingNumber(e.target.value)}
        />

        <button
          onClick={handleTrack}
          className="bg-blue-900 text-white px-6 py-2 rounded"
        >
          Track
        </button>
      </div>

      {result && (
        <div className="max-w-md mx-auto text-left border p-6 rounded">
          <p><b>Status:</b> {result.status}</p>
          <p><b>From:</b> {result.origin}</p>
          <p><b>To:</b> {result.destination}</p>
          <p><b>Current:</b> {result.currentLocation}</p>

          {/* TIMELINE */}
          <TrackingTimeline history={result.history} />
        </div>
      )}
    </section>
  );
}

export default Tracking;