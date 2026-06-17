function ShipmentHistory({ history = [] }) {

const sortedHistory = [...history].sort(
(a, b) =>
new Date(b.timestamp) -
new Date(a.timestamp)
);

if (sortedHistory.length === 0) {
return ( <div className="bg-gray-50 rounded-xl p-10 text-center text-gray-500">
No shipment history available. </div>
);
}

return ( <div className="space-y-0">

  {sortedHistory.map(
    (event, index) => {

      const isLast =
        index ===
        sortedHistory.length - 1;

      return (
        <div
          key={index}
          className="flex gap-5"
        >

          {/* Timeline */}
          <div className="flex flex-col items-center">

            <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold shadow">
              ✓
            </div>

            {!isLast && (
              <div className="w-1 h-24 bg-gray-200"></div>
            )}

          </div>

          {/* Event Card */}
          <div className="flex-1 pb-8">

            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">

                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {event.status}
                  </h3>

                  <p className="text-blue-700 mt-1">
                    📍 {event.location || "Location unavailable"}
                  </p>
                </div>

                <div className="text-sm text-gray-500">
                  {event.timestamp
                    ? new Date(
                        event.timestamp
                      ).toLocaleString()
                    : "Time unavailable"}
                </div>

              </div>

            </div>

          </div>

        </div>
      );
    }
  )}

</div>

);
}

export default ShipmentHistory;