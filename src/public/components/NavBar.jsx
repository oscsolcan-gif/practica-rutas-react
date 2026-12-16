import { NavLink, useNavigate } from 'react-router'
import { useAuth } from '../../auth/hooks/useAuth.js'

export const NavBar = () => {
  const { user, isLoged, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  // «end» no hace falta salvo en «/»: evita que Home quede activo en todas las páginas.
  const getLinkClass = ({ isActive }) =>
    isActive ? 'nav-link active fw-bold text-primary' : 'nav-link'

  return (
    <nav>
      <ul className='nav nav-tabs'>
        {/* Enlaces Zona Pública */}
        <li className='nav-item'>
          <NavLink to='/' end className={getLinkClass}>
            Home
          </NavLink>
        </li>
        <li className='nav-item'>
          <NavLink to='/productos' className={getLinkClass}>
            Productos
          </NavLink>
        </li>

        {/* Enlaces Zona Privada: solo se ven con sesión y rol admin (tema 4.8).
            Es comodidad: quien protege es PrivateRoutes */}
        {isLoged && user?.role === 'admin' && (
          <>
            <li className='nav-item'>
              <NavLink to='/dashboard' className={getLinkClass}>
                Dashboard
              </NavLink>
            </li>
            <li className='nav-item'>
              <NavLink to='/perfil' className={getLinkClass}>
                Perfil
              </NavLink>
            </li>
          </>
        )}

        {/* Acceso: con sesión, quién ha entrado y Logout; sin ella, Login */}
        {isLoged ? (
          <li className='nav-item ms-auto d-flex align-items-center'>
            <span>{user?.name}</span>
            <button type='button' className='nav-link' onClick={handleLogout}>
              Logout
            </button>
          </li>
        ) : (
          <li className='nav-item ms-auto'>
            <NavLink to='/login' className={getLinkClass}>
              Login
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  )
}
