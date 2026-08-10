import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import "../styles/usersPage.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    city: "",
    highestQualification: "",
    collegeName: "",
    graduationYear: "",
    skills: "",
    experience: "",
    preferredJobRole: "",
    aboutMe: "",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setProfileImage(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (!profileImage) {
      setError("Please select a profile image");
      return;
    }

    try {
      setLoading(true);
      const data = new FormData();
      Object.keys(formData).forEach((key) => data.append(key, formData[key]));
      data.append("profileImage", profileImage);

      const response = await API.post("/users/register", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(response.data.msg || "Registration successful");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="up-page">
      <div className="up-container-wide">
        <p className="up-eyebrow">Trailhead</p>
        <h1 className="up-title">Start your <em>trail</em></h1>
        <p className="up-subtitle">A few details so employers know who's applying.</p>

        {error && <p className="up-error">{error}</p>}

        <form className="up-form" onSubmit={handleSubmit}>
          {/* Profile Image */}
          <div className="up-form-section">
            <p className="up-section-label">Profile photo</p>
            <div className="up-image-upload">
              {preview && <img src={preview} alt="Preview" className="up-preview-img" />}
              <input type="file" accept="image/*" onChange={handleImageChange} required />
            </div>
          </div>

          {/* Personal Details */}
          <div className="up-form-section">
            <p className="up-section-label">Personal details</p>

            <div className="up-field">
              <label htmlFor="fullName">Full name</label>
              <input id="fullName" type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
            </div>

            <div className="up-form-row">
              <div className="up-field">
                <label htmlFor="email">Email address</label>
                <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="up-field">
                <label htmlFor="mobile">Mobile number</label>
                <input id="mobile" type="text" name="mobile" value={formData.mobile} onChange={handleChange} required />
              </div>
            </div>

            <div className="up-form-row">
              <div className="up-field">
                <label htmlFor="password">Password</label>
                <input id="password" type="password" name="password" value={formData.password} onChange={handleChange} required />
              </div>
              <div className="up-field">
                <label htmlFor="confirmPassword">Confirm password</label>
                <input id="confirmPassword" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
              </div>
            </div>

            <div className="up-field">
              <label htmlFor="city">City</label>
              <input id="city" type="text" name="city" value={formData.city} onChange={handleChange} required />
            </div>
          </div>

          {/* Education Details */}
          <div className="up-form-section">
            <p className="up-section-label">Education</p>

            <div className="up-field">
              <label htmlFor="highestQualification">Highest qualification</label>
              <input id="highestQualification" type="text" name="highestQualification" value={formData.highestQualification} onChange={handleChange} required />
            </div>

            <div className="up-form-row">
              <div className="up-field">
                <label htmlFor="collegeName">College name</label>
                <input id="collegeName" type="text" name="collegeName" value={formData.collegeName} onChange={handleChange} required />
              </div>
              <div className="up-field">
                <label htmlFor="graduationYear">Graduation year</label>
                <input id="graduationYear" type="number" name="graduationYear" value={formData.graduationYear} onChange={handleChange} required />
              </div>
            </div>
          </div>

          {/* Professional Details */}
          <div className="up-form-section">
            <p className="up-section-label">Professional details</p>

            <div className="up-field">
              <label htmlFor="skills">Skills (comma separated)</label>
              <input id="skills" type="text" name="skills" placeholder="React, Node, MongoDB" value={formData.skills} onChange={handleChange} required />
            </div>

            <div className="up-form-row">
              <div className="up-field">
                <label htmlFor="experience">Experience (years)</label>
                <input id="experience" type="number" name="experience" value={formData.experience} onChange={handleChange} required />
              </div>
              <div className="up-field">
                <label htmlFor="preferredJobRole">Preferred job role</label>
                <input id="preferredJobRole" type="text" name="preferredJobRole" value={formData.preferredJobRole} onChange={handleChange} required />
              </div>
            </div>

            <div className="up-field">
              <label htmlFor="aboutMe">About me</label>
              <textarea id="aboutMe" name="aboutMe" placeholder="A short description employers will see" value={formData.aboutMe} onChange={handleChange} required />
            </div>
          </div>

          <button className="up-btn up-btn-primary" type="submit" disabled={loading}>
            {loading ? "Registering…" : "Create account"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, color: "var(--text-muted)", fontSize: 14 }}>
          Already have an account? <Link to="/login" style={{ color: "var(--accent)" }}>Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;