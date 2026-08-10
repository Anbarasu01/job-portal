const Application = require("../models/Application");

// ================================
// Admin: View All Applications
// ================================

exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("job")
      .populate("user");

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================================
// User: Apply for Job
// ================================

exports.applyJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const alreadyApplied = await Application.findOne({
      job: jobId,
      user: req.user._id,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        message: "Already applied for this job",
      });
    }

    const application = await Application.create({
      job: jobId,

      user: req.user._id,

      resume: req.body?.resume,
    });

    res.status(201).json({
      message: "Job applied successfully",

      application,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================================
// User: View Own Applications
// ================================

exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user._id,
    }).populate("job");

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================================
// Admin: Update Application Status
// ================================

exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findByIdAndUpdate(
      req.params.id,

      {
        status,
      },

      {
        new: true,
      },
    );

    res.status(200).json({
      message: "Status updated",

      application,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
