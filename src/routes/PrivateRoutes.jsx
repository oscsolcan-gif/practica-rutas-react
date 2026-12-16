import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../auth/hooks/useAuth.js'

// Guardián de la zona privada (tema 4.8): o pinta las rutas hijas o redirige.
export const PrivateRoutes = ({ requiredRole }) => {
  const { user, isLoged } = useAuth()

  // Sin sesión: al login
  if (!isLoged) return <Navigate replace to='/login' />

  // Con sesión pero sin el rol: a Home. Si fuera al login, PublicRoutes lo
  // devolvería al dashboard y las dos redirecciones se perseguirían sin fin.
  return user?.role === requiredRole ? <Outlet /> : <Navigate replace to='/' />
}
