import { Link } from "react-router-dom";
import "../../styles/adminPages.css";

function AdminDashboard() {
  return (
    <div className="ap-page">
      <div className="ap-container">
        <p className="ap-eyebrow">Ranger station</p>
        <h1 className="ap-title">Admin <em>console</em></h1>
        <p className="ap-subtitle">Manage the listings and applications moving through the trail.</p>

        <div className="ap-waypoints">
          <Link to="/admin/jobs" className="ap-waypoint">
            <div className="ap-waypoint-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </div>
            <h3>View jobs</h3>
            <p>Edit or remove listings currently live.</p>
          </Link>

          <Link to="/admin/add-job" className="ap-waypoint">
            <div className="ap-waypoint-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </div>
            <h3>Post a job</h3>
            <p>Add a new opening to the board.</p>
          </Link>

          <Link to="/admin/applications" className="ap-waypoint">
            <div className="ap-waypoint-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <h3>Applications</h3>
            <p>Review who's applied and where they stand.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;