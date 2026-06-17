const steps = [
"Shipment Created",
"Picked Up",
"In Transit",
"Arrived at Hub",
"Out for Delivery",
"Delivered",
];

function TrackingTimeline({ status }) {
const currentStep =
steps.indexOf(status);

return ( <div>

  {/* Desktop Progress */}
  <div className="hidden md:flex justify-between items-center relative mb-12">

    <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200"></div>

    <div
      className="absolute top-5 left-0 h-1 bg-green-600 transition-all"
      style={{
        width:
          currentStep <= 0
            ? "0%"
            : `${(currentStep /
                (steps.length - 1)) *
              100}%`,
      }}
    ></div>

    {steps.map((step, index) => {
      const completed =
        index <= currentStep;

      return (
        <div
          key={step}
          className="relative z-10 flex flex-col items-center text-center w-full"
        >

          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-md
            ${
              completed
                ? "bg-green-600 text-white"
                : "bg-white border-2 border-gray-300 text-gray-500"
            }`}
          >
            {completed ? "✓" : index + 1}
          </div>

          <p
            className={`mt-4 text-sm font-medium max-w-[120px]
            ${
              completed
                ? "text-green-700"
                : "text-gray-500"
            }`}
          >
            {step}
          </p>

        </div>
      );
    })}
  </div>

  {/* Mobile Timeline */}
  <div className="md:hidden space-y-6">

    {steps.map((step, index) => {
      const completed =
        index <= currentStep;

      const isLast =
        index ===
        steps.length - 1;

      return (
        <div
          key={step}
          className="flex"
        >

          <div className="flex flex-col items-center mr-4">

            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold
              ${
                completed
                  ? "bg-green-600 text-white"
                  : "bg-gray-300 text-gray-600"
              }`}
            >
              {completed
                ? "✓"
                : index + 1}
            </div>

            {!isLast && (
              <div
                className={`w-1 flex-1 min-h-[50px]
                ${
                  index <
                  currentStep
                    ? "bg-green-600"
                    : "bg-gray-300"
                }`}
              />
            )}

          </div>

          <div>
            <h4
              className={`font-semibold
              ${
                completed
                  ? "text-green-700"
                  : "text-gray-500"
              }`}
            >
              {step}
            </h4>

            <p className="text-sm text-gray-500">
              {completed
                ? "Completed"
                : "Pending"}
            </p>
          </div>

        </div>
      );
    })}

  </div>

</div>

);
}

export default TrackingTimeline;