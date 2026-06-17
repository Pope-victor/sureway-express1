import { useState } from "react";
import { createShipment } from "../services/shipmentService";
import { createLog,} from "../services/activityLogService";
import {
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import QRCode from "qrcode";

import { db } from "../firebase";

function CreateShipmentForm({ onCreated }) {
  const [form, setForm] = useState({
    customerEmail: "",

    senderName: "",
    senderPhone: "",
    receiverName: "",
    receiverPhone: "",
    origin: "",
    destination: "",
    serviceType: "Express Delivery",
    weight: "",
    estimatedDelivery: "",
  });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const generateTrackingNumber = () => {
    return (
      "SWX" +
      Math.floor(
        100000000 +
          Math.random() *
            900000000
      )
    );
  };

  const sendShipmentEmail = async () => {
    // Placeholder email sending logic.
    return Promise.resolve();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const userQuery = query(
  collection(db, "users"),
  where(
    "email",
    "==",
    form.customerEmail
  )
);

const userSnapshot =
  await getDocs(userQuery);

if (userSnapshot.empty) {
  alert(
    "Customer account not found."
  );

  setLoading(false);
  return;
}

const customer =
  userSnapshot.docs[0].data();

        const trackingNumber =
      generateTrackingNumber();

const trackingUrl =
  `${window.location.origin}/tracking/${trackingNumber}`;

const qrCode = await QRCode.toDataURL(trackingUrl);

      await createShipment({
        ...form,

        

        route: [
  form.origin,
  "Regional Hub",
  "International Hub",
  form.destination,
],

        trackingNumber,
        qrCode,

userId:
  customer.uid,

customerEmail:
  customer.email,

customerName:
  customer.fullName,

        status:
          "Shipment Created",

        currentLocation:
          form.origin,

        history: [
          {
            status:
              "Shipment Created",

            location:
              form.origin,

            timestamp:
              new Date().toISOString(),
          },
        ],

        createdAt: new Date(),
      });

      await sendShipmentEmail({
  customerEmail:
    customer.email,

  customerName:
    customer.fullName,

  trackingNumber,

  status:
    "Shipment Created",
});

      await createLog("Shipment Created", {
        trackingNumber,
        senderName: form.senderName,
        receiverName: form.receiverName,
      });

      alert(
        "Shipment Created Successfully"
      );

      setForm({
        senderName: "",
        senderPhone: "",
        receiverName: "",
        receiverPhone: "",
        origin: "",
        destination: "",
        customerEmail: "",
        serviceType:
          "Express Delivery",
        weight: "",
        estimatedDelivery: "",
      });

      onCreated();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-8">
      <h2 className="text-2xl font-bold mb-6">
        Create Shipment
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-4"
      >

        <input
  name="customerEmail"
  placeholder="Customer Email"
  value={form.customerEmail}
  onChange={handleChange}
  className="border p-3 rounded"
  required
/>

        <input
          name="senderName"
          placeholder="Sender Name"
          value={form.senderName}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          name="senderPhone"
          placeholder="Sender Phone"
          value={form.senderPhone}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          name="receiverName"
          placeholder="Receiver Name"
          value={form.receiverName}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          name="receiverPhone"
          placeholder="Receiver Phone"
          value={form.receiverPhone}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          name="origin"
          placeholder="Origin"
          value={form.origin}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          name="destination"
          placeholder="Destination"
          value={form.destination}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <select
          name="serviceType"
          value={form.serviceType}
          onChange={handleChange}
          className="border p-3 rounded"
        >
          <option>
            Express Delivery
          </option>

          <option>
            International Freight
          </option>

          <option>
            Medical Logistics
          </option>

          <option>
            Warehousing
          </option>
        </select>

        <input
          name="weight"
          placeholder="Weight (kg)"
          value={form.weight}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
  type="number"
  placeholder="Shipping Cost"
  value={form.shippingCost}
  onChange={(e) =>
    setForm({
      ...form,
      shippingCost: Number(e.target.value),
    })
  }
/>

<input
  type="number"
  placeholder="Insurance Cost"
  value={form.insuranceCost}
  onChange={(e) =>
    setForm({
      ...form,
      insuranceCost: Number(e.target.value),
    })
  }
/>

        <input
          type="date"
          name="estimatedDelivery"
          value={
            form.estimatedDelivery
          }
          onChange={handleChange}
          className="border p-3 rounded md:col-span-2"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-900 text-white py-3 rounded md:col-span-2"
        >
          {loading
            ? "Creating..."
            : "Create Shipment"}
        </button>
      </form>
    </div>
  );
}

export default CreateShipmentForm;