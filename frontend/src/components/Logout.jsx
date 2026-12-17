import { useNavigate } from 'react-router-dom'
import api from '../api/axiosInstance'

function Logout() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    const refreshToken = sessionStorage.getItem('refresh')

    try {
      if (refreshToken) {
        await api.post('accounts/logout/', {
          refresh: refreshToken,
        })
      }
    } catch (error) {
      console.error('Logout request failed:', error)
    } finally {
      sessionStorage.clear()
      navigate('/login')
    }
  }

  if (!sessionStorage.getItem('access')) {
    return null
  }

  return (
    <button onClick={handleLogout}>
      Logout
    </button>
  )
}

export default Logout
