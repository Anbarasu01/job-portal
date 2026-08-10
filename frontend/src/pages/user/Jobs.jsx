import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api";
import "../../styles/usersPage.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async (query = "") => {
    try {
      setLoading(true);
      const res = await API.get("/jobs", {
        params: query ? { search: query } : {},
      });
      setJobs(res.data);
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs(search);
  };

  return (
    <div className="up-page">
      <div className="up-container">
        <p className="up-eyebrow">Trailhead / Jobs</p>
        <h1 className="up-title">Open <em>roles</em></h1>
        <p className="up-subtitle">Search by title, company, or location.</p>

        <form className="up-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Try “frontend”, “Bengaluru”, or a company name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="up-btn up-btn-primary" type="submit">Search</button>
        </form>

        {error && <p className="up-error">{error}</p>}

        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Loading jobs…</p>
        ) : jobs.length === 0 ? (
          <div className="up-empty">No jobs match that search yet. Try a broader term.</div>
        ) : (
          <div className="up-jobs-list">
            {jobs.map((job) => (
              <div key={job._id} className="up-job-card">
                <div>
                  <h3>{job.title}</h3>
                  <div className="up-job-meta">
                    <span>{job.companyName}</span>
                    <span>{job.location}</span>
                    <span>{job.jobType}</span>
                  </div>
                </div>
                <Link to={`/job/${job._id}`} className="up-btn up-btn-ghost">
                  View details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Jobs;