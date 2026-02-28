const { body, validationResult } = require("express-validator");

/**
 * Validation middleware for job creation
 */
exports.validateJob = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Job title is required")
    .isLength({ min: 3, max: 100 })
    .withMessage("Job title must be between 3 and 100 characters"),

  body("company")
    .trim()
    .notEmpty()
    .withMessage("Company name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Company name must be between 2 and 100 characters"),

  body("location")
    .trim()
    .notEmpty()
    .withMessage("Job location is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Location must be between 2 and 100 characters"),

  body("category")
    .trim()
    .notEmpty()
    .withMessage("Job category is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Category must be between 2 and 50 characters"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Job description is required")
    .isLength({ min: 10 })
    .withMessage("Description must be at least 10 characters long"),

  // Handle validation errors
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map((err) => err.msg);
      return res.status(400).json({
        success: false,
        message: errorMessages.join(", "),
      });
    }
    next();
  },
];

/**
 * Validation middleware for job application
 */
exports.validateApplication = [
  body("job_id")
    .trim()
    .notEmpty()
    .withMessage("Job ID is required")
    .isMongoId()
    .withMessage("Invalid job ID format"),

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Applicant name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Name must be between 2 and 100 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),

  body("resume_link")
    .trim()
    .notEmpty()
    .withMessage("Resume link is required")
    .isURL()
    .withMessage("Resume link must be a valid URL"),

  body("cover_note")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Cover note must not exceed 1000 characters"),

  // Handle validation errors
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map((err) => err.msg);
      return res.status(400).json({
        success: false,
        message: errorMessages.join(", "),
      });
    }
    next();
  },
];
