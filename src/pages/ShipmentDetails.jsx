import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
trackShipment,
listenToShipment,
} from "../services/shipmentService";

import logo from "../assets/logo.png";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import TrackingTimeline from "../components/TrackingTimeline";
import ShipmentHistory from "../components/ShipmentHistory";
import ShipmentRoute from "../components/ShipmentRoute";
import ShipmentDocuments from "../components/ShipmentDocuments";
import ProofOfDelivery from "../components/ProofOfDelivery";
import ShipmentMap from "../components/ShipmentMap";

function ShipmentDetails() {
const { trackingNumber } = useParams();

const [shipment, setShipment] =
useState(null);

const [loading, setLoading] =
useState(true);

useEffect(() => {
let unsubscribe;

const loadShipment = async () => {
  try {
    const result =
      await trackShipment(
        trackingNumber
      );

    if (result.length > 0) {
      setShipment(result[0]);

      unsubscribe =
        listenToShipment(
          trackingNumber,
          setShipment
        );
    }

    setLoading(false);
  } catch (error) {
    console.error(error);
    setLoading(false);
  }
};

loadShipment();

return () => {
  if (unsubscribe)
    unsubscribe();
};

}, [trackingNumber]);

if (loading) {
return ( <div className="min-h-screen flex items-center justify-center"> <h2 className="text-xl font-semibold">
Loading shipment... </h2> </div>
);
}

if (!shipment) {
return ( <div className="min-h-screen flex items-center justify-center"> <h2 className="text-xl font-semibold">
Shipment not found. </h2> </div>
);
}

return (
<> <Navbar />

  <div className="bg-gray-50 min-h-screen">

    {/* Hero Banner */}
    <section className="bg-gradient-to-r from-blue-950 to-blue-800 text-white py-16">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col lg:flex-row justify-between gap-8">

          <img
  src={logo}
  alt="SureWay Express"
  className="h-24 mb-4"
/>

          <div>

            <p className="uppercase tracking-widest text-blue-200 mb-3">
              Shipment Tracking
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {shipment.trackingNumber}
            </h1>

            <p className="text-xl text-blue-100">
              {shipment.status}
            </p>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl">
              <p className="text-blue-200 text-sm">
                Current Location
              </p>

              <h3 className="font-bold text-lg mt-1">
                {shipment.currentLocation ||
                  "N/A"}
              </h3>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl">
              <p className="text-blue-200 text-sm">
                Estimated Delivery
              </p>

              <h3 className="font-bold text-lg mt-1">
                {shipment.estimatedDelivery ||
                  "Pending"}
              </h3>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl">
              <p className="text-blue-200 text-sm">
                Service Type
              </p>

              <h3 className="font-bold text-lg mt-1">
                {shipment.serviceType ||
                  "Standard"}
              </h3>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl">
              <p className="text-blue-200 text-sm">
                Region
              </p>

              <h3 className="font-bold text-lg mt-1">
                {shipment.region ||
                  "International"}
              </h3>
            </div>

            <div>
  <p className="text-gray-500">
    Assigned Driver
  </p>

  <p className="font-semibold">
    {shipment.driverName ||
      "Not Assigned"}
  </p>
</div>

          </div>

        </div>

      </div>

    </section>

    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Tracking Progress */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">

        <h2 className="text-2xl font-bold mb-6">
          Shipment Progress
        </h2>

        <TrackingTimeline
          status={shipment.status}
        />

      </div>

      {/* Sender + Receiver */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h2 className="text-xl font-bold mb-6">
            Sender Information
          </h2>

          <div className="space-y-3">

            <p>
              <strong>Name:</strong>{" "}
              {shipment.senderName}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {shipment.senderPhone ||
                "N/A"}
            </p>

            <p>
              <strong>Origin:</strong>{" "}
              {shipment.origin}
            </p>

          </div>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h2 className="text-xl font-bold mb-6">
            Receiver Information
          </h2>

          <div className="space-y-3">

            <p>
              <strong>Name:</strong>{" "}
              {shipment.receiverName}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {shipment.receiverPhone ||
                "N/A"}
            </p>

            <p>
              <strong>Destination:</strong>{" "}
              {shipment.destination}
            </p>

          </div>

        </div>

      </div>

      {/* Route */}
      <ShipmentRoute
        route={
          shipment.route || []
        }
        currentLocation={
          shipment.currentLocation
        }
      />

      <ShipmentMap
  currentLocation={
    shipment.currentLocation
  }
/>

      {/* Documents */}
      <ShipmentDocuments
        documents={
          shipment.documents || []
        }
      />

      {/* POD */}
      <ProofOfDelivery
        shipment={shipment}
      />

      {/* History */}
      <div className="bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-2xl font-bold mb-8">
          Shipment Activity
        </h2>

        <ShipmentHistory
          history={
            shipment.history || []
          }
        />

      </div>

      {shipment.qrCode && (
  <div className="bg-white rounded-lg shadow p-6 mb-6">

    <h2 className="text-xl font-bold mb-4">
      Shipment QR Code
    </h2>

    <img
      src={shipment.qrCode}
      alt="Tracking QR Code"
      className="w-52"
    />

  </div>
)}

    </div>

  </div>

  <Footer />
</>

);
}

export default ShipmentDetails;