import { useEffect, useState } from 'react'
import { buscarProductos } from '../../servicios/productos.js'

// Custom hook: pide los productos de una categoría (mismo patrón que useFotos de la galería).
export const useProductos = (categoria) => {
  // Cada «reintentar» cambia el intento y fuerza una petición nueva.
  const [intento, setIntento] = useState(0)
  // Lo último que ha contestado el servicio, y a qué petición contestaba.
  const [resultado, setResultado] = useState({ clave: null, productos: [], error: '' })

  const clave = `${categoria}-${intento}`
  // Se está cargando si la respuesta guardada no es la de la petición actual.
  const cargando = resultado.clave !== clave

  useEffect(() => {
    // Si llega otra petición antes de que esta conteste, su respuesta se ignora.
    let vigente = true

    const cargarProductos = async () => {
      try {
        const productos = await buscarProductos(categoria)
        if (vigente) {
          setResultado({ clave, productos, error: '' })
        }
      } catch (fallo) {
        console.error(fallo)
        if (vigente) {
          setResultado({ clave, productos: [], error: fallo.message })
        }
      }
    }

    cargarProductos()

    return () => {
      vigente = false
    }
  }, [categoria, clave])

  const reintentar = () => setIntento((previo) => previo + 1)

  return { productos: resultado.productos, error: resultado.error, cargando, reintentar }
}
