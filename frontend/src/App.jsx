import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminJobs from "./pages/admin/Jobs";
import AddJob from "./pages/admin/AddJob";
import EditJob from "./pages/admin/EditJob";
import AdminApplications from "./pages/admin/Applications";

import UserDashboard from "./pages/user/UserDashboard";
import UserJobs from "./pages/user/Jobs";
import JobDetails from "./pages/user/JobDetails";
import UserApplications from "./pages/user/Applications";
import Profile from "./pages/user/Profile";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route path="/admin-dashboard" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/jobs" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AdminJobs /></ProtectedRoute>} />
        <Route path="/admin/add-job" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AddJob /></ProtectedRoute>} />
        <Route path="/admin/edit-job/:id" element={<ProtectedRoute allowedRoles={["ADMIN"]}><EditJob /></ProtectedRoute>} />
        <Route path="/admin/applications" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AdminApplications /></ProtectedRoute>} />

        <Route path="/user-dashboard" element={<ProtectedRoute allowedRoles={["USER"]}><UserDashboard /></ProtectedRoute>} />
        <Route path="/jobs" element={<ProtectedRoute allowedRoles={["USER"]}><UserJobs /></ProtectedRoute>} />
        <Route path="/job/:id" element={<ProtectedRoute allowedRoles={["USER"]}><JobDetails /></ProtectedRoute>} />
        <Route path="/applications" element={<ProtectedRoute allowedRoles={["USER"]}><UserApplications /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute allowedRoles={["USER"]}><Profile /></ProtectedRoute>} />

        <Route path="*" element={<div>Page not found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;