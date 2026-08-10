import React, { useEffect, useState } from "react";
import API from "../../api";
import "../../styles/usersPage.css";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/users/profile");
        setProfile(res.data);
      } catch (err) {
        setError(err.response?.data?.msg || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleImageUpload = async (e) => {
    e.preventDefault();
    if (!imageFile) return;

    try {
      setUploading(true);
      setError("");
      setSuccess("");

      const formData = new FormData();
      formData.append("profileImage", imageFile);

      const res = await API.put("/users/profile/image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setProfile(res.data);
      setSuccess("Profile photo updated");
      setImageFile(null);
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="up-page">
        <div className="up-container">
          <p style={{ color: "var(--text-muted)" }}>Loading profile…</p>
        </div>
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="up-page">
        <div className="up-container">
          <p className="up-error">{error}</p>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="up-page">
      <div className="up-container">
        <p className="up-eyebrow">Trailhead / Profile</p>
        <h1 className="up-title">Your <em>field ID</em></h1>
        <p className="up-subtitle">What employers see when they open your application.</p>

        <div className="up-profile-card">
          <img
            src={profile.profileImage || "/default-avatar.png"}
            alt={profile.fullName}
            className="up-profile-img"
          />
          <div>
            <h2 className="up-profile-name">{profile.fullName}</h2>
            <p className="up-profile-email">{profile.email}</p>

            <form className="up-upload-row" onSubmit={handleImageUpload}>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
              />
              <button className="up-btn up-btn-primary" type="submit" disabled={uploading || !imageFile}>
                {uploading ? "Uploading…" : "Update photo"}
              </button>
            </form>
          </div>
        </div>

        {success && <p className="up-success">{success}</p>}
        {error && <p className="up-error">{error}</p>}
      </div>
    </div>
  );
}

export default Profile;