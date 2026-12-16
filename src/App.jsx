import { Navigate, Route, Routes } from 'react-router'
import { AuthProvider } from './auth/context/AuthProvider.jsx'
import { PublicLayout } from './public/layouts/PublicLayout.jsx'
import { HomePage } from './public/pages/HomePage.jsx'
import { ProductsPage } from './public/pages/ProductsPage.jsx'
import { FeaturedPage } from './public/pages/FeaturedPage.jsx'
import { OffersPage } from './public/pages/OffersPage.jsx'
import { LoginPage } from './auth/pages/LoginPage.jsx'
import { DashboardPage } from './private/pages/DashboardPage.jsx'
import { ProfilePage } from './private/pages/ProfilePage.jsx'
import { PrivateRoutes } from './routes/PrivateRoutes.jsx'
import { PublicRoutes } from './routes/PublicRoutes.jsx'

export const App = () => {
  return (
    // AuthProvider envuelve las rutas: guardianes y páginas leen la misma sesión
    <AuthProvider>
      <Routes>
        {/* Ruta de layout (sin path): todas las páginas comparten la barra */}
        <Route element={<PublicLayout />}>
          {/* === ZONA PÚBLICA === */}
          <Route path='/' element={<HomePage />} />

          {/* === RUTAS ANIDADAS bajo /productos === */}
          <Route path='productos' element={<ProductsPage />}>
            <Route index element={<FeaturedPage />} />
            <Route path='destacados' element={<FeaturedPage />} />
            <Route path='ofertas' element={<OffersPage />} />
          </Route>

          {/* === SOLO SIN SESIÓN === */}
          <Route element={<PublicRoutes />}>
            <Route path='login' element={<LoginPage />} />
          </Route>

          {/* === ZONA PRIVADA: con sesión y rol admin === */}
          <Route element={<PrivateRoutes requiredRole='admin' />}>
            <Route path='dashboard' element={<DashboardPage />} />
            <Route path='perfil' element={<ProfilePage />} />
          </Route>

          {/* Ruta comodín: redirige a Home si la URL no existe */}
          <Route path='*' element={<Navigate to='/' replace />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}
