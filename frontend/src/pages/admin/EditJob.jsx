import { useEffect, useState } from "react";
import API from "../../api";
import { useParams, useNavigate } from "react-router-dom";
import "../../styles/adminPages.css";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState({});

  useEffect(() => {
    API.get("/jobs").then((res) => {
      const data = res.data.find((item) => item._id === id);
      setJob(data || {});
    });
  }, [id]);

  const update = async (e) => {
    e.preventDefault();
    await API.put(`/jobs/${id}`, job);
    navigate("/admin/jobs");
  };

  return (
    <div className="ap-page">
      <div className="ap-container-narrow">
        <p className="ap-eyebrow">Ranger station / Edit listing</p>
        <h1 className="ap-title">Edit <em>job</em></h1>
        <p className="ap-subtitle">Changes go live as soon as you save.</p>

        <form className="ap-form" onSubmit={update}>
          <div className="ap-field">
            <label htmlFor="title">Job title</label>
            <input
              id="title"
              value={job.title || ""}
              onChange={(e) => setJob({ ...job, title: e.target.value })}
            />
          </div>

          <div className="ap-field">
            <label htmlFor="companyName">Company</label>
            <input
              id="companyName"
              value={job.companyName || ""}
              onChange={(e) => setJob({ ...job, companyName: e.target.value })}
            />
          </div>

          <div className="ap-field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={job.description || ""}
              onChange={(e) => setJob({ ...job, description: e.target.value })}
            />
          </div>

          <button className="ap-btn ap-btn-primary" type="submit">Update job</button>
        </form>
      </div>
    </div>
  );
}

export default EditJob;