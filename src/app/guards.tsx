import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useMe } from '@/features/auth/hooks'
import { Spinner } from '@/components/ui/Spinner'
import type { Role } from '@/types/api'

export function RequireAuth() {
  const { data: user, isLoading, isError } = useMe()
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper">
        <Spinner size="lg" />
      </div>
    )
  }

  if (isError || !user) {
    const redirectUrl = location.pathname + location.search
    return <Navigate to={`/login?redirect=${encodeURIComponent(redirectUrl)}`} replace />
  }

  return <Outlet />
}

interface RequireRoleProps {
  role: Role
}

export function RequireRole({ role }: RequireRoleProps) {
  const { data: user, isLoading } = useMe()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (user.role !== role) {
    const targetDashboard = user.role === 'requester' ? '/requester/dashboard' : '/vendor/dashboard'
    return <Navigate to={targetDashboard} replace />
  }

  return <Outlet />
}

export function GuestOnly() {
  const { data: user, isLoading } = useMe()
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper">
        <Spinner size="lg" />
      </div>
    )
  }

  if (user) {
    const searchParams = new URLSearchParams(location.search)
    const redirectParam = searchParams.get('redirect')

    if (redirectParam && redirectParam.startsWith('/')) {
      return <Navigate to={redirectParam} replace />
    }

    const defaultDashboard = user.role === 'requester' ? '/requester/dashboard' : '/vendor/dashboard'
    return <Navigate to={defaultDashboard} replace />
  }

  return <Outlet />
}
