import { Navigate, useLocation } from 'react-router-dom'
import useAuthStore from '@/store/authStore'
import { ROUTES } from '@/router/routes'
import { PageLoader } from './LoadingSpinner'

export default function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user, isLoading } = useAuthStore()
  const location = useLocation()

  if (isLoading) {
    return <PageLoader />
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
  }

  if (roles && !roles.includes(user?.role)) {
    return <Navigate to={ROUTES.DASHBOARD} replace />
  }

  return children
}
