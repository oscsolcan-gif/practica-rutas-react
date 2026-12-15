import { NavLink, useNavigate } from 'react-router'

export const NavBar = ({ sesion, onLogout }) => {
  const navigate = useNavigate()

  const getLinkClass = ({ isActive }) =>
    isActive ? 'nav-link active fw-bold text-primary' : 'nav-link'

  // Hay una acción antes de navegar (cerrar la sesión): aquí va navigate(), no un Link.
  const handleLogout = () => {
    onLogout()
    navigate('/')
  }

  return (
    <nav>
      <ul className='nav nav-tabs'>
        {/* Zona pública. «end» evita que «/» quede activo en todas las páginas */}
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

        {/* Zona privada */}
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

        {/* Acceso */}
        <li className='nav-item ms-auto'>
          {sesion ? (
            <button type='button' className='btn btn-link nav-link' onClick={handleLogout}>
              Cerrar sesión ({sesion})
            </button>
          ) : (
            <NavLink to='/login' className={getLinkClass}>
              Login
            </NavLink>
          )}
        </li>
      </ul>
    </nav>
  )
}
