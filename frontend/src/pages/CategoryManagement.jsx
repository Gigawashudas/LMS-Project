import { useEffect, useState } from "react";
import axios from "axios";

function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const accessToken = sessionStorage.getItem("access");

  const headers = {
    Authorization: `Bearer ${accessToken}`,
  };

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

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/courses/categories/",
        { name, description },
        { headers },
      );

      setCategories((previous) => [...previous, response.data]);
      setName("");
      setDescription("");
      setMessage("Category created successfully.");
    } catch (error) {
      setError(error.response?.data?.name?.[0] || "Unable to create category.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setEditName(category.name);
    setEditDescription(category.description);
    setMessage("");
    setError("");
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await axios.patch(
        `http://127.0.0.1:8000/api/courses/categories/${editingId}/`,
        {
          name: editName,
          description: editDescription,
        },
        { headers },
      );

      setCategories((previous) =>
        previous.map((item) => (item.id === editingId ? response.data : item)),
      );

      setEditingId(null);
      setMessage("Category updated successfully.");
    } catch (error) {
      setError(error.response?.data?.name?.[0] || "Unable to update category.");
    }
  };

  const handleDelete = async (categoryId) => {
    setMessage("");
    setError("");

    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/courses/categories/${categoryId}/`,
        { headers },
      );

      setCategories((previous) =>
        previous.filter((item) => item.id !== categoryId),
      );

      setMessage("Category deleted successfully.");
    } catch (error) {
      setError("Unable to delete category.");
    }
  };

  return (
    <main>
      <h1>Category Management</h1>

      <h2>Create Category</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="category-name">Category Name</label>
          <input
            id="category-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="category-description">Description</label>
          <textarea
            id="category-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Category"}
        </button>
      </form>

      {message && <p>{message}</p>}
      {error && <p>{error}</p>}

      <h2>Available Categories</h2>

      {categories.map((category) => (
        <div key={category.id}>
          {editingId === category.id ? (
            <form onSubmit={handleUpdate}>
              <div>
                <label htmlFor="edit-category-name">Category Name</label>
                <input
                  id="edit-category-name"
                  value={editName}
                  onChange={(event) => setEditName(event.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="edit-category-description">Description</label>
                <textarea
                  id="edit-category-description"
                  value={editDescription}
                  onChange={(event) => setEditDescription(event.target.value)}
                />
              </div>

              <button type="submit">Save Changes</button>

              <button type="button" onClick={() => setEditingId(null)}>
                Cancel
              </button>
            </form>
          ) : (
            <>
              <h3>{category.name}</h3>
              <p>{category.description}</p>

              <button onClick={() => handleEdit(category)}>Edit</button>

              <button onClick={() => handleDelete(category.id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </main>
  );
}

export default CategoryManagement;
