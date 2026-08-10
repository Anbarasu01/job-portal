import { Link, useNavigate } from "react-router-dom";
import "../../src/styles/usersPage.css";

function Unauthorized() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const homePath = user?.role === "ADMIN" ? "/admin-dashboard" : "/user-dashboard";

  return (
    <div className="up-page" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="up-container" style={{ textAlign: "center", maxWidth: 480 }}>
        <p className="up-eyebrow">403 · Off the trail</p>
        <h1 className="up-title">Access <em>denied</em></h1>
        <p className="up-subtitle" style={{ margin: "0 auto 32px" }}>
          You don't have permission to view this page with your current account.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button className="up-btn up-btn-primary" onClick={() => navigate(homePath)}>
            Back to my dashboard
          </button>
          <Link to="/login" className="up-btn up-btn-ghost">Switch account</Link>
        </div>
      </div>
    </div>
  );
}

export default Unauthorized;