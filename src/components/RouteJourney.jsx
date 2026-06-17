function RouteJourney({ route }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-8">

      <h2 className="text-2xl font-bold mb-8">
        Route Journey
      </h2>

      <div className="space-y-4">

        {route?.map((location, index) => (
          <div
            key={index}
            className="flex items-center gap-3"
          >
            <div className="w-3 h-3 bg-blue-900 rounded-full"></div>

            <span>{location}</span>
          </div>
        ))}

      </div>

    </div>
  );
}

export default RouteJourney;