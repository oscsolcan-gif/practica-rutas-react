import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../auth/hooks/useAuth.js'

// Solo sin sesión (tema 4.8): quien ya ha entrado no vuelve a ver el login.
export const PublicRoutes = () => {
  const { isLoged } = useAuth()

  return !isLoged ? <Outlet /> : <Navigate replace to='/dashboard' />
}
