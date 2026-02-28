const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    job_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: [true, "Job ID is required"],
    },
    name: {
      type: String,
      required: [true, "Applicant name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    resume_link: {
      type: String,
      required: [true, "Resume link is required"],
      trim: true,
      match: [/^https?:\/\/.+/, "Please provide a valid URL"],
    },
    cover_note: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

// Custom JSON transformation
applicationSchema.set("toJSON", {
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

const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
