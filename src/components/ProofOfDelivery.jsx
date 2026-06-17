function ProofOfDelivery({
shipment,
}) {
if (
shipment.status !==
"Delivered"
) {
return null;
}

return ( <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-green-100">

  <div className="flex items-center gap-4 mb-8">

    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl">
      ✓
    </div>

    <div>
      <h2 className="text-2xl font-bold text-green-700">
        Proof of Delivery
      </h2>

      <p className="text-gray-500">
        Shipment successfully delivered
      </p>
    </div>

  </div>

  <div className="grid md:grid-cols-3 gap-6">

    <div className="bg-gray-50 rounded-xl p-5">

      <p className="text-gray-500 text-sm mb-2">
        Recipient
      </p>

      <h3 className="font-bold text-lg">
        {shipment.deliveredTo || "N/A"}
      </h3>

    </div>

    <div className="bg-gray-50 rounded-xl p-5">

      <p className="text-gray-500 text-sm mb-2">
        Delivery Date
      </p>

      <h3 className="font-bold text-lg">
        {shipment.deliveredAt
          ? new Date(
              shipment.deliveredAt
            ).toLocaleString()
          : "N/A"}
      </h3>

    </div>

    <div className="bg-gray-50 rounded-xl p-5">

      <p className="text-gray-500 text-sm mb-2">
        Status
      </p>

      <h3 className="font-bold text-green-600 text-lg">
        Delivered
      </h3>

    </div>

  </div>

  <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-5">

    <h4 className="font-semibold mb-2">
      Delivery Notes
    </h4>

    <p className="text-gray-700">
      {shipment.deliveryNotes ||
        "Shipment delivered successfully without additional notes."}
    </p>

  </div>

</div>

);
}

export default ProofOfDelivery;