import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      minlength: [2, "Student name must be at least 2 characters"],
      maxlength: [80, "Student name must be less than 80 characters"],
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      minlength: [2, "Subject must be at least 2 characters"],
      maxlength: [80, "Subject must be less than 80 characters"],
    },
    rating: {
      type: Number,
      required: [true, "Rating is required"],
      min: [1, "Rating must be at least 1"],
      max: [5, "Rating cannot be more than 5"],
    },
    comments: {
      type: String,
      trim: true,
      maxlength: [500, "Comments cannot exceed 500 characters"],
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Feedback", feedbackSchema);
