import { Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './layouts/AppLayout.jsx'
import { HomePage } from './home/pages/HomePage.jsx'
import { LoginPage } from './auth/pages/LoginPage.jsx'
import { ProductsPage } from './productos/pages/ProductsPage.jsx'
import { FeaturedPage } from './productos/pages/FeaturedPage.jsx'
import { OffersPage } from './productos/pages/OffersPage.jsx'
import { DashboardPage } from './private/pages/DashboardPage.jsx'
import { ProfilePage } from './private/pages/ProfilePage.jsx'

export const App = () => {
  return (
    <Routes>
      {/* Ruta de layout (sin path): todas las páginas comparten la barra y el contenedor */}
      <Route element={<AppLayout />}>
        {/* === ZONA PÚBLICA === */}
        <Route path='/' element={<HomePage />} />
        <Route path='login' element={<LoginPage />} />

        {/* === RUTAS ANIDADAS bajo /productos === */}
        <Route path='productos' element={<ProductsPage />}>
          <Route index element={<FeaturedPage />} />
          <Route path='destacados' element={<FeaturedPage />} />
          <Route path='ofertas' element={<OffersPage />} />
        </Route>

        {/* === ZONA PRIVADA (preparada; todavía sin proteger, la protección es el tema siguiente) === */}
        <Route path='dashboard' element={<DashboardPage />} />
        <Route path='perfil' element={<ProfilePage />} />

        {/* Ruta comodín: redirige a Home si la URL no existe */}
        <Route path='*' element={<Navigate to='/' replace />} />
      </Route>
    </Routes>
  )
}
