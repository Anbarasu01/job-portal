const express = require("express");

const router = express.Router();

const {
  getApplications,
  applyJob,
  getMyApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// ================================
// Admin: View all applications
// GET /api/applications
// ================================

router.get("/", protect, adminOnly, getApplications);

// ================================
// User: Apply for job
// POST /api/applications/apply/:jobId
// ================================

router.post("/apply/:jobId", protect, applyJob);

// ================================
// User: View own applications
// GET /api/applications/my
// ================================

router.get("/my", protect, getMyApplications);

// ================================
// Admin: Update application status
// PUT /api/applications/:id/status
// ================================

router.put("/:id/status", protect, adminOnly, updateApplicationStatus);

module.exports = router;
