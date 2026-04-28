import Feedback from "../models/Feedback.js";

export const submitFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.create(req.body);
    return res.status(201).json({
      message: "Feedback submitted successfully",
      feedback,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation failed",
        errors: Object.values(error.errors).map((item) => item.message),
      });
    }
    return res.status(500).json({ message: "Server error while submitting feedback" });
  }
};

export const getAllFeedbacks = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit || "10", 10), 1), 100);
    const skip = (page - 1) * limit;

    const [feedbacks, total] = await Promise.all([
      Feedback.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Feedback.countDocuments(),
    ]);

    return res.json({
      feedbacks,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });
  } catch {
    return res.status(500).json({ message: "Server error while fetching feedbacks" });
  }
};

export const getFeedbackBySubject = async (req, res) => {
  try {
    const subject = req.params.subject?.trim();
    if (!subject) {
      return res.status(400).json({ message: "Subject parameter is required" });
    }

    const feedbacks = await Feedback.find({
      subject: { $regex: `^${subject}$`, $options: "i" },
    }).sort({ createdAt: -1 });

    const averageRating =
      feedbacks.length > 0
        ? Number(
            (feedbacks.reduce((sum, current) => sum + current.rating, 0) / feedbacks.length).toFixed(
              2
            )
          )
        : 0;

    return res.json({
      subject,
      averageRating,
      count: feedbacks.length,
      feedbacks,
    });
  } catch {
    return res.status(500).json({ message: "Server error while fetching subject feedbacks" });
  }
};
