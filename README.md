# practica-rutas-react

Práctica «Rutas y Contexto» (Bootcamp Full Stack): navegación entre páginas, contexto de autenticación y protección de rutas según el rol.

## Rutas
| Ruta | Quién entra |
|---|---|
| `/` | cualquiera |
| `/productos`, `/productos/destacados`, `/productos/ofertas` (anidadas) | cualquiera |
| `/login` | solo sin sesión |
| `/dashboard`, `/perfil` | sesión con rol `admin` |
| cualquier otra | redirige a `/` |

## Cómo está montado
- `App.jsx`: `AuthProvider` y todas las rutas, con un layout común (`NavBar` + `<Outlet />`).
- Contexto: `auth/context/AuthContext.js` y `AuthProvider.jsx` (`user`, `isLoged`, `login`, `logout`); se lee con el hook `useAuth`.
- Guardianes: `routes/PrivateRoutes.jsx` (`requiredRole`) y `routes/PublicRoutes.jsx`.
- La sesión se guarda en `localStorage`: se mantiene al recargar.
- Productos: `public/productos.json` con el hook `useProductos`.

## Cómo probar la protección
1. Sin sesión, abrir `/dashboard`: lleva a `/login`.
2. «Entrar como Usuario» y abrir `/dashboard`: lleva a `/`; en el menú no hay zona privada.
3. Logout y «Entrar como Admin»: aparecen Dashboard y Perfil.

## Diferencia con el ejemplo de clase
Con sesión pero sin el rol se redirige a `/` y no a `/login`: desde `/login`, `PublicRoutes` devolvería a `/dashboard` y las redirecciones no acabarían nunca.

## Límite
La sesión es simulada (sin contraseña ni servidor). Proteger rutas en el navegador ordena la pantalla, no protege datos: eso lo tiene que hacer la API.

## Cómo arrancar
```
pnpm install
pnpm dev
```
Otros comandos: `pnpm lint`, `pnpm build`.
