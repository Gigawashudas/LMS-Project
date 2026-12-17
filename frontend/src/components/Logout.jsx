import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Logout() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    const accessToken = sessionStorage.getItem('access')
    const refreshToken = sessionStorage.getItem('refresh')

    try {
      if (accessToken && refreshToken) {
        await axios.post(
          'http://127.0.0.1:8000/api/accounts/logout/',
          {
            refresh: refreshToken,
          },
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        )
      }
    } catch (error) {
      console.error('Logout request failed.')
    } finally {
      sessionStorage.removeItem('access')
      sessionStorage.removeItem('refresh')
      navigate('/login')
    }
  }

  return (
    <button onClick={handleLogout}>
      Logout
    </button>
  )
}

export default Logout
