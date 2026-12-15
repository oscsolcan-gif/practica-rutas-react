import { useState } from 'react'

const CLAVE = 'sesion-rutas'

// Sesión SIMULADA para practicar rutas privadas. Guarda solo el correo en localStorage.
// No hay contraseña ni servidor: no sirve para proteger datos reales.
export const useSesion = () => {
  const [sesion, setSesion] = useState(() => localStorage.getItem(CLAVE))

  const iniciarSesion = (email) => {
    localStorage.setItem(CLAVE, email)
    setSesion(email)
  }

  const cerrarSesion = () => {
    localStorage.removeItem(CLAVE)
    setSesion(null)
  }

  return { sesion, iniciarSesion, cerrarSesion }
}
