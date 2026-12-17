import { useEffect, useState } from 'react'
import api from '../api/axiosInstance'

function Profile() {
  const [profile, setProfile] = useState({
    username: '',
    email: '',
    first_name: '',
    last_name: '',
    role: '',
    phone: '',
    bio: '',
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const accessToken = sessionStorage.getItem('access')

    api.get('accounts/profile/', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })
      .then((response) => {
        setProfile(response.data)
      })
      .catch(() => {
        setError('Unable to load profile.')
      })
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setProfile((previousProfile) => ({
      ...previousProfile,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')
    setLoading(true)

    const accessToken = sessionStorage.getItem('access')

    try {
      const response = await api.patch(
        'accounts/profile/',
        {
          email: profile.email,
          first_name: profile.first_name,
          last_name: profile.last_name,
          phone: profile.phone,
          bio: profile.bio,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )

      setProfile(response.data)
      setMessage('Profile updated successfully.')
    } catch (error) {
      setError('Unable to update profile. Please check your information.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <h1>My Profile</h1>

      {profile.role === 'ADMIN' && (
        <section className="profile-stats">
          <h2>Admin Statistics</h2>
          <p>Total Users: {profile.admin_total_users ?? 0}</p>
          <p>Total Courses: {profile.admin_total_courses ?? 0}</p>
        </section>
      )}

      {profile.role === 'INSTRUCTOR' && (
        <section className="profile-stats">
          <h2>Instructor Statistics</h2>
          <p>My Courses: {profile.instructor_course_count ?? 0}</p>
        </section>
      )}

      {profile.role === 'STUDENT' && (
        <section className="profile-stats">
          <h2>Student Statistics</h2>
          <p>Enrolled Courses: {profile.student_enrollment_count ?? 0}</p>
        </section>
      )}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Username</label>
          <input value={profile.username} readOnly />
        </div>

        <div>
          <label>Role</label>
          <input value={profile.role} readOnly />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={profile.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="first_name">First Name</label>
          <input
            id="first_name"
            name="first_name"
            value={profile.first_name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="last_name">Last Name</label>
          <input
            id="last_name"
            name="last_name"
            value={profile.last_name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="bio">Bio</label>
          <textarea
            id="bio"
            name="bio"
            value={profile.bio}
            onChange={handleChange}
          />
        </div>

        {message && <p>{message}</p>}
        {error && <p>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Updating...' : 'Update Profile'}
        </button>
      </form>
    </main>
  )
}

export default Profile
