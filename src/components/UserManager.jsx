import { useEffect, useState } from "react";

import { getAllUsers } from "../services/userService";
import { getShipments } from "../services/shipmentService";

function UserManager() {
  const [users, setUsers] = useState([]);
  const [shipments, setShipments] =
    useState([]);

  useEffect(() => {
    const loadData = async () => {
      const usersData =
        await getAllUsers();

      const shipmentsData =
        await getShipments();

      setUsers(usersData);
      setShipments(shipmentsData);
    };

    loadData();
  }, []);

  const getShipmentCount = (
    userId
  ) => {
    return shipments.filter(
      (s) => s.userId === userId
    ).length;
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mt-10">

      <h2 className="text-2xl font-bold mb-6">
        Registered Users
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">
                Email
              </th>

              <th className="p-3 text-left">
                Role
              </th>

              <th className="p-3 text-left">
                Shipments
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-t"
              >
                <td className="p-3">
                  {user.email}
                </td>

                <td className="p-3">
                  {user.role}
                </td>

                <td className="p-3">
                  {getShipmentCount(
                    user.uid
                  )}
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default UserManager;