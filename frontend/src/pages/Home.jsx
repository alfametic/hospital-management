import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <header className="hero-section">
        <div className="hero-content">
          <h1>Welcome to <span>HospitalCare</span></h1>
          <p>
            Providing quality healthcare management at your fingertips.  
            Manage patients, doctors, and records efficiently — all in one place.
          </p>
          <div className="hero-buttons">
            <Link to="/signup" className="btn primary-btn">Get Started</Link>
            <Link to="/about" className="btn secondary-btn">Learn More</Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2966/2966486.png"
            alt="Hospital illustration"
          />
        </div>
      </header>
    </div>
  );
}

export default Home;
