import { useState } from "react";
import { loginUser } from "../services/authService";
import { getUserRole } from "../services/userService";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

import { Helmet } from "react-helmet-async";
import logo from "../assets/logo.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);

      const user =
        await loginUser(
          email,
          password
        );

      const role =
        await getUserRole(
          user.uid
        );

      if (role === "admin") {
        navigate("/admin");
      } 
      else if (role === "driver") {
      navigate("/driver"); }
      else {
        navigate("/dashboard");
      }

    } catch (error) {
      setError(error.message);
      toast.error(error.message);
      toast.success("Login successful");
    } finally {
      setLoading(false);
    }
  };

  return (
 <>
    <Helmet>
  <title>
    Track Shipment | SureWay Express
  </title>

  <meta
    name="description"
    content="Track your shipment in real time with SureWay Express."
  />
</Helmet>



    <div className="min-h-screen bg-linear-to-r from-blue-950 to-blue-700 flex items-center justify-center p-6">

      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-6xl w-full grid md:grid-cols-2">

        {/* LEFT PANEL */}
        <div className="hidden md:flex flex-col justify-center bg-blue-900 text-white p-12">

          <h1 className="text-5xl font-bold mb-4">
            SureWay Express
          </h1>

          <p className="text-blue-100 text-lg leading-relaxed">
            Delivering confidence worldwide.
            Track shipments in real time,
            manage logistics efficiently,
            and stay connected every step
            of the journey.
          </p>

          <div className="mt-10 space-y-3 text-blue-200">
            <p>
              ✓ Real-Time Tracking
            </p>

            <p>
              ✓ Global Logistics
            </p>

            <p>
              ✓ Secure Deliveries
            </p>

            <p>
              ✓ Enterprise Solutions
            </p>
          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="p-8 md:p-12">

          <img
  src={logo}
  alt="SureWay Express"
  className="h-20 mx-auto mb-6"
/>


          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome Back
          </h2>

          <p className="text-gray-500 mb-8">
            Login to access your shipment
            dashboard.
          </p>

          {error && (
            <div className="bg-red-100 border border-red-300 text-red-700 p-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Password
              </label>

              <div className="relative">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-3 top-3 text-sm text-blue-900 font-medium"
                >
                  {showPassword
                    ? "Hide"
                    : "Show"}
                </button>

              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-900 hover:bg-blue-800 text-white p-3 rounded-lg font-semibold transition"
            >
              {loading
                ? "Signing In..."
                : "Login"}
            </button>

          </form>

          <div className="text-right">
  <Link
    to="/forgot-password"
    className="text-blue-900 text-sm hover:underline"
  >
    Forgot Password?
  </Link>
</div>

          <div className="mt-8 text-center">

            <p className="text-gray-600">
              Don't have an account?
            </p>

            <Link
              to="/register"
              className="text-blue-900 font-semibold hover:underline"
            >
              Create Account
            </Link>

          </div>

        </div>

      </div>

    </div>
    </>
  );
}

export default Login;