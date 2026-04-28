import { useState } from "react";
import { submitFeedback } from "../services/api";

const initialForm = {
  studentName: "",
  subject: "",
  rating: "",
  comments: "",
};

const FeedbackForm = ({ onSubmitSuccess }) => {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    if (!formData.studentName.trim()) return "Student name is required";
    if (!formData.subject.trim()) return "Subject is required";

    const numericRating = Number(formData.rating);
    if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
      return "Rating must be an integer between 1 and 5";
    }
    return "";
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitFeedback({
        studentName: formData.studentName.trim(),
        subject: formData.subject.trim(),
        rating: Number(formData.rating),
        comments: formData.comments.trim(),
      });
      setSuccess("Feedback submitted successfully");
      setFormData(initialForm);
      onSubmitSuccess();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStarSelect = (value) => {
    setFormData((prev) => ({ ...prev, rating: String(value) }));
  };

  return (
    <section>
      <form onSubmit={handleSubmit} className="feedback-form">
        <label>
          Student Name
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </label>

        <label>
          Subject
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="e.g. Database Systems"
          />
        </label>

        <label>
          Rating
          <div className="star-row" role="radiogroup" aria-label="Select rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={`star-btn ${Number(formData.rating) >= star ? "active" : ""}`}
                onClick={() => handleStarSelect(star)}
                aria-label={`${star} star`}
              >
                ★
              </button>
            ))}
            <span className="star-value">{formData.rating || "0"}/5</span>
          </div>
        </label>

        <label>
          Comments (Optional)
          <textarea
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            placeholder="Write comments"
            rows={4}
          />
        </label>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>

      {error && <p className="message error">{error}</p>}
      {success && <p className="message success">{success}</p>}
    </section>
  );
};

export default FeedbackForm;
