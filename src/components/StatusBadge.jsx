function StatusBadge({ status }) {
  const styles = {
    "Shipment Created":
      "bg-gray-200 text-gray-800",

    "Picked Up":
      "bg-blue-200 text-blue-900",

    "In Transit":
      "bg-yellow-200 text-yellow-900",

    "Arrived at Hub":
      "bg-purple-200 text-purple-900",

    "Out for Delivery":
      "bg-orange-200 text-orange-900",

    Delivered:
      "bg-green-200 text-green-900",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-semibold ${
        styles[status] ||
        "bg-gray-200 text-gray-800"
      }`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;