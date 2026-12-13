
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

// Temporary page component
// These pages will be replaced with the actual member pages later.
function ComingSoon({ title }) {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px",
        textAlign: "center",
      }}
    >
      <h1 style={{ marginBottom: "15px" }}>{title}</h1>

      <p>
        This page is currently under development.
        Please check back soon.
      </p>
    </div>
  );
}

// Page not found
function NotFound() {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "30px",
      }}
    >
      <h1>404 - Page Not Found</h1>

      <p style={{ marginTop: "10px" }}>
        Sorry, the page you are looking for does not exist.
      </p>

      <a
        href="/"
        style={{
          marginTop: "20px",
          padding: "12px 24px",
          backgroundColor: "#24466f",
          color: "#ffffff",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "600",
        }}
      >
        Back to Home
      </a>
    </div>
  );
}

// Main application
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Customer Home Page */}
        <Route path="/" element={<Home />} />

        {/* Customer Pages */}
        <Route
          path="/vehicles"
          element={<ComingSoon title="Browse Vehicles" />}
        />

        <Route
          path="/categories"
          element={<ComingSoon title="Vehicle Categories" />}
        />

        <Route
          path="/bookings"
          element={<ComingSoon title="My Bookings" />}
        />

        <Route
          path="/payments"
          element={<ComingSoon title="Payment History" />}
        />

        <Route
          path="/login"
          element={<ComingSoon title="Customer Login" />}
        />

        <Route
          path="/register"
          element={<ComingSoon title="Customer Registration" />}
        />

        <Route
          path="/about"
          element={<ComingSoon title="About VehicleRent" />}
        />

        {/* Admin Pages */}
        <Route
          path="/admin"
          element={<ComingSoon title="Admin Dashboard" />}
        />

        <Route
          path="/admin/login"
          element={<ComingSoon title="Admin Login" />}
        />

        <Route
          path="/admin/customers"
          element={<ComingSoon title="Manage Customers" />}
        />

        <Route
          path="/admin/vehicles"
          element={<ComingSoon title="Manage Vehicles" />}
        />

        <Route
          path="/admin/categories"
          element={<ComingSoon title="Manage Categories" />}
        />

        <Route
          path="/admin/bookings"
          element={<ComingSoon title="Manage Bookings" />}
        />

        <Route
          path="/admin/payments"
          element={<ComingSoon title="Manage Payments" />}
        />

        <Route
          path="/admin/rentals"
          element={<ComingSoon title="Manage Rentals" />}
        />

        {/* Unknown URLs */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
