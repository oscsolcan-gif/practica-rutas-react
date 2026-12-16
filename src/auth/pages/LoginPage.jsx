import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

// Usuarios simulados: no hay contraseña ni servidor. Uno de cada rol para poder
// ver que las rutas privadas se protegen según el rol.
const ADMIN = { id: 1, name: 'Pepe', role: 'admin' }
const USUARIO = { id: 2, name: 'Ana', role: 'user' }

export const LoginPage = () => {
  const { login } = useAuth()
  const navigate = useNavigate()

  const entrar = (usuario, destino) => {
    login(usuario)
    // replace: «Atrás» no devuelve al login
    navigate(destino, { replace: true })
  }

  return (
    <div>
      <h2>Iniciar sesión</h2>
      <p>Sesión simulada: elige con qué rol entrar.</p>
      <button type='button' className='btn btn-primary me-2' onClick={() => entrar(ADMIN, '/dashboard')}>
        Entrar como Admin
      </button>
      <button type='button' className='btn btn-outline-secondary' onClick={() => entrar(USUARIO, '/')}>
        Entrar como Usuario
      </button>
    </div>
  )
}
