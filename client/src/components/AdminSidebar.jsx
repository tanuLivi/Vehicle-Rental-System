
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CarFront,
  LayoutGrid,
  CalendarDays,
  CreditCard,
  ClipboardList,
  LogOut,
  Menu,
  X
} from "lucide-react";

import "./AdminSidebar.css";

function AdminSidebar({ isOpen = false, onClose = () => {} }) {
  const navigate = useNavigate();

  const menuItems = [
    {
      label: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard
    },
    {
      label: "Customers",
      path: "/admin/customers",
      icon: Users
    },
    {
      label: "Vehicles",
      path: "/admin/vehicles",
      icon: CarFront
    },
    {
      label: "Categories",
      path: "/admin/categories",
      icon: LayoutGrid
    },
    {
      label: "Bookings",
      path: "/admin/bookings",
      icon: CalendarDays
    },
    {
      label: "Payments",
      path: "/admin/payments",
      icon: CreditCard
    },
    {
      label: "Rentals",
      path: "/admin/rentals",
      icon: ClipboardList
    }
  ];

  function handleLogout() {
    navigate("/admin/login");
    onClose();
  }

  return (
    <>
      {isOpen && (
        <button
          className="admin-sidebar-overlay"
          onClick={onClose}
          aria-label="Close admin menu"
        />
      )}

      <aside className={`admin-sidebar ${isOpen ? "admin-sidebar-open" : ""}`}>

        <div className="admin-sidebar-mobile-heading">
          <span>Admin Menu</span>

          <button onClick={onClose} aria-label="Close menu">
            <X size={21} />
          </button>
        </div>

        <div className="admin-sidebar-menu">
          <span className="admin-sidebar-section-label">
            ADMINISTRATION
          </span>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={onClose}
                className={({ isActive }) =>
                  `admin-sidebar-link ${
                    isActive ? "admin-sidebar-link-active" : ""
                  }`
                }
              >
                <Icon size={19} strokeWidth={1.9} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="admin-sidebar-bottom">
          <button
            className="admin-sidebar-logout"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>

      </aside>
    </>
  );
}

export default AdminSidebar;
