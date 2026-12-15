import { Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './layouts/AppLayout.jsx'
import { PrivateLayout } from './layouts/PrivateLayout.jsx'
import { useSesion } from './auth/hooks/useSesion.js'
import { HomePage } from './home/pages/HomePage.jsx'
import { LoginPage } from './auth/pages/LoginPage.jsx'
import { ProductsPage } from './productos/pages/ProductsPage.jsx'
import { FeaturedPage } from './productos/pages/FeaturedPage.jsx'
import { OffersPage } from './productos/pages/OffersPage.jsx'
import { DashboardPage } from './private/pages/DashboardPage.jsx'
import { ProfilePage } from './private/pages/ProfilePage.jsx'

export const App = () => {
  // La sesión vive aquí para que la vean la barra, el login y la zona privada.
  const { sesion, iniciarSesion, cerrarSesion } = useSesion()

  return (
    <Routes>
      {/* Ruta de layout (sin path): todas las páginas comparten la barra y el contenedor */}
      <Route element={<AppLayout sesion={sesion} onLogout={cerrarSesion} />}>
        {/* === ZONA PÚBLICA === */}
        <Route path='/' element={<HomePage />} />
        <Route path='login' element={<LoginPage onLogin={iniciarSesion} />} />

        {/* === RUTAS ANIDADAS bajo /productos === */}
        <Route path='productos' element={<ProductsPage />}>
          <Route index element={<FeaturedPage />} />
          <Route path='destacados' element={<FeaturedPage />} />
          <Route path='ofertas' element={<OffersPage />} />
        </Route>

        {/* === ZONA PRIVADA: PrivateLayout deja pasar solo con sesión === */}
        <Route element={<PrivateLayout sesion={sesion} />}>
          <Route path='dashboard' element={<DashboardPage sesion={sesion} />} />
          <Route path='perfil' element={<ProfilePage sesion={sesion} />} />
        </Route>

        {/* Ruta comodín: redirige a Home si la URL no existe */}
        <Route path='*' element={<Navigate to='/' replace />} />
      </Route>
    </Routes>
  )
}
