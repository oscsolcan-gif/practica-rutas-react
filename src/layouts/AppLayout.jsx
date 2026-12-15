import { Outlet } from 'react-router'
import { NavBar } from '../common/components/NavBar.jsx'

// Layout compartido: la barra arriba y, debajo, la página que toque (Outlet).
export const AppLayout = ({ sesion, onLogout }) => {
  return (
    <div className='container pt-3'>
      <p className='h1'>Rutas con React Router</p>
      <NavBar sesion={sesion} onLogout={onLogout} />
      <hr />
      <main className='pb-5'>
        <Outlet />
      </main>
    </div>
  )
}
