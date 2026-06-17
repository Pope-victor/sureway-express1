import {
  useEffect,
  useState,
} from "react";

import {
  getQuotes,
  updateQuoteStatus,
} from "../services/quoteService";

function QuotesManager() {
  const [quotes, setQuotes] =
    useState([]);

  const loadQuotes =
    async () => {
      const data =
        await getQuotes();

      setQuotes(data);
    };

  useEffect(() => {
    loadQuotes();
  }, []);

  const updateStatus =
    async (
      id,
      status
    ) => {
      await updateQuoteStatus(
        id,
        status
      );

      loadQuotes();
    };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-6">
        Quote Requests
      </h2>

      {quotes.length === 0 ? (
        <p>
          No quote requests.
        </p>
      ) : (
        <div className="space-y-4">

          {quotes.map(
            (quote) => (
              <div
                key={quote.id}
                className="border rounded p-4"
              >
                <h3 className="font-bold">
                  {quote.name}
                </h3>

                <p>
                  {quote.email}
                </p>

                <p>
                  {
                    quote.shipmentType
                  }
                </p>

                <p>
                  {quote.message}
                </p>

                <p className="mt-2">
                  Status:
                  <span className="font-semibold ml-2">
                    {
                      quote.status
                    }
                  </span>
                </p>

                <div className="flex gap-2 mt-3">

                  <button
                    onClick={() =>
                      updateStatus(
                        quote.id,
                        "Approved"
                      )
                    }
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(
                        quote.id,
                        "Rejected"
                      )
                    }
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Reject
                  </button>

                </div>
              </div>
            )
          )}

        </div>
      )}
    </div>
  );
}

export default QuotesManager;