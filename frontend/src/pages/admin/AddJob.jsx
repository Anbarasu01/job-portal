import { useState } from "react";
import API from "../../api";
import { useNavigate } from "react-router-dom";
import "../../styles/adminPages.css";

function AddJob() {
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    companyName: "",
    location: "",
    jobType: "",
    salary: "",
    experience: "",
    skills: "",
    description: "",
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/jobs", { ...job, skills: job.skills.split(",") });
    navigate("/admin/jobs");
  };

  return (
    <div className="ap-page">
      <div className="ap-container-narrow">
        <p className="ap-eyebrow">Ranger station / New listing</p>
        <h1 className="ap-title">Post a <em>job</em></h1>
        <p className="ap-subtitle">This appears immediately on the public jobs board.</p>

        <form className="ap-form" onSubmit={submit}>
          <div className="ap-field">
            <label htmlFor="title">Job title</label>
            <input id="title" name="title" placeholder="Frontend Engineer" onChange={handleChange} required />
          </div>

          <div className="ap-form-row">
            <div className="ap-field">
              <label htmlFor="companyName">Company</label>
              <input id="companyName" name="companyName" placeholder="Acme Inc." onChange={handleChange} required />
            </div>
            <div className="ap-field">
              <label htmlFor="location">Location</label>
              <input id="location" name="location" placeholder="Chennai, IN" onChange={handleChange} required />
            </div>
          </div>

          <div className="ap-form-row">
            <div className="ap-field">
              <label htmlFor="jobType">Job type</label>
              <input id="jobType" name="jobType" placeholder="Full Time" onChange={handleChange} required />
            </div>
            <div className="ap-field">
              <label htmlFor="salary">Salary</label>
              <input id="salary" name="salary" placeholder="₹8–12 LPA" onChange={handleChange} />
            </div>
          </div>

          <div className="ap-field">
            <label htmlFor="experience">Experience (years)</label>
            <input id="experience" name="experience" type="number" placeholder="2" onChange={handleChange} required />
          </div>

          <div className="ap-field">
            <label htmlFor="skills">Skills (comma-separated)</label>
            <input id="skills" name="skills" placeholder="React, Node, MongoDB" onChange={handleChange} />
          </div>

          <div className="ap-field">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" placeholder="Role responsibilities, requirements…" onChange={handleChange} required />
          </div>

          <button className="ap-btn ap-btn-primary" type="submit">Post job</button>
        </form>
      </div>
    </div>
  );
}

export default AddJob;