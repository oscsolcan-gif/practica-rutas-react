import { Link } from 'react-router'
import { useAuth } from '../../auth/hooks/useAuth.js'

export const HomePage = () => {
  const { user } = useAuth()

  return (
    <div>
      <h2>Home</h2>
      {user ? (
        <p>Hola, {user.name} ({user.role})</p>
      ) : (
        <p>No hay ningún usuario autenticado.</p>
      )}
      <p>Página de inicio. Aquí empieza el recorrido por las rutas.</p>
      {/* Enlace estático con aspecto de botón: Link, no navigate() */}
      <Link to='/productos' className='btn btn-primary'>
        Ir a productos
      </Link>
    </div>
  )
}
