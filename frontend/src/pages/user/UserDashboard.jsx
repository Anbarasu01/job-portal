import { Link } from "react-router-dom";
import "../../styles/usersPage.css";

function UserDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="up-page">
      <div className="up-container">
        <p className="up-eyebrow">Trailhead</p>
        <h1 className="up-title">
          Welcome back, <em>{user.fullName || "there"}</em>
        </h1>
        <p className="up-subtitle">
          Three ways forward from here — pick your next stop on the trail.
        </p>

        <div className="up-waypoints">
          <Link to="/jobs" className="up-waypoint">
            <div className="up-waypoint-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.5" y2="16.5" />
              </svg>
            </div>
            <h3>Browse jobs</h3>
            <p>Search open roles by title, company, or location.</p>
          </Link>

          <Link to="/applications" className="up-waypoint">
            <div className="up-waypoint-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <h3>My applications</h3>
            <p>Track where each application stands, waypoint by waypoint.</p>
          </Link>

          <Link to="/profile" className="up-waypoint">
            <div className="up-waypoint-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
              </svg>
            </div>
            <h3>My profile</h3>
            <p>Update your photo and see what employers see.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;