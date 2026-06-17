import {
  useEffect,
  useState,
} from "react";

import {
  getTickets,
  updateTicket,
} from "../services/ticketService";

function TicketManager() {
  const [tickets, setTickets] =
    useState([]);

  const loadTickets =
    async () => {
      const data =
        await getTickets();

      setTickets(data);
    };

  useEffect(() => {
    const init = async () => {
      await loadTickets();
    };

    init();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow p-6 mt-10">

      <h2 className="text-2xl font-bold mb-6">
        Support Tickets
      </h2>

      {tickets.map((ticket) => (
        <div
          key={ticket.id}
          className="border-b py-4"
        >
          <h3 className="font-bold">
            {ticket.subject}
          </h3>

          <p>
            Tracking:
            {
              ticket.trackingNumber
            }
          </p>

          <p>{ticket.message}</p>

          <select
            value={ticket.status}
            onChange={async (e) => {
              await updateTicket(
                ticket.id,
                e.target.value
              );

              loadTickets();
            }}
            className="border p-2 mt-2"
          >
            <option>
              Open
            </option>

            <option>
              In Progress
            </option>

            <option>
              Resolved
            </option>

            <option>
              Closed
            </option>
          </select>
        </div>
      ))}
    </div>
  );
}

export default TicketManager;