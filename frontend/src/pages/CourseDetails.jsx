import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axiosInstance";

function CourseDetails() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");

  const [message, setMessage] = useState("");
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    axios;
    api
      .get(`courses/${id}/`)
      .then((response) => {
        setCourse(response.data);
      })
      .catch(() => {
        setError("Unable to load course details.");
      });
  }, [id]);

  const handleEnroll = async () => {
    setMessage("");
    setError("");
    setEnrolling(true);

    const accessToken = sessionStorage.getItem("access");

    try {
      const response = api.post("courses/enroll/", { course: id });

      setMessage("Successfully enrolled in this course.");
    } catch (error) {
      setError(
        error.response?.data?.detail || "Unable to enroll in this course.",
      );
    } finally {
      setEnrolling(false);
    }
  };

  if (error) {
    return (
      <main>
        <p>{error}</p>
      </main>
    );
  }

  if (!course) {
    return (
      <main>
        <p>Loading course details...</p>
      </main>
    );
  }

  return (
    <main>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <p>Price: {course.price}</p>
      <p>Category: {course.category}</p>
      <p>Instructor: {course.instructor}</p>
      {message && <p>{message}</p>}

      <button onClick={handleEnroll} disabled={enrolling}>
        {enrolling ? "Enrolling..." : "Enroll in Course"}
      </button>
    </main>
  );
}

export default CourseDetails;
