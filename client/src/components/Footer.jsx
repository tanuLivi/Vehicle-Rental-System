
import { Link } from "react-router-dom";
import {
  CarFront,
  Mail,
  Phone,
  MapPin
} from "lucide-react";

import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand-section">
            <Link to="/" className="footer-brand">
              <CarFront size={30} />
              <span>VehicleRent</span>
            </Link>

            <p>
              Your journey, our priority. Find reliable vehicles
              for comfortable and affordable travel.
            </p>

            <div className="footer-socials">
              <a href="https://facebook.com" aria-label="Facebook">
                f
              </a>

              <a href="https://instagram.com" aria-label="Instagram">
                ◎
              </a>

              <a href="https://linkedin.com" aria-label="LinkedIn">
                in
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/vehicles">Browse Vehicles</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/bookings">My Bookings</Link>
          </div>

          {/* Customer Support */}
          <div className="footer-column">
            <h3>Customer Support</h3>
            <Link to="/contact">Contact Us</Link>
            <Link to="/help">Help Centre</Link>
            <Link to="/faq">FAQs</Link>
            <a href="mailto:support@vehiclerent.com">
              Email Support
            </a>
          </div>

          {/* Contact Details */}
          <div className="footer-column footer-contact">
            <h3>Get in Touch</h3>

            <p>
              <Mail size={17} />
              support@vehiclerent.com
            </p>

            <p>
              <Phone size={17} />
              +94 11 234 5678
            </p>

            <p>
              <MapPin size={17} />
              Sri Lanka
            </p>
          </div>

        </div>

        {/* Bottom section */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} VehicleRent.
            All rights reserved.
          </p>

          <div className="footer-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
