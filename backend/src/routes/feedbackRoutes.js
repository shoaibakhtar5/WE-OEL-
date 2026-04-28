import express from "express";
import {
  getAllFeedbacks,
  getFeedbackBySubject,
  submitFeedback,
} from "../controllers/feedbackController.js";

const router = express.Router();

router.post("/feedback", submitFeedback);
router.get("/feedbacks", getAllFeedbacks);
router.get("/feedbacks/:subject", getFeedbackBySubject);

export default router;
