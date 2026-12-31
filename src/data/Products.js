import lista from './productos.json'

export const productos = lista.map((p) => ({
  ...p,
  imagen: import.meta.env.BASE_URL + p.imagen,
}))
