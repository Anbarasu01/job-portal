import { useEffect, useState } from "react";
import API from "../../api";
import { Link } from "react-router-dom";
import "../../styles/adminPages.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    const res = await API.get("/jobs");
    setJobs(res.data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const deleteJob = async (id) => {
    await API.delete(`/jobs/${id}`);
    fetchJobs();
  };

  return (
    <div className="ap-page">
      <div className="ap-container">
        <p className="ap-eyebrow">Ranger station / Jobs</p>
        <h1 className="ap-title">All <em>listings</em></h1>
        <p className="ap-subtitle">{jobs.length} job{jobs.length !== 1 ? "s" : ""} currently posted.</p>

        {jobs.length === 0 ? (
          <div className="ap-empty">No jobs posted yet.</div>
        ) : (
          <div className="ap-job-list">
            {jobs.map((job) => (
              <div key={job._id} className="ap-job-row">
                <div>
                  <h3>{job.title}</h3>
                  <div className="ap-job-row-meta">
                    <span>{job.companyName}</span>
                    <span>{job.location}</span>
                  </div>
                </div>
                <div className="ap-job-row-actions">
                  <Link to={`/admin/edit-job/${job._id}`} className="ap-btn ap-btn-ghost">Edit</Link>
                  <button className="ap-btn ap-btn-danger" onClick={() => deleteJob(job._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Jobs;