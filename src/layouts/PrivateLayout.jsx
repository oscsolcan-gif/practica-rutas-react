import { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router'

// Guarda de la zona privada. Es comodidad de pantalla, no seguridad:
// los datos de verdad los protege el servidor (aquí no hay servidor).
export const PrivateLayout = ({ sesion }) => {
  const navigate = useNavigate()

  useEffect(() => {
    // Sin sesión: a Home, sustituyendo la entrada para que «Atrás» no vuelva aquí.
    if (!sesion) {
      navigate('/', { replace: true })
    }
  }, [sesion, navigate])

  // Mientras no haya sesión no se pinta nada de la zona privada.
  if (!sesion) {
    return null
  }

  return <Outlet />
}
