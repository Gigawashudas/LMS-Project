
import { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')
    setLoading(true)

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/api/accounts/forgot-password/',
        { email }
      )

      setMessage(response.data.message)
    } catch (error) {
      setError('Unable to process your request. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <h1>Forgot Password</h1>
      <p>Enter your email to receive a password reset link.</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        {message && <p>{message}</p>}
        {error && <p>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>

      <p>
        <Link to="/login">Back to Login</Link>
      </p>
    </main>
  )
}

export default ForgotPassword
