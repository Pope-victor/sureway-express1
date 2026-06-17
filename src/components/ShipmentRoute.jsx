function ShipmentRoute({
route = [],
currentLocation,
}) {
return ( <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">

  <div className="flex justify-between items-center mb-8">

    <div>
      <h2 className="text-2xl font-bold text-gray-900">
        Route Journey
      </h2>

      <p className="text-gray-500">
        Shipment movement across logistics hubs
      </p>
    </div>

    <div className="bg-blue-50 text-blue-900 px-4 py-2 rounded-lg font-semibold">
      {route.length} Stops
    </div>

  </div>

  {route.length === 0 ? (
    <div className="text-gray-500">
      No route information available.
    </div>
  ) : (

    <div className="relative">

      {route.map((stop, index) => {

        const isCurrent =
          stop === currentLocation;

        const isLast =
          index === route.length - 1;

        return (
          <div
            key={index}
            className="flex gap-5"
          >

            {/* Timeline */}
            <div className="flex flex-col items-center">

              <div
                className={`w-5 h-5 rounded-full border-4
                ${
                  isCurrent
                    ? "bg-green-500 border-green-200"
                    : "bg-blue-900 border-blue-200"
                }`}
              />

              {!isLast && (
                <div className="w-1 h-16 bg-gray-200"></div>
              )}

            </div>

            {/* Location Card */}
            <div className="flex-1 pb-8">

              <div
                className={`rounded-xl border p-5 transition
                ${
                  isCurrent
                    ? "bg-green-50 border-green-200"
                    : "bg-gray-50 border-gray-200"
                }`}
              >

                <div className="flex justify-between items-center">

                  <h3 className="font-semibold text-lg">
                    {stop}
                  </h3>

                  {isCurrent && (
                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Current Location
                    </span>
                  )}

                </div>

                <p className="text-gray-500 text-sm mt-2">
                  Logistics Hub
                </p>

              </div>

            </div>

          </div>
        );
      })}

    </div>

  )}

</div>

);
}

export default ShipmentRoute;