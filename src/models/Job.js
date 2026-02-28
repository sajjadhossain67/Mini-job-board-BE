const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
    },
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Job location is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Job category is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Job description is required"],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// Virtual for applications
jobSchema.virtual("applications", {
  ref: "Application",
  localField: "_id",
  foreignField: "job_id",
});

// Custom JSON transformation
jobSchema.set("toJSON", {
  transform: function (doc, ret) {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    ret.created_at = ret.createdAt;
    delete ret.createdAt;
    delete ret.updatedAt;
    return ret;
  },
});

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;
