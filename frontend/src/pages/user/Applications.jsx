import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api";
import "../../styles/usersPage.css";

const STATUS_CLASS = {
  Pending: "status-pending",
  Shortlisted: "status-shortlisted",
  Selected: "status-selected",
  Rejected: "status-rejected",
};

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await API.get("/applications/my");
        setApplications(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load applications");
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  return (
    <div className="up-page">
      <div className="up-container">
        <p className="up-eyebrow">Trailhead / Applications</p>
        <h1 className="up-title">Your <em>trail</em> so far</h1>
        <p className="up-subtitle">Every application, marked by where it stands.</p>

        {error && <p className="up-error">{error}</p>}

        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Loading…</p>
        ) : applications.length === 0 ? (
          <div className="up-empty">
            No applications yet. <Link to="/jobs" style={{ color: "var(--accent)" }}>Browse open roles</Link> to get started.
          </div>
        ) : (
          <div className="up-trail">
            {applications.map((app) => {
              const statusClass = STATUS_CLASS[app.status] || "status-pending";
              return (
                <div key={app._id} className="up-trail-item">
                  <span className={`up-trail-marker ${statusClass}`} />
                  <h3>{app.job?.title}</h3>
                  <div className="up-job-meta">
                    <span>{app.job?.companyName}</span>
                    <span>Applied {new Date(app.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div style={{ margin: "10px 0" }}>
                    <span className={`up-status-badge ${statusClass}`}>{app.status || "Pending"}</span>
                  </div>
                  {app.job?._id && <Link to={`/job/${app.job._id}`}>View job →</Link>}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Applications;