
import { Link } from "react-router-dom";
import { CarFront, UserRound } from "lucide-react";

import "./AdminNavbar.css";

function AdminNavbar() {
  return (
    <header className="admin-navbar">

      <Link to="/admin" className="admin-navbar-brand">
        <CarFront size={27} strokeWidth={2.2} />
        <span>VehicleRent</span>
      </Link>

      <Link
        to="/admin"
        className="admin-navbar-profile"
        aria-label="Admin profile"
      >
        <UserRound size={22} />
      </Link>

    </header>
  );
}

export default AdminNavbar;
