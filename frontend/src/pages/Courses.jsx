import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Courses() {
  const [courses, setCourses] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/courses/')
      .then((response) => {
        setCourses(response.data)
      })
      .catch(() => {
        setError('Unable to load courses.')
      })
  }, [])

  return (
    <main>
      <h1>Available Courses</h1>

      {error && <p>{error}</p>}

      {courses.map((course) => (
        <div key={course.id}>
          <h2>{course.title}</h2>
          <p>{course.description}</p>
          <p>Price: {course.price}</p>
          <Link to={`/courses/${course.id}`}>View Details</Link>
        </div>
      ))}
    </main>
  )
}

export default Courses
