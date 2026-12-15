# practica-rutas-react

Práctica de rutas con React Router (Bootcamp Full Stack): zona pública, rutas anidadas y zona privada.

## Qué incluye
- `BrowserRouter` en `main.jsx` y las rutas en `App.jsx`.
- Layout compartido (`AppLayout`) con barra de navegación (`NavLink`) y `<Outlet />`.
- Rutas anidadas bajo `/productos` (`index`, `destacados`, `ofertas`); los productos salen de `public/productos.json` con el hook `useProductos`.
- Zona privada (`/dashboard`, `/perfil`) preparada pero **sin proteger todavía**, como pide la entrega del 15 de diciembre; la protección es el tema siguiente.
- Comodín `*` que redirige a Home.

## Cómo arrancar
```
pnpm install
pnpm dev
```
Otros comandos: `pnpm lint`, `pnpm build`.
