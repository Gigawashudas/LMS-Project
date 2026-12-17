import { useEffect, useState } from "react";
import axios from "axios";

function MyEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const accessToken = sessionStorage.getItem("access");

    axios
      .get("http://127.0.0.1:8000/api/courses/my-enrollments/", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((response) => {
        setEnrollments(response.data);
      })
      .catch((error) => {
        setError(
          error.response?.data?.detail ||
            "Unable to load your enrolled courses.",
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main>
      <h1>My Enrolled Courses</h1>

      {loading && <p>Loading your courses...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && enrollments.length === 0 && (
        <p>You have not enrolled in any courses yet.</p>
      )}

      {enrollments.map((enrollment) => (
        <div key={enrollment.id}>
          <h2>{enrollment.course_title}</h2>
          <p>Enrollment ID: {enrollment.id}</p>
          <p>
            Enrolled on: {new Date(enrollment.enrolled_at).toLocaleDateString()}
          </p>
        </div>
      ))}
    </main>
  );
}

export default MyEnrollments;
