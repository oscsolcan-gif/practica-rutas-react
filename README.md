# practica-rutas-react

Práctica de rutas con React Router (Bootcamp Full Stack): zona pública, rutas anidadas y zona privada.

## Qué incluye
- `BrowserRouter` en `main.jsx` y las rutas en `App.jsx`.
- Layout compartido (`AppLayout`) con barra de navegación (`NavLink`) y `<Outlet />`.
- Rutas anidadas bajo `/productos` (`index`, `destacados`, `ofertas`); los productos salen de `public/productos.json` con el hook `useProductos`.
- Zona privada (`/dashboard`, `/perfil`) protegida por `PrivateLayout` con `navigate(..., { replace: true })`.
- Comodín `*` que redirige a Home.
- La sesión es **simulada** (solo el correo en localStorage): sirve para practicar rutas, no protege datos reales.

## Cómo arrancar
```
pnpm install
pnpm dev
```
Otros comandos: `pnpm lint`, `pnpm build`.
