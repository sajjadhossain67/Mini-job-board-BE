const Application = require("../models/Application");
const Job = require("../models/Job");

/**
 * @desc    Submit a job application
 * @route   POST /api/applications
 * @access  Public
 */
exports.submitApplication = async (req, res) => {
  try {
    const { job_id, name, email, resume_link, cover_note } = req.body;

    // Check if job exists
    const job = await Job.findById(job_id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    // Create application
    const application = await Application.create({
      job_id,
      name,
      email,
      resume_link,
      cover_note,
    });

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      data: application,
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }

    // Handle invalid ObjectId for job_id
    if (error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID",
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * @desc    Get all applications (Optional - for admin)
 * @route   GET /api/applications
 * @access  Admin
 */
exports.getAllApplications = async (req, res) => {
  try {
    const { job_id } = req.query;

    let query = {};
    if (job_id) {
      query.job_id = job_id;
    }

    const applications = await Application.find(query)
      .populate("job_id", "title company")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};
