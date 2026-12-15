import { useProductos } from '../hooks/useProductos.js'

export const ListaProductos = ({ categoria, titulo }) => {
  const { productos, error, cargando, reintentar } = useProductos(categoria)

  if (cargando) {
    return <p>Cargando {titulo.toLowerCase()}…</p>
  }

  if (error) {
    return (
      <div>
        <p className='text-danger'>{error}</p>
        <button type='button' className='btn btn-outline-secondary btn-sm' onClick={reintentar}>
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <div>
      <h3 className='h5'>{titulo}</h3>
      <ul className='list-group'>
        {productos.map((producto) => (
          <li key={producto.id} className='list-group-item d-flex justify-content-between'>
            <span>{producto.nombre}</span>
            <span>{producto.precio.toFixed(2)} €</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
