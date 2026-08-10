import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api";
import "../../styles/usersPage.css";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await API.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        setError(err.response?.data?.msg || "Failed to load job details");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async () => {
    try {
      setApplying(true);
      setError("");
      await API.post(`/applications/apply/${id}`);
      setApplied(true);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to apply");
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="up-page">
        <div className="up-container">
          <p style={{ color: "var(--text-muted)" }}>Loading…</p>
        </div>
      </div>
    );
  }

  if (error && !job) {
    return (
      <div className="up-page">
        <div className="up-container">
          <p className="up-error">{error}</p>
        </div>
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="up-page">
      <div className="up-container">
        <button className="up-back" onClick={() => navigate(-1)}>← Back to jobs</button>

        <p className="up-eyebrow">{job.companyName}</p>
        <h1 className="up-title">{job.title}</h1>

        <div className="up-detail-card">
          <div className="up-job-meta">
            <span>{job.location}</span>
            <span>{job.jobType}</span>
            <span>{job.experience}+ yrs exp</span>
            {job.salary && <span>{job.salary}</span>}
          </div>

          {job.skills?.length > 0 && (
            <div className="up-skill-tags">
              {job.skills.map((skill) => (
                <span key={skill} className="up-skill-tag">{skill}</span>
              ))}
            </div>
          )}

          <p className="up-detail-desc">{job.description}</p>

          {error && <p className="up-error">{error}</p>}

          {applied ? (
            <p className="up-success">You've applied — track it from My Applications.</p>
          ) : (
            <button className="up-btn up-btn-primary" onClick={handleApply} disabled={applying}>
              {applying ? "Applying…" : "Apply now"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobDetails;