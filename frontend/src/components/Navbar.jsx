import { Link, useNavigate, useLocation } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) return null;
  if (location.pathname === "/login" || location.pathname === "/register") return null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const adminLinks = [
    { to: "/admin-dashboard", label: "Dashboard" },
    { to: "/admin/jobs", label: "Jobs" },
    { to: "/admin/add-job", label: "Post job" },
    { to: "/admin/applications", label: "Applications" },
  ];

  const userLinks = [
    { to: "/user-dashboard", label: "Dashboard" },
    { to: "/jobs", label: "Browse jobs" },
    { to: "/applications", label: "My applications" },
    { to: "/profile", label: "Profile" },
  ];

  const links = user.role === "ADMIN" ? adminLinks : userLinks;
  const accentClass = user.role === "ADMIN" ? "nav-admin" : "nav-user";

  return (
    <nav className={`nav-bar ${accentClass}`}>
      <div className="nav-inner">
        <span className="nav-brand">Trailhead</span>

        <div className="nav-links">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link ${location.pathname === link.to ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="nav-right">
          <span className="nav-role">{user.role}</span>
          <button className="nav-logout" onClick={handleLogout}>Log out</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;