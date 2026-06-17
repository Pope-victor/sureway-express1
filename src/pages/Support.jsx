import { useState } from "react";
import {
  createTicket,
} from "../services/ticketService";
import { useAuth } from "../context/AuthContext";

function Support() {
  const { user } = useAuth();
  const [form, setForm] =
    useState({
      trackingNumber: "",
      subject: "",
      message: "",
    });

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      await createTicket({
  ...form,

  userId: user?.uid,

  customerEmail:
    user?.email,

  status: "Open",

  createdAt:
    new Date().toISOString(),
});

      alert(
        "Support ticket submitted"
      );

      setForm({
        trackingNumber: "",
        subject: "",
        message: "",
      });
    };

  return (
    <div className="max-w-3xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        Customer Support
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          placeholder="Tracking Number"
          value={
            form.trackingNumber
          }
          onChange={(e) =>
            setForm({
              ...form,
              trackingNumber:
                e.target.value,
            })
          }
          className="border p-3 rounded w-full"
        />

        <input
          placeholder="Subject"
          value={form.subject}
          onChange={(e) =>
            setForm({
              ...form,
              subject:
                e.target.value,
            })
          }
          className="border p-3 rounded w-full"
        />

        <textarea
          rows="6"
          placeholder="Describe your issue"
          value={form.message}
          onChange={(e) =>
            setForm({
              ...form,
              message:
                e.target.value,
            })
          }
          className="border p-3 rounded w-full"
        />

        <button
          className="bg-blue-900 text-white px-6 py-3 rounded"
        >
          Submit Ticket
        </button>
      </form>

    </div>
  );
}

export default Support;