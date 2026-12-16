import { useState } from 'react'
import { AuthContext } from './AuthContext.js'

// Lee lo guardado en el navegador. Si no hay nada o está roto, no hay usuario.
const leerUsuario = () => {
  try {
    return JSON.parse(localStorage.getItem('user')) || null
  } catch {
    return null
  }
}

export const AuthProvider = ({ children }) => {

  // Se pasa la función (sin paréntesis): React solo la usa en el primer pintado
  const [user, setUser] = useState(leerUsuario)
  const [isLoged, setIsLoged] = useState(() => leerUsuario() !== null)

  // Los cambios de estado y del almacenamiento viven juntos, aquí
  const login = (userData) => {
    // Si el servidor no devuelve usuario (false, null...), no se entra
    if (!userData) return
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    setIsLoged(true)
  }

  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
    setIsLoged(false)
  }

  return (
    <AuthContext.Provider value={{ user, isLoged, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
