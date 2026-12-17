import { useEffect, useState } from 'react'
import axios from 'axios'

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

    axios.get('http://127.0.0.1:8000/api/accounts/profile/', {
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
      const response = await axios.patch(
        'http://127.0.0.1:8000/api/accounts/profile/',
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
