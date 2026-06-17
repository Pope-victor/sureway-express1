import { useEffect, useState } from "react";

import {
  getLogs,
} from "../services/activityLogService";

function ActivityLogs() {
  const [logs, setLogs] =
    useState([]);

  useEffect(() => {
    const loadLogs =
      async () => {
        const data =
          await getLogs();

        setLogs(data);
      };

    loadLogs();
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow mt-10">

      <h2 className="text-2xl font-bold mb-6">
        Activity Logs
      </h2>

      <div className="space-y-3">

        {logs.map((log) => (
          <div
            key={log.id}
            className="border-b pb-3"
          >
            <div className="font-semibold">
              {log.action}
            </div>

            <div>
  Tracking: {log.details?.trackingNumber}
</div>

<div>
  Receiver: {log.details?.receiverName}
</div>

<div>
  Sender: {log.details?.senderName}
</div>

            <div className="text-sm text-gray-500">
              {log.createdAt?.seconds
                ? new Date(
                    log.createdAt.seconds *
                      1000
                  ).toLocaleString()
                : ""}
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default ActivityLogs;