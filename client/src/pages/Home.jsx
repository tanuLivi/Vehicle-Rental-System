
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CarFront,
  Wallet,
  CalendarCheck,
  Headset,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Home.css";

const features = [
  {
    icon: CarFront,
    title: "Wide Vehicle Selection",
    description:
      "Choose from a range of vehicles to suit your journey."
  },
  {
    icon: Wallet,
    title: "Affordable Rates",
    description:
      "Enjoy clear and competitive rental prices."
  },
  {
    icon: CalendarCheck,
    title: "Easy Booking",
    description:
      "Book your preferred vehicle in just a few steps."
  },
  {
    icon: Headset,
    title: "Customer Support",
    description:
      "Get assistance whenever you need help."
  }
];

function Home() {
  return (
    <div className="home-page">

      {/* Navigation Bar */}
      <Navbar />

      <main>

        {/* =========================
            HERO SECTION
        ========================== */}
        <section className="hero-wrapper">

          <div className="hero-content">

            <span className="hero-label">
              <ShieldCheck size={16} />
              YOUR JOURNEY, OUR PRIORITY
            </span>

            <h1>
              Find the perfect vehicle
              <span> for your next journey.</span>
            </h1>

            <p className="hero-description">
              Discover reliable vehicles at affordable daily rates.
              Enjoy a simple booking experience and travel with
              confidence.
            </p>

            <div className="hero-actions">

              <Link
                to="/vehicles"
                className="hero-primary-button"
              >
                Browse Vehicles
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/about"
                className="hero-secondary-button"
              >
                Learn More
              </Link>

            </div>

            <div className="hero-trust">
              <CheckCircle2 size={17} />
              <span>
                Simple booking. Comfortable journeys.
              </span>
            </div>

          </div>

          {/* Hero Vehicle Image */}
          <div className="hero-visual">

            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85"
              alt="Modern vehicle available for rental"
            />

            <div className="image-caption">
              <span className="caption-dot"></span>
              Find your next ride
            </div>

          </div>

        </section>


        {/* =========================
            FEATURES SECTION
        ========================== */}
        <section className="features-wrapper">

          <div className="section-heading">

            <span>WHY CHOOSE US</span>

            <h2>
              A better way to rent a vehicle
            </h2>

            <p>
              Everything you need for a smooth rental experience.
            </p>

          </div>


          <div className="features-grid">

            {features.map((feature) => {

              const Icon = feature.icon;

              return (
                <article
                  className="feature-card"
                  key={feature.title}
                >

                  <div className="feature-icon">
                    <Icon
                      size={25}
                      strokeWidth={1.8}
                    />
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                </article>
              );

            })}

          </div>

        </section>


        {/* =========================
            CALL TO ACTION SECTION
        ========================== */}
        <section className="home-cta">

          <div>

            <span>
              READY FOR YOUR NEXT JOURNEY?
            </span>

            <h2>
              Your next ride is just a few clicks away.
            </h2>

            <p>
              Explore our available vehicles and find one
              that suits you.
            </p>

          </div>

          <Link
            to="/vehicles"
            className="cta-button"
          >
            Explore Vehicles
            <ArrowRight size={18} />
          </Link>

        </section>

      </main>


      {/* =========================
          FOOTER
      ========================== */}
      <Footer />

    </div>
  );
}

export default Home;
