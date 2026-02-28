const express = require("express");
const router = express.Router();
const {
  getAllJobs,
  getJobById,
  createJob,
  deleteJob,
} = require("../controllers/jobController");
const { validateJob } = require("../middleware/validation");

// Public routes
router.get("/", getAllJobs);
router.get("/:id", getJobById);

// Admin routes (can be protected with auth middleware later)
router.post("/", validateJob, createJob);
router.delete("/:id", deleteJob);

module.exports = router;
