
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  CarFront,
  CalendarDays,
  Wallet,
  Menu,
  ArrowRight
} from "lucide-react";

import AdminNavbar from "../../components/AdminNavbar";
import Footer from "../../components/Footer";
import AdminSidebar from "../../components/AdminSidebar";

import "./AdminDash.css";

// Sample dashboard information.
// Later, this information will come from the backend and MongoDB.
const adminStats = [
  {
    title: "Total Customers",
    value: "56",
    icon: Users,
    color: "blue"
  },
  {
    title: "Total Vehicles",
    value: "29",
    icon: CarFront,
    color: "green"
  },
  {
    title: "Total Bookings",
    value: "18",
    icon: CalendarDays,
    color: "purple"
  },
  {
    title: "Total Revenue",
    value: "Rs. 136,000",
    icon: Wallet,
    color: "orange"
  }
];

const recentBookings = [
  {
    id: "B003",
    customer: "Jane",
    vehicle: "Toyota Axio",
    status: "Confirmed"
  },
  {
    id: "B004",
    customer: "Smith",
    vehicle: "Honda Vezel",
    status: "Pending"
  }
];

function AdminDash() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-dashboard-page">

      {/* Top Navigation */}
      <AdminNavbar />

      <div className="admin-dashboard-layout">

        {/* Admin Sidebar */}
        <AdminSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Dashboard */}
        <main className="admin-dashboard-main">

          {/* Heading */}
          <section className="admin-dashboard-heading">

            <button
              className="admin-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
            >
              <Menu size={22} />
            </button>

            <div>
              <span className="admin-dashboard-eyebrow">
                ADMINISTRATION
              </span>

              <h1>Admin Dashboard</h1>

              <p>
                Here's an overview of your vehicle rental business.
              </p>
            </div>

          </section>


          {/* Statistics Cards */}
          <section className="admin-dashboard-stats">

            {adminStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <article
                  className="admin-stat-card"
                  key={stat.title}
                >

                  <div className={`admin-stat-icon ${stat.color}`}>
                    <Icon size={23} strokeWidth={1.9} />
                  </div>

                  <div className="admin-stat-info">
                    <span>{stat.title}</span>
                    <h2>{stat.value}</h2>
                  </div>

                </article>
              );
            })}

          </section>


          {/* Recent Bookings */}
          <section className="admin-recent-bookings">

            <div className="admin-bookings-heading">

              <div>
                <span className="admin-dashboard-eyebrow">
                  LATEST ACTIVITY
                </span>

                <h2>Recent Bookings</h2>
              </div>

              <Link
                to="/admin/bookings"
                className="admin-view-all"
              >
                View All
                <ArrowRight size={16} />
              </Link>

            </div>


            {/* Desktop Table */}
            <div className="admin-bookings-table-wrapper">

              <table className="admin-bookings-table">

                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Customer</th>
                    <th>Vehicle</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {recentBookings.map((booking) => (
                    <tr key={booking.id}>

                      <td className="admin-booking-id">
                        {booking.id}
                      </td>

                      <td>{booking.customer}</td>

                      <td>
                        <div className="admin-booking-vehicle">
                          <span className="admin-vehicle-icon">
                            <CarFront size={18} />
                          </span>

                          {booking.vehicle}
                        </div>
                      </td>

                      <td>
                        <span
                          className={`admin-booking-status ${
                            booking.status.toLowerCase()
                          }`}
                        >
                          <span className="admin-status-dot"></span>
                          {booking.status}
                        </span>
                      </td>

                      <td>
                        <Link
                          to="/admin/bookings"
                          className="admin-booking-action"
                        >
                          View
                        </Link>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

            </div>


            {/* Mobile Booking Cards */}
            <div className="admin-mobile-bookings">

              {recentBookings.map((booking) => (
                <article
                  className="admin-mobile-booking-card"
                  key={booking.id}
                >

                  <div className="admin-mobile-booking-top">
                    <strong>{booking.id}</strong>

                    <span
                      className={`admin-booking-status ${
                        booking.status.toLowerCase()
                      }`}
                    >
                      <span className="admin-status-dot"></span>
                      {booking.status}
                    </span>
                  </div>

                  <p>
                    Customer: <strong>{booking.customer}</strong>
                  </p>

                  <p>
                    Vehicle: <strong>{booking.vehicle}</strong>
                  </p>

                  <Link to="/admin/bookings">
                    View booking <ArrowRight size={15} />
                  </Link>

                </article>
              ))}

            </div>

          </section>


          {/* Dashboard Information */}
          <section className="admin-dashboard-help">

            <div className="admin-help-icon">
              <Users size={22} />
            </div>

            <div>
              <h3>Manage your rental business</h3>

              <p>
                Manage customers, vehicles, categories, bookings,
                payments and rental records from one place.
              </p>
            </div>

            <Link to="/admin/customers">
              Manage Customers
              <ArrowRight size={16} />
            </Link>

          </section>

        </main>

      </div>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default AdminDash;
