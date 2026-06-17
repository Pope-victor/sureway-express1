import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function AnalyticsChart({ shipments }) {
  const statusCounts = {
    "Shipment Created": 0,
    "Picked Up": 0,
    "In Transit": 0,
    "Arrived at Hub": 0,
    "Out for Delivery": 0,
    "Delivered": 0,
  };

  shipments.forEach((shipment) => {
    if (statusCounts[shipment.status] !== undefined) {
      statusCounts[shipment.status]++;
    }
  });

  const data = {
    labels: Object.keys(statusCounts),

    datasets: [
      {
        label: "Shipments",
        data: Object.values(statusCounts),
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">
        Shipment Status Analytics
      </h2>

      <Bar data={data} options={options} />
    </div>
  );
}

export default AnalyticsChart;