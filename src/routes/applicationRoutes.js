const express = require("express");
const router = express.Router();
const {
  submitApplication,
  getAllApplications,
} = require("../controllers/applicationController");
const { validateApplication } = require("../middleware/validation");

// Public route
router.post("/", validateApplication, submitApplication);

// Admin route (can be protected with auth middleware later)
router.get("/", getAllApplications);

module.exports = router;
