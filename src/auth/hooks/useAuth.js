import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext.js'

// Custom hook recomendado en el tema 4.7: un solo import y un error claro
// si alguien lo usa fuera de <AuthProvider>.
export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de un AuthProvider')
  }

  return context
}
