import { useState } from "react";
import { useNavigate } from "react-router-dom";

function TrackingSearch() {
  const [trackingNumber, setTrackingNumber] =
    useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!trackingNumber.trim()) {
      return;
    }

    navigate(
      `/tracking/${trackingNumber.trim()}`
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-3"
    >
      <input
        type="text"
        placeholder="Enter Tracking Number"
        value={trackingNumber}
        onChange={(e) =>
          setTrackingNumber(
            e.target.value
          )
        }
        className="flex-1 border p-4 rounded"
      />

      <button
        type="submit"
        className="bg-blue-900 text-white px-8 py-4 rounded hover:bg-blue-800"
      >
        Track Shipment
      </button>
    </form>
  );
}

export default TrackingSearch;