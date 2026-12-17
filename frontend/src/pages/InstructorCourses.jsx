import { useEffect, useState } from "react";
import axios from "axios";

function InstructorCourses() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("0");

  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [editingCourseId, setEditingCourseId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const accessToken = sessionStorage.getItem("access");

    axios
      .get("http://127.0.0.1:8000/api/courses/", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((response) => {
        setCourses(response.data);
      })
      .catch(() => {
        setError("Unable to load your courses.");
      });
  }, []);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/courses/categories/")
      .then((response) => {
        setCategories(response.data);
      })
      .catch(() => {
        setError("Unable to load categories.");
      });
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    const accessToken = sessionStorage.getItem("access");

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/courses/",
        {
          title,
          description,
          category: category ? Number(category) : null,
          price,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      setCourses((previousCourses) => [...previousCourses, response.data]);

      setMessage("Course created successfully.");
      setTitle("");
      setDescription("");
      setCategory("");
      setPrice("0");
    } catch (error) {
      setError(error.response?.data?.detail || "Unable to create course.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (course) => {
    setEditingCourseId(course.id);
    setEditTitle(course.title);
    setEditDescription(course.description);
  };

  const handleUpdate = async (event) => {
    event.preventDefault();

    const accessToken = sessionStorage.getItem("access");

    try {
      const response = await axios.patch(
        `http://127.0.0.1:8000/api/courses/${editingCourseId}/`,
        {
          title: editTitle,
          description: editDescription,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      setCourses((previousCourses) =>
        previousCourses.map((course) =>
          course.id === editingCourseId ? response.data : course,
        ),
      );

      setEditingCourseId(null);
      setMessage("Course updated successfully.");
    } catch (error) {
      setError("Unable to update course.");
    }
  };

  const handleDelete = async (courseId) => {
    const accessToken = sessionStorage.getItem("access");

    try {
      await axios.delete(`http://127.0.0.1:8000/api/courses/${courseId}/`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      setCourses((previousCourses) =>
        previousCourses.filter((course) => course.id !== courseId),
      );

      setMessage("Course deleted successfully.");
    } catch (error) {
      setError("Unable to delete course.");
    }
  };

  return (
    <main>
      <h1>Manage Courses</h1>

      <h2>Create a New Course</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Course Title</label>
          <input
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="category">Course Category</label>

          <select
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">Select a category</option>

            {categories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="price">Price</label>
          <input
            id="price"
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            required
          />
        </div>

        {message && <p>{message}</p>}
        {error && <p>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Course"}
        </button>
      </form>

      <h2>My Courses</h2>

      {courses.map((course) => (
        <div key={course.id}>
          {editingCourseId === course.id ? (
            <form onSubmit={handleUpdate}>
              <div>
                <label htmlFor="edit-title">Course Title</label>
                <input
                  id="edit-title"
                  value={editTitle}
                  onChange={(event) => setEditTitle(event.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="edit-description">Description</label>
                <textarea
                  id="edit-description"
                  value={editDescription}
                  onChange={(event) => setEditDescription(event.target.value)}
                  required
                />
              </div>

              <button type="submit">Save Changes</button>

              <button type="button" onClick={() => setEditingCourseId(null)}>
                Cancel
              </button>
            </form>
          ) : (
            <>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p>Price: {course.price}</p>

              <button onClick={() => handleEdit(course)}>Edit</button>

              <button onClick={() => handleDelete(course.id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </main>
  );
}

export default InstructorCourses;
