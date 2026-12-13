
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarCheck,
  CarFront,
  CreditCard,
  UserRound,
  LogOut,
  X
} from "lucide-react";

import "./CustomerSidebar.css";

function CustomerSidebar({ isOpen = false, onClose = () => {} }) {
  const navigate = useNavigate();

  const menuItems = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard
    },
    {
      label: "My Bookings",
      path: "/bookings",
      icon: CalendarCheck
    },
    {
      label: "My Rentals",
      path: "/rentals",
      icon: CarFront
    },
    {
      label: "Payments",
      path: "/payments",
      icon: CreditCard
    },
    {
      label: "Profile",
      path: "/profile",
      icon: UserRound
    }
  ];

  function handleLogout() {
    navigate("/login");
    onClose();
  }

  return (
    <>
      {isOpen && (
        <button
          className="sidebar-overlay"
          onClick={onClose}
          aria-label="Close sidebar"
        />
      )}

      <aside className={`customer-sidebar ${isOpen ? "sidebar-open" : ""}`}>

        <div className="sidebar-mobile-heading">
          <span>My Account</span>

          <button onClick={onClose} aria-label="Close menu">
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-menu">
          <span className="sidebar-section-label">
            CUSTOMER MENU
          </span>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
                }
                onClick={onClose}
              >
                <Icon size={19} strokeWidth={1.9} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="sidebar-bottom">
          <button
            className="sidebar-logout"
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

export default CustomerSidebar;
