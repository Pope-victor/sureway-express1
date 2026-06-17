function ShipmentTimeline({ history }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-8">

      <h2 className="text-2xl font-bold mb-8">
        Shipment Journey
      </h2>

      <div className="space-y-6">

        {history?.map((item, index) => (
          <div
            key={index}
            className="flex gap-4"
          >

            <div className="w-4 h-4 bg-blue-900 rounded-full mt-2"></div>

            <div>
              <h4 className="font-bold">
                {item.status}
              </h4>

              <p className="text-gray-600">
                {item.location}
              </p>

              <p className="text-sm text-gray-500">
                {item.timestamp}
              </p>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ShipmentTimeline;