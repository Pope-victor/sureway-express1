import { useState } from "react";
import { createQuote } from "../services/quoteService";

function QuoteRequest() {
  const [form, setForm] =
    useState({
      name: "",
      email: "",
      phone: "",
      origin: "",
      destination: "",
      weight: "",
      packageType: "",
      message: "",
    });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      await createQuote({
        ...form,
        status: "Pending",
        createdAt:
          new Date(),
      });

      alert(
        "Quote request submitted."
      );

      setForm({
        name: "",
        email: "",
        phone: "",
        origin: "",
        destination: "",
        weight: "",
        packageType: "",
        message: "",
      });
    };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Request Shipping Quote
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow"
      >
        <div className="grid md:grid-cols-2 gap-4">

          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            name="weight"
            placeholder="Weight (kg)"
            value={form.weight}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            name="origin"
            placeholder="Origin"
            value={form.origin}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            name="destination"
            placeholder="Destination"
            value={form.destination}
            onChange={handleChange}
            className="border p-3 rounded"
          />

        </div>

        <textarea
          name="message"
          placeholder="Package Details"
          value={form.message}
          onChange={handleChange}
          className="border p-3 rounded w-full mt-4"
          rows="5"
        />

        <button
          type="submit"
          className="mt-4 bg-blue-900 text-white px-6 py-3 rounded"
        >
          Request Quote
        </button>
      </form>
    </div>
  );
}

export default QuoteRequest;