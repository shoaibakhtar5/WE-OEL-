const FeedbackList = ({
  feedbacks,
  isLoading,
  error,
  page,
  totalPages,
  onPrevPage,
  onNextPage,
  averageRating,
  selectedSubject,
}) => {
  return (
    <section className="panel">
      <h2>Admin Feedback View</h2>

      {selectedSubject && (
        <p className="average-rating">
          Average rating for <strong>{selectedSubject}</strong>:{" "}
          <strong>{averageRating?.toFixed(2) ?? "0.00"}</strong>
        </p>
      )}

      {isLoading && <p>Loading feedbacks...</p>}
      {error && <p className="message error">{error}</p>}

      {!isLoading && !error && feedbacks.length === 0 && <p>No feedback found.</p>}

      {!isLoading && !error && feedbacks.length > 0 && (
        <>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Subject</th>
                  <th>Rating</th>
                  <th>Comments</th>
                </tr>
              </thead>
              <tbody>
                {feedbacks.map((feedback) => (
                  <tr key={feedback._id}>
                    <td>{feedback.studentName}</td>
                    <td>{feedback.subject}</td>
                    <td>{feedback.rating}</td>
                    <td>{feedback.comments || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!selectedSubject && (
            <div className="pagination">
              <button onClick={onPrevPage} disabled={page <= 1}>
                Previous
              </button>
              <span>
                Page {page} of {totalPages}
              </span>
              <button onClick={onNextPage} disabled={page >= totalPages}>
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default FeedbackList;
