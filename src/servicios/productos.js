// Los productos salen de un JSON de prueba servido con la propia aplicación (sin API, sin claves).
export const buscarProductos = async (categoria) => {
  let respuesta

  try {
    respuesta = await fetch('/productos.json')
  } catch {
    throw new Error('No hay conexión. Revisa la red y vuelve a intentarlo.')
  }

  const datos = await respuesta.json().catch(() => null)

  if (!respuesta.ok || !Array.isArray(datos)) {
    throw new Error('No se han podido cargar los productos.')
  }

  return datos.filter((producto) => producto.categoria === categoria)
}
