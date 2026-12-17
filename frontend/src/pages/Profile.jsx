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
    avatar: null,
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState('')

  useEffect(() => {
    api.get('accounts/profile/')
      .then((response) => {
        setProfile(response.data)
        setAvatarPreview(response.data.avatar || '')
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

  const handleAvatarChange = (event) => {
    const file = event.target.files[0]

    if (file) {
      setProfile((previousProfile) => ({
        ...previousProfile,
        avatar: file,
      }))
      setAvatarPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')
    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('email', profile.email)
      formData.append('first_name', profile.first_name)
      formData.append('last_name', profile.last_name)
      formData.append('phone', profile.phone)
      formData.append('bio', profile.bio)

      if (profile.avatar instanceof File) {
        formData.append('avatar', profile.avatar)
      }

      const response = await api.patch(
        'accounts/profile/',
        formData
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
          <label htmlFor="avatar">Profile Picture</label>
          {avatarPreview && (
            <div>
              <img
                src={avatarPreview}
                alt="Profile"
                width="120"
                height="120"
                style={{ objectFit: 'cover', borderRadius: '50%' }}
              />
            </div>
          )}
          <input
            id="avatar"
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
          />
        </div>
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
