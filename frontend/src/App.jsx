import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import AdminAuth from "./components/AdminAuth";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import { fetchFeedbacks, fetchFeedbacksBySubject } from "./services/api";

const PAGE_LIMIT = 5;

const App = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [averageRating, setAverageRating] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  const loadAllFeedbacks = async (activePage = page) => {
    setIsLoading(true);
    setError("");
    try {
      const data = await fetchFeedbacks(activePage, PAGE_LIMIT);
      setFeedbacks(data.feedbacks);
      setTotalPages(data.pagination.totalPages || 1);
      setAverageRating(null);
    } catch (fetchError) {
      setError(fetchError.message);
    } finally {
      setIsLoading(false);
    }
  };

  const loadSubjectFeedbacks = async (subject) => {
    setIsLoading(true);
    setError("");
    try {
      const data = await fetchFeedbacksBySubject(subject);
      setFeedbacks(data.feedbacks);
      setAverageRating(data.averageRating);
      setTotalPages(1);
    } catch (fetchError) {
      setError(fetchError.message);
      setFeedbacks([]);
      setAverageRating(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isAdminAuthenticated) return;
    if (selectedSubject.trim()) {
      loadSubjectFeedbacks(selectedSubject.trim());
    } else {
      loadAllFeedbacks(page);
    }
  }, [page, selectedSubject, isAdminAuthenticated]);

  const uniqueSubjects = useMemo(() => {
    const values = feedbacks.map((item) => item.subject).filter(Boolean);
    return [...new Set(values)];
  }, [feedbacks]);

  const handleFeedbackSubmitted = async () => {
    if (!isAdminAuthenticated) return;
    if (selectedSubject.trim()) {
      await loadSubjectFeedbacks(selectedSubject.trim());
      return;
    }
    await loadAllFeedbacks(1);
    setPage(1);
  };

  const handleSubjectChange = (event) => {
    setPage(1);
    setSelectedSubject(event.target.value);
  };

  return (
    <main className="container">
      <header className="top-header">
        <div>
          <h1>Student Feedback Management System</h1>
          <p>Submit feedback and review subject-wise insights.</p>
        </div>
        <nav className="top-nav">
          <Link to="/">Student Page</Link>
          <Link to="/admin">Admin Page</Link>
        </nav>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <section className="panel">
              <h2>Student Feedback Form</h2>
              <p className="page-note">Students can submit their feedback using the form below.</p>
              <FeedbackForm onSubmitSuccess={handleFeedbackSubmitted} />
            </section>
          }
        />

        <Route
          path="/admin"
          element={
            <>
              <section className="panel">
                <h2>Admin Controls</h2>
                <AdminAuth
                  isAdminAuthenticated={isAdminAuthenticated}
                  onLoginSuccess={() => setIsAdminAuthenticated(true)}
                  onLogout={() => setIsAdminAuthenticated(false)}
                />

                {isAdminAuthenticated && (
                  <label className="subject-filter">
                    Filter by Subject
                    <input
                      type="text"
                      list="subjects"
                      value={selectedSubject}
                      onChange={handleSubjectChange}
                      placeholder="Type subject name or leave empty"
                    />
                    <datalist id="subjects">
                      {uniqueSubjects.map((subject) => (
                        <option value={subject} key={subject} />
                      ))}
                    </datalist>
                  </label>
                )}
              </section>

              {isAdminAuthenticated ? (
                <FeedbackList
                  feedbacks={feedbacks}
                  isLoading={isLoading}
                  error={error}
                  page={page}
                  totalPages={totalPages}
                  onPrevPage={() => setPage((prev) => Math.max(prev - 1, 1))}
                  onNextPage={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                  averageRating={averageRating}
                  selectedSubject={selectedSubject}
                />
              ) : (
                <section className="panel">
                  <p className="message error">Admin login is required to view the feedback list.</p>
                </section>
              )}
            </>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
};

export default App;
