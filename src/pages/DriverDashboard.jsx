import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { getShipments } from "../services/shipmentService";

function DriverDashboard() {
  const [shipments, setShipments] = useState([]);

  useEffect(() => {
    const loadShipments = async () => {
      const allShipments =
        await getShipments();

      const assigned =
        allShipments.filter(
          (shipment) =>
            shipment.driverId ===
            auth.currentUser.uid
        );

      setShipments(assigned);
    };

    loadShipments();
  }, []);

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Driver Dashboard
      </h1>

      {shipments.length === 0 ? (
        <p>No assigned shipments.</p>
      ) : (
        shipments.map((shipment) => (
          <div
            key={shipment.id}
            className="bg-white p-4 rounded shadow mb-4"
          >
            <h3 className="font-bold">
              {shipment.trackingNumber}
            </h3>

            <p>
              Origin: {shipment.origin}
            </p>

            <p>
              Destination:
              {" "}
              {shipment.destination}
            </p>

            <p>
              Status:
              {" "}
              {shipment.status}
            </p>

            <p>
              Current Location:
              {" "}
              {shipment.currentLocation}
            </p>
          </div>
        ))
      )}

    </div>
  );
}

export default DriverDashboard;