import { useState, useEffect } from "react";
import {
  Link,
  NavLink,
} from "react-router-dom";
import logo from "../assets/logo.png";

import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/authService";
import { getUserRole } from "../services/userService";

function Navbar() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const { user } = useAuth();

  const [role, setRole] =
    useState(null);

  useEffect(() => {
    const loadRole = async () => {
      if (!user) {
        setRole(null);
        return;
      }

      try {
        const userRole =
          await getUserRole(
            user.uid
          );

        setRole(userRole);
      } catch (error) {
        console.error(error);
      }
    };

    loadRole();
  }, [user]);

  const handleLogout = async () => {
    try {
      await logoutUser();
      setMenuOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  const closeMenu = () =>
    setMenuOpen(false);

  const navClass = ({ isActive }) =>
    isActive
      ? "text-yellow-400 font-semibold"
      : "hover:text-blue-200 transition";

  return (
    <header className="sticky top-0 z-50 bg-blue-950 text-white shadow-lg border-b border-blue-800">

      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link
          to="/"
          className="flex flex-col"
        >
          <div className="flex items-center gap-3">
      <img
          src={logo}
          alt="SureWay Express"
          className="h-12"
       />

           <span className="font-bold text-xl">
            SureWay Express
           </span>
       </div>

          <span className="text-xs text-blue-200">
            Delivering Confidence Worldwide
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6">

          <NavLink
            to="/"
            className={navClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/contact"
            className={navClass}
          >
            Get Quote
          </NavLink>

          <NavLink
            to="/tracking"
            className={navClass}
          >
            Tracking
          </NavLink>

          {user && (
            <NavLink
              to="/dashboard"
              className={navClass}
            >
              Dashboard
            </NavLink>
          )}

          {user && (
            <NavLink
              to="/notifications"
              className={navClass}
            >
              Notifications
            </NavLink>
          )}

          {role === "admin" && (
            <NavLink
              to="/admin"
              className="bg-yellow-500 text-black px-3 py-2 rounded-lg font-semibold hover:bg-yellow-400"
            >
              Admin Panel
            </NavLink>
          )}

          {!user ? (
            <>
              <NavLink
                to="/login"
                className={navClass}
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="bg-white text-blue-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100"
              >
                Register
              </NavLink>
            </>
          ) : (
            <>
              <div className="text-sm text-blue-200">
                {user.email}
              </div>

              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )}

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          className="md:hidden text-3xl"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-blue-900 border-t border-blue-800">

          <div className="flex flex-col p-5 gap-4">

            <Link
              to="/"
              onClick={closeMenu}
            >
              Home
            </Link>

            <Link
              to="/contact"
              onClick={closeMenu}
            >
              Get Quote
            </Link>

            <Link
              to="/tracking"
              onClick={closeMenu}
            >
              Tracking
            </Link>

            {user && (
              <Link
                to="/dashboard"
                onClick={closeMenu}
              >
                Dashboard
              </Link>
            )}

            {user && (
              <Link
                to="/notifications"
                onClick={closeMenu}
              >
                Notifications
              </Link>
            )}

            {role === "admin" && (
              <Link
                to="/admin"
                onClick={closeMenu}
                className="text-yellow-300 font-semibold"
              >
                Admin Panel
              </Link>
            )}

            {!user ? (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <div className="text-sm text-blue-200 border-t border-blue-800 pt-3">
                  {user.email}
                </div>

                <button
                  onClick={handleLogout}
                  className="text-left text-red-300"
                >
                  Logout
                </button>
              </>
            )}

          </div>

        </div>
      )}
    </header>
  );
}

export default Navbar;