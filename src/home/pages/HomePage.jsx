import { Link } from 'react-router'

export const HomePage = () => {
  return (
    <div>
      <h2>Home</h2>
      <p>Página de inicio. Aquí empieza el recorrido por las rutas.</p>
      {/* Enlace estático con aspecto de botón: Link, no navigate() */}
      <Link to='/productos' className='btn btn-primary'>
        Ir a productos
      </Link>
    </div>
  )
}
