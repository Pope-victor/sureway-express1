function ShipmentStatusBanner({
  trackingNumber,
  status,
  location,
  deliveryDate
}) {
  return (
    <div className="bg-blue-900 text-white rounded-2xl p-8 shadow-lg">

      <div className="flex flex-col md:flex-row md:justify-between gap-6">

        <div>
          <p className="text-blue-200 text-sm">
            Tracking Number
          </p>

          <h2 className="text-3xl font-bold">
            {trackingNumber}
          </h2>
        </div>

        <div>
          <p className="text-blue-200 text-sm">
            Status
          </p>

          <h3 className="text-2xl font-bold">
            {status}
          </h3>
        </div>

        <div>
          <p className="text-blue-200 text-sm">
            Current Location
          </p>

          <h3 className="text-xl font-semibold">
            {location}
          </h3>
        </div>

        <div>
          <p className="text-blue-200 text-sm">
            Estimated Delivery
          </p>

          <h3 className="text-xl font-semibold">
            {deliveryDate}
          </h3>
        </div>

      </div>

    </div>
  );
}

export default ShipmentStatusBanner;