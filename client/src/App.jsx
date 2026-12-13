
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Customer pages
import Home from "./pages/Home";
import CustomerDashboard from "./pages/dashboard/CustomerDash";

// Admin pages
import AdminDash from "./pages/dashboard/AdminDash";


// Temporary placeholder for pages not developed yet
function ComingSoon({ title }) {
  return (
    <div className="coming-soon-page">
      <div className="coming-soon-content">
        <h1>{title}</h1>

        <p>
          This page is currently under development.
          Please check back soon.
        </p>

        <a href="/">Back to Home</a>
      </div>
    </div>
  );
}


// 404 Page
function NotFound() {
  return (
    <div className="not-found-page">
      <div>
        <h1>404</h1>
        <h2>Page Not Found</h2>

        <p>
          Sorry, the page you are looking for does not exist.
        </p>

        <a href="/">Back to Home</a>
      </div>
    </div>
  );
}


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =================================
            CUSTOMER HOME
        ================================= */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* =================================
            CUSTOMER DASHBOARD
        ================================= */}

        <Route
          path="/dashboard"
          element={<CustomerDashboard />}
        />


        {/* =================================
            CUSTOMER AUTHENTICATION
        ================================= */}

        <Route
          path="/login"
          element={<ComingSoon title="Customer Login" />}
        />

        <Route
          path="/register"
          element={<ComingSoon title="Customer Registration" />}
        />


        {/* =================================
            MEMBER 2 - VEHICLES
        ================================= */}

        <Route
          path="/vehicles"
          element={<ComingSoon title="Browse Vehicles" />}
        />

        <Route
          path="/vehicles/:id"
          element={<ComingSoon title="Vehicle Details" />}
        />


        {/* =================================
            MEMBER 3 - CATEGORIES
        ================================= */}

        <Route
          path="/categories"
          element={<ComingSoon title="Vehicle Categories" />}
        />


        {/* =================================
            MEMBER 4 - BOOKINGS
        ================================= */}

        <Route
          path="/bookings"
          element={<ComingSoon title="My Bookings" />}
        />


        {/* =================================
            MEMBER 5 - PAYMENTS
        ================================= */}

        <Route
          path="/payments"
          element={<ComingSoon title="Payment History" />}
        />


        {/* =================================
            MEMBER 6 - RENTALS
        ================================= */}

        <Route
          path="/rentals"
          element={<ComingSoon title="My Rentals" />}
        />


        {/* =================================
            CUSTOMER PROFILE
        ================================= */}

        <Route
          path="/profile"
          element={<ComingSoon title="My Profile" />}
        />


        {/* =================================
            INFORMATION PAGES
        ================================= */}

        <Route
          path="/about"
          element={<ComingSoon title="About VehicleRent" />}
        />

        <Route
          path="/contact"
          element={<ComingSoon title="Contact Us" />}
        />

        <Route
          path="/help"
          element={<ComingSoon title="Help Centre" />}
        />

        <Route
          path="/faq"
          element={<ComingSoon title="Frequently Asked Questions" />}
        />

        <Route
          path="/privacy"
          element={<ComingSoon title="Privacy Policy" />}
        />

        <Route
          path="/terms"
          element={<ComingSoon title="Terms and Conditions" />}
        />


        {/* =================================
            ADMIN LOGIN
        ================================= */}

        <Route
          path="/admin/login"
          element={<ComingSoon title="Admin Login" />}
        />


        {/* =================================
            ADMIN DASHBOARD
        ================================= */}

        <Route
          path="/admin"
          element={<AdminDash />}
        />


        {/* =================================
            MEMBER 1 - USER MANAGEMENT
        ================================= */}

        <Route
          path="/admin/customers"
          element={<ComingSoon title="Manage Customers" />}
        />


        {/* =================================
            MEMBER 2 - VEHICLE MANAGEMENT
        ================================= */}

        <Route
          path="/admin/vehicles"
          element={<ComingSoon title="Manage Vehicles" />}
        />


        {/* =================================
            MEMBER 3 - CATEGORY MANAGEMENT
        ================================= */}

        <Route
          path="/admin/categories"
          element={<ComingSoon title="Manage Categories" />}
        />


        {/* =================================
            MEMBER 4 - BOOKING MANAGEMENT
        ================================= */}

        <Route
          path="/admin/bookings"
          element={<ComingSoon title="Manage Bookings" />}
        />


        {/* =================================
            MEMBER 5 - PAYMENT MANAGEMENT
        ================================= */}

        <Route
          path="/admin/payments"
          element={<ComingSoon title="Manage Payments" />}
        />


        {/* =================================
            MEMBER 6 - RENTAL MANAGEMENT
        ================================= */}

        <Route
          path="/admin/rentals"
          element={<ComingSoon title="Manage Rentals" />}
        />


        {/* =================================
            PAGE NOT FOUND
        ================================= */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
