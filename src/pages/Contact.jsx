import { useState } from "react";
import { createQuote } from "../services/quoteService";

import { Helmet } from "react-helmet-async";

<Helmet>
  <title>
    Track Shipment | SureWay Express
  </title>

  <meta
    name="description"
    content="Track your shipment in real time with SureWay Express."
  />
</Helmet>

function Contact() {
  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    shipmentType: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await createQuote({
        ...form,
        status: "Pending",
        createdAt: new Date(),
      });

      setSuccess(true);

      setForm({
        name: "",
        email: "",
        company: "",
        phone: "",
        shipmentType: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to submit request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Request a Shipping Quote
          </h1>

          <p className="text-blue-100 text-lg">
            Get a tailored logistics solution
            for your shipment anywhere
            in the world.
          </p>
        </div>
      </section>

      {/* Form */}
      <div className="max-w-5xl mx-auto px-6 -mt-12 pb-20">
        <div className="bg-white rounded-xl shadow-xl p-8">

          {success && (
            <div className="bg-green-100 text-green-800 p-4 rounded mb-6">
              Quote request submitted
              successfully. Our team will
              contact you shortly.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-2 gap-5"
          >
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="border p-3 rounded-lg"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="border p-3 rounded-lg"
              required
            />

            <input
              name="company"
              placeholder="Company Name"
              value={form.company}
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />

            <select
              name="shipmentType"
              value={form.shipmentType}
              onChange={handleChange}
              className="border p-3 rounded-lg md:col-span-2"
              required
            >
              <option value="">
                Select Shipment Type
              </option>

              <option>
                Express Delivery
              </option>

              <option>
                International Freight
              </option>

              <option>
                Medical Logistics
              </option>

              <option>
                Warehousing
              </option>

              <option>
                Corporate Logistics
              </option>
            </select>

            <textarea
              name="message"
              placeholder="Tell us about your shipment..."
              value={form.message}
              onChange={handleChange}
              rows="6"
              className="border p-3 rounded-lg md:col-span-2"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-900 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold md:col-span-2"
            >
              {loading
                ? "Submitting..."
                : "Request Quote"}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default Contact;