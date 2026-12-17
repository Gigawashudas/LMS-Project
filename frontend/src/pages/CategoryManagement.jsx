import { useEffect, useState } from 'react'
import axios from 'axios'

function CategoryManagement() {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const accessToken = sessionStorage.getItem('access')

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/courses/categories/')
      .then((response) => {
        setCategories(response.data)
      })
      .catch(() => {
        setError('Unable to load categories.')
      })
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')
    setLoading(true)

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/api/courses/categories/',
        {
          name,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )

      setCategories((previousCategories) => [
        ...previousCategories,
        response.data,
      ])

      setName('')
      setDescription('')
      setMessage('Category created successfully.')
    } catch (error) {
      setError(
        error.response?.data?.name?.[0] ||
        'Unable to create category.'
      )
    } finally {
      setLoading(false)
    }
  }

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

        {message && <p>{message}</p>}
        {error && <p>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Category'}
        </button>
      </form>

      <h2>Available Categories</h2>

      {categories.map((category) => (
        <div key={category.id}>
          <h3>{category.name}</h3>
          <p>{category.description}</p>
        </div>
      ))}
    </main>
  )
}

export default CategoryManagement
