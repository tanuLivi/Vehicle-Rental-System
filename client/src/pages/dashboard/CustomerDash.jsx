
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  CarFront,
  Wallet,
  Menu,
  ArrowRight,
  MapPin
} from "lucide-react";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CustomerSidebar from "../../components/CustomerSidebar";

import "./CustomerDashboard.css";


const dashboardStats = [
  {
    title: "Total Bookings",
    value: "02",
    icon: CalendarDays,
    color: "blue"
  },
  {
    title: "Ongoing Rentals",
    value: "01",
    icon: CarFront,
    color: "green"
  },
  {
    title: "Total Spent",
    value: "Rs. 16,000",
    icon: Wallet,
    color: "purple"
  }
];

const recentBookings = [
  {
    id: "8003",
    vehicle: "Toyota Axio",
    dates: "15 June - 18 June",
    status: "Confirmed"
  },
  {
    id: "8002",
    vehicle: "Honda Vezel",
    dates: "20 May - 22 May",
    status: "Pending"
  }
];

function CustomerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="customer-dashboard-page">

      {/* Top Navigation */}
      <Navbar />

      <div className="customer-dashboard-layout">

        {/* Customer Sidebar */}
        <CustomerSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Dashboard Content */}
        <main className="customer-dashboard-main">

          {/* Dashboard Heading */}
          <section className="customer-dashboard-heading">

            <button
              className="dashboard-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open customer menu"
            >
              <Menu size={22} />
            </button>

            <div>
              <span className="customer-dashboard-eyebrow">
                OVERVIEW
              </span>

              <h1>Welcome, Jane!</h1>

              <p>
                Here's an overview of your rental activity.
              </p>
            </div>

          </section>


          {/* Statistics Cards */}
          <section className="customer-dashboard-stats">

            {dashboardStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <article
                  className="customer-stat-card"
                  key={stat.title}
                >

                  <div className={`customer-stat-icon ${stat.color}`}>
                    <Icon size={23} strokeWidth={1.9} />
                  </div>

                  <div className="customer-stat-info">
                    <span>{stat.title}</span>
                    <h2>{stat.value}</h2>
                  </div>

                </article>
              );
            })}

          </section>


          {/* Recent Bookings */}
          <section className="customer-recent-bookings">

            <div className="customer-bookings-heading">

              <div>
                <span className="customer-dashboard-eyebrow">
                  BOOKING ACTIVITY
                </span>

                <h2>Recent Bookings</h2>
              </div>

              <Link
                to="/bookings"
                className="customer-view-all"
              >
                View All
                <ArrowRight size={16} />
              </Link>

            </div>


            {/* Desktop Table */}
            <div className="customer-bookings-table-wrapper">

              <table className="customer-bookings-table">

                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Vehicle</th>
                    <th>Rental Dates</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {recentBookings.map((booking) => (
                    <tr key={booking.id}>

                      <td className="booking-id">
                        #{booking.id}
                      </td>

                      <td>
                        <div className="booking-vehicle">
                          <span className="booking-vehicle-icon">
                            <CarFront size={19} />
                          </span>

                          {booking.vehicle}
                        </div>
                      </td>

                      <td>{booking.dates}</td>

                      <td>
                        <span
                          className={`customer-booking-status ${
                            booking.status.toLowerCase()
                          }`}
                        >
                          <span className="status-dot"></span>
                          {booking.status}
                        </span>
                      </td>

                      <td>
                        <Link
                          to="/bookings"
                          className="booking-action-link"
                        >
                          Details
                        </Link>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

            </div>


            {/* Mobile Booking Cards */}
            <div className="customer-mobile-bookings">

              {recentBookings.map((booking) => (
                <article
                  className="customer-mobile-booking-card"
                  key={booking.id}
                >

                  <div className="mobile-booking-top">
                    <strong>Booking #{booking.id}</strong>

                    <span
                      className={`customer-booking-status ${
                        booking.status.toLowerCase()
                      }`}
                    >
                      <span className="status-dot"></span>
                      {booking.status}
                    </span>
                  </div>

                  <div className="mobile-booking-vehicle">
                    <CarFront size={20} />
                    <strong>{booking.vehicle}</strong>
                  </div>

                  <div className="mobile-booking-date">
                    <CalendarDays size={16} />
                    {booking.dates}
                  </div>

                  <Link to="/bookings">
                    View booking details
                    <ArrowRight size={15} />
                  </Link>

                </article>
              ))}

            </div>

          </section>


          {/* Helpful Information */}
          <section className="customer-dashboard-help">

            <div className="customer-help-icon">
              <MapPin size={22} />
            </div>

            <div>
              <h3>Planning your next journey?</h3>

              <p>
                Explore our available vehicles and find the right
                one for your next trip.
              </p>
            </div>

            <Link to="/vehicles">
              Browse Vehicles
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

export default CustomerDashboard;
