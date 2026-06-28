import {
  useEffect,
  useState,
} from "react";

import {
  createDriver,
  getDrivers,
  deleteDriver,
} from "../services/driverService";

function DriverManager() {
  const [drivers, setDrivers] =
    useState([]);

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      phone: "",
      vehicleNumber: "",
      vehicleType: "",
    });

  const loadDrivers =
    async () => {
      const data =
        await getDrivers();

      setDrivers(data);
    };

  useEffect(() => {
    loadDrivers();
  }, []);

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      await createDriver({
        ...form,
        status: "Available",
        createdAt: new Date(),
      });

      setForm({
        name: "",
        email: "",
        phone: "",
        vehicleNumber: "",
        vehicleType: "",
      });

      loadDrivers();
    };

  return (
    <div className="bg-white p-6 rounded-lg shadow mt-10">

      <h2 className="text-2xl font-bold mb-6">
        Driver Management
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-4 mb-6"
      >

        <input
          placeholder="Driver Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
          className="border p-3 rounded"
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
          className="border p-3 rounded"
        />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) =>
            setForm({
              ...form,
              phone: e.target.value,
            })
          }
          className="border p-3 rounded"
        />

        <input
          placeholder="Vehicle Number"
          value={form.vehicleNumber}
          onChange={(e) =>
            setForm({
              ...form,
              vehicleNumber:
                e.target.value,
            })
          }
          className="border p-3 rounded"
        />

        <input
          placeholder="Vehicle Type"
          value={form.vehicleType}
          onChange={(e) =>
            setForm({
              ...form,
              vehicleType:
                e.target.value,
            })
          }
          className="border p-3 rounded"
        />

        <button className="bg-blue-900 text-white py-3 rounded">
          Add Driver
        </button>

      </form>

      {drivers.map((driver) => (
        <div
          key={driver.id}
          className="border-b py-3 flex justify-between"
        >
          <div>
            <h3 className="font-bold">
              {driver.name}
            </h3>

            <p>
              {driver.vehicleType}
            </p>

            <p>
              {driver.vehicleNumber}
            </p>
          </div>

          <button
            onClick={() =>
              deleteDriver(
                driver.id
              )
            }
            className="bg-red-600 text-white px-3 py-2 rounded"
          >
            Delete
          </button>
        </div>
      ))}

    </div>
  );
}

export default DriverManager;