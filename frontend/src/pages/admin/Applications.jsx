import { useEffect, useState } from "react";
import API from "../../api";
import "../../styles/adminPages.css";

const STATUS_CLASS = {
  Pending: "status-pending",
  Shortlisted: "status-shortlisted",
  Selected: "status-selected",
  Rejected: "status-rejected",
};

function Applications() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    API.get("/applications").then((res) => {
      setApps(res.data);
    });
  }, []);

  return (
    <div className="ap-page">
      <div className="ap-container">
        <p className="ap-eyebrow">Ranger station / Applications</p>
        <h1 className="ap-title">Job <em>applications</em></h1>
        <p className="ap-subtitle">{apps.length} application{apps.length !== 1 ? "s" : ""} received.</p>

        {apps.length === 0 ? (
          <div className="ap-empty">No applications yet.</div>
        ) : (
          <div className="ap-table-wrap">
            <table className="ap-table">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Job</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {apps.map((app) => {
                  const statusClass = STATUS_CLASS[app.status] || "status-pending";
                  return (
                    <tr key={app._id}>
                      <td>{app.user?.fullName}</td>
                      <td>{app.job?.title}</td>
                      <td>
                        <span className={`ap-status-badge ${statusClass}`}>{app.status || "Pending"}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Applications;