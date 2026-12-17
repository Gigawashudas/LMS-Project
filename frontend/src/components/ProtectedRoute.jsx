import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children, allowedRoles }) {
  const accessToken = sessionStorage.getItem('access')
  const userRole = sessionStorage.getItem('role')

  if (!accessToken) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute
