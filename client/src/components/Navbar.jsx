import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CarFront, UserRound, Menu, X } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-mark">
            <CarFront size={27} strokeWidth={2.2} />
          </span>
          <span>Vehicle<span className="logo-accent">Rent</span></span>
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`navbar-menu ${menuOpen ? "navbar-menu-open" : ""}`}>
          <div className="navbar-links">
            <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
            <NavLink to="/vehicles" onClick={closeMenu}>Vehicles</NavLink>
            <NavLink to="/categories" onClick={closeMenu}>Categories</NavLink>
            <NavLink to="/bookings" onClick={closeMenu}>My Bookings</NavLink>
            <NavLink to="/payments" onClick={closeMenu}>Payments</NavLink>
          </div>

          <Link
            to="/login"
            className="navbar-account"
            aria-label="Login or profile"
            onClick={closeMenu}
          >
            <UserRound size={20} />
            <span>Account</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
