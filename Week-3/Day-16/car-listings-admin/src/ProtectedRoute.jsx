import { Navigate, Outlet } from 'react-router-dom'
import { useApp } from './AppContext.jsx'

function ProtectedRoute() {
  const { user } = useApp()

  if (!user) return <Navigate to="/login" replace />
  return <Outlet />
}

export default ProtectedRoute
