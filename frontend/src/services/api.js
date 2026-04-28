const API_BASE_URL = "http://localhost:5000";

const parseError = async (response) => {
  try {
    const payload = await response.json();
    if (Array.isArray(payload.errors) && payload.errors.length > 0) {
      return payload.errors.join(", ");
    }
    return payload.message || "Something went wrong";
  } catch {
    return "Something went wrong";
  }
};

export const submitFeedback = async (feedbackData) => {
  const response = await fetch(`${API_BASE_URL}/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(feedbackData),
  });

  if (!response.ok) {
    throw new Error(await parseError(response));
  }

  return response.json();
};

export const fetchFeedbacks = async (page = 1, limit = 5) => {
  const response = await fetch(`${API_BASE_URL}/feedbacks?page=${page}&limit=${limit}`);
  if (!response.ok) {
    throw new Error(await parseError(response));
  }
  return response.json();
};

export const fetchFeedbacksBySubject = async (subject) => {
  const response = await fetch(`${API_BASE_URL}/feedbacks/${encodeURIComponent(subject)}`);
  if (!response.ok) {
    throw new Error(await parseError(response));
  }
  return response.json();
};
