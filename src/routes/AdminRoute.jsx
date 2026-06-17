import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { getUserRole } from "../services/userService";

function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  const [role, setRole] =
    useState(null);

  const [checking, setChecking] =
    useState(true);

  useEffect(() => {
    const checkRole = async () => {
      if (!user) {
        setChecking(false);
        return;
      }

      const userRole =
        await getUserRole(user.uid);

      setRole(userRole);
      setChecking(false);
    };

    checkRole();
  }, [user]);

  if (loading || checking) {
    return (
      <div className="p-10 text-center">
        Loading...
      </div>
    );
  }

  if (!user || role !== "admin") {
    return (
      <Navigate to="/login" />
    );
  }

  return children;
}

export default AdminRoute;