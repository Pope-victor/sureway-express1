import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public Pages
import CourierWebsite from "./pages/CourierWebsite";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import Tracking from "./pages/Tracking";
import ShipmentDetails from "./pages/ShipmentDetails";
import QuoteRequest from "./pages/QuoteRequest";
import Notifications from "./pages/Notifications";
import Support from "./pages/Support";
import ForgotPassword from "./pages/ForgotPassword";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import DriverDashboard from "./pages/DriverDashboard";

// Protected Pages
import CustomerDashboard from "./pages/CustomerDashboard";
import Admin from "./pages/Admin";

// Route Guards
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import CustomerRoute from "./routes/CustomerRoute";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-blue-900">
          404
        </h1>

        <p className="text-gray-600 mt-4">
          Page not found.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route
          path="/"
          element={<CourierWebsite />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/tracking"
          element={<Tracking />}
        />

        <Route
          path="/tracking/:trackingNumber"
          element={<ShipmentDetails />}
        />

        <Route
          path="/quote"
          element={<QuoteRequest />}
        />

        <Route
  path="/support"
  element={<Support />}
/>

        <Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

        <Route
  path="/privacy-policy"
  element={<PrivacyPolicy />}
/>

        <Route
  path="/terms"
  element={<Terms />}
/>

        <Route
  path="/notifications"
  element={
    <ProtectedRoute>
      <Notifications />
    </ProtectedRoute>
  }
/>

        {/* CUSTOMER */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />

        <Route
  path="/driver"
  element={
    <ProtectedRoute>
      <DriverDashboard />
    </ProtectedRoute>
  }
/>

        <Route
  path="/dashboard"
  element={
    <CustomerRoute>
      <CustomerDashboard />
    </CustomerRoute>
  }
/>

        {/* 404 */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  );
}