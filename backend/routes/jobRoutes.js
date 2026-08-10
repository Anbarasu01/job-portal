const express = require("express");

const router = express.Router();

const {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Admin create job

router.post("/", protect, adminOnly, createJob);

// View jobs

router.get("/", getJobs);
router.get("/:id", getJobById); 

// Edit job

router.put("/:id", protect, adminOnly, updateJob);

// Delete job

router.delete("/:id", protect, adminOnly, deleteJob);

module.exports = router;
