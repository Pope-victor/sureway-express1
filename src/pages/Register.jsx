import { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import logo from "../assets/logo.png";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError(
        "Passwords do not match."
      );
      return;
    }

    if (password.length < 6) {
      setError(
        "Password must be at least 6 characters."
      );
      return;
    }

    try {
      setLoading(true);

      await registerUser(
  email,
  password,
  fullName
);

      setSuccess(
        "Account created successfully. Redirecting to login..."
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (

    <>

    <Helmet>
      <title>Create Account | SureWay Express</title>

      <meta
        name="description"
        content="Register for a SureWay Express account."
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
            Join thousands of customers
            shipping packages worldwide
            with real-time tracking,
            secure logistics, and
            Swiss-level reliability.
          </p>

          <div className="mt-10 space-y-3 text-blue-200">
            <p>✓ Real-Time Tracking</p>
            <p>✓ Global Coverage</p>
            <p>✓ Secure Deliveries</p>
            <p>✓ Enterprise Logistics</p>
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
            Create Account
          </h2>

          <p className="text-gray-500 mb-8">
            Register to track shipments,
            manage deliveries and receive
            real-time logistics updates.
          </p>

          {error && (
            <div className="bg-red-100 border border-red-300 text-red-700 p-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-100 border border-green-300 text-green-700 p-3 rounded-lg mb-4">
              {success}
            </div>
          )}

          <form
            onSubmit={handleRegister}
            className="space-y-5"
          >

            <div>
  <label className="block text-gray-700 mb-2 font-medium">
    Full Name
  </label>

  <input
    type="text"
    placeholder="Enter your full name"
    value={fullName}
    onChange={(e) =>
      setFullName(e.target.value)
    }
    className="w-full border border-gray-300 p-3 rounded-lg"
    required
  />
</div>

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
                  placeholder="Create password"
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

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Confirm Password
              </label>

              <div className="relative">

                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  className="absolute right-3 top-3 text-sm text-blue-900 font-medium"
                >
                  {showConfirmPassword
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
                ? "Creating Account..."
                : "Create Account"}
            </button>

          </form>

          <div className="mt-8 text-center">

            <p className="text-gray-600">
              Already have an account?
            </p>

            <Link
              to="/login"
              className="text-blue-900 font-semibold hover:underline"
            >
              Login Here
            </Link>

          </div>

        </div>

      </div>

    </div>

    </>

  );
}

export default Register;