import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

import {
  listenToNotifications,
  markAsRead,
} from "../services/notificationService";

function Notifications() {
  const { user } = useAuth();

  const [notifications, setNotifications] =
    useState([]);

  useEffect(() => {
    if (!user) return;

    const unsubscribe =
      listenToNotifications(
        user.uid,
        setNotifications
      );

    return () => unsubscribe();
  }, [user]);

  const handleRead = async (id) => {
    try {
      await markAsRead(id);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Notifications
        </h1>

        {notifications.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center shadow">
            No notifications available.
          </div>
        ) : (
          <div className="space-y-4">

            {notifications.map(
              (notification) => (
                <div
                  key={notification.id}
                  className={`p-5 rounded-lg shadow ${
                    notification.read
                      ? "bg-white"
                      : "bg-blue-50 border-l-4 border-blue-900"
                  }`}
                >
                  <h3 className="font-semibold">
                    {
                      notification.trackingNumber
                    }
                  </h3>

                  <p className="mt-2">
                    {notification.message}
                  </p>

                  <div className="flex justify-between items-center mt-4">

                    <small className="text-gray-500">
                      {notification.createdAt?.seconds
                        ? new Date(
                            notification.createdAt.seconds *
                              1000
                          ).toLocaleString()
                        : ""}
                    </small>

                    {!notification.read && (
                      <button
                        onClick={() =>
                          handleRead(
                            notification.id
                          )
                        }
                        className="bg-blue-900 text-white px-4 py-2 rounded"
                      >
                        Mark Read
                      </button>
                    )}

                  </div>
                </div>
              )
            )}

          </div>
        )}

      </div>
    </div>
  );
}

export default Notifications;