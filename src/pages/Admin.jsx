import { useState } from 'react'

const CATEGORIAS = {
  vitaminas: 'Vitaminas y suplementos',
  'cuidado-personal': 'Cuidado personal',
  'equipo-medico': 'Equipo médico',
  bebes: 'Bebés',
  otc: 'Medicamentos OTC',
  genericos: 'Genéricos',
}

const aBase64 = (texto) =>
  btoa(String.fromCharCode(...new TextEncoder().encode(texto)))
const deBase64 = (b64) =>
  new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), (c) => c.charCodeAt(0)))

async function reducir(archivo) {
  const img = await createImageBitmap(archivo)
  const escala = Math.min(1, 1000 / Math.max(img.width, img.height))
  const lienzo = document.createElement('canvas')
  lienzo.width = img.width * escala
  lienzo.height = img.height * escala
  lienzo.getContext('2d').drawImage(img, 0, 0, lienzo.width, lienzo.height)
  const url = lienzo.toDataURL('image/webp', 0.85)
  return { datos: url.split(',')[1], ext: url.startsWith('data:image/webp') ? 'webp' : 'png' }
}

export default function Admin() {
  const [estado, setEstado] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [acceso, setAcceso] = useState({ repo: '', token: '' })
  const [lista, setLista] = useState(null)
  const [editando, setEditando] = useState(null)

  async function pedir(ruta, cuerpo, method = cuerpo ? 'PUT' : 'GET') {
    const r = await fetch(`https://api.github.com/repos/${acceso.repo.trim()}/contents/${ruta}`, {
      method,
      cache: 'no-store',
      headers: { Authorization: `Bearer ${acceso.token.trim()}` },
      body: cuerpo && JSON.stringify(cuerpo),
    })
    if (!r.ok) throw new Error(`GitHub respondió ${r.status}. Revisa el repositorio y el token.`)
    return r.json()
  }

  async function leer() {
    const archivo = await pedir('src/data/productos.json')
    return { sha: archivo.sha, productos: JSON.parse(deBase64(archivo.content)) }
  }

  async function guardar(productos, sha, message) {
    await pedir('src/data/productos.json', {
      message,
      sha,
      content: aBase64(JSON.stringify(productos, null, 2)),
    })
    setLista(productos)
  }

  async function borrarImagen(ruta) {
    const { sha } = await pedir(`public/${ruta}`)
    await pedir(`public/${ruta}`, { message: `Borrar ${ruta}`, sha }, 'DELETE')
  }

  async function ejecutar(tarea, aviso) {
    setOcupado(true)
    setEstado('Un momento…')
    try {
      await tarea()
      setEstado(aviso)
    } catch (error) {
      setEstado(error.message)
    }
    setOcupado(false)
  }

  const cargar = (e) => {
    e.preventDefault()
    ejecutar(async () => setLista((await leer()).productos), '')
  }

  function publicar(e) {
    e.preventDefault()
    const formulario = e.target
    const f = Object.fromEntries(new FormData(formulario))
    ejecutar(async () => {
      const id = editando?.id ?? Date.now()
      let imagen = editando?.imagen
      if (f.imagen.size) {
        const { datos, ext } = await reducir(f.imagen)
        imagen = `productos/${Date.now()}.${ext}`
        await pedir(`public/${imagen}`, { message: `Imagen de ${f.nombre}`, content: datos })
      }
      const producto = {
        subcategoria: '',
        gramaje: '',
        ...editando,
        id,
        nombre: f.nombre.trim(),
        descripcion: f.descripcion.trim(),
        categoria: f.categoria,
        categoriaNombre: CATEGORIAS[f.categoria],
        imagen,
      }
      const { productos, sha } = await leer()
      const nuevos = editando
        ? productos.map((p) => (p.id === id ? producto : p))
        : [...productos, producto]
      await guardar(nuevos, sha, `Producto: ${producto.nombre}`)
      if (editando && editando.imagen !== imagen) await borrarImagen(editando.imagen)
      setEditando(null)
      formulario.reset()
    }, 'Guardado. El sitio se actualiza en unos minutos.')
  }

  function borrar(producto) {
    if (ocupado) return
    ejecutar(async () => {
      const { productos, sha } = await leer()
      await guardar(productos.filter((p) => p.id !== producto.id), sha, `Borrar ${producto.nombre}`)
      await borrarImagen(producto.imagen)
      if (editando?.id === producto.id) setEditando(null)
    }, 'Borrado. El sitio se actualiza en unos minutos.')
  }

  const [porBorrar, setPorBorrar] = useState(null)
  const escribir = (e) => {
    setAcceso({ ...acceso, [e.target.name]: e.target.value })
    setLista(null)
    setEditando(null)
  }

  const boton = 'rounded-full bg-[#FFD400] px-7 py-3 font-bold text-[#171D63] disabled:opacity-50'
  const campo = 'w-full rounded-xl border border-gray-300 bg-white p-3'

  return (
    <main className="mx-auto min-h-[70vh] max-w-lg px-4 py-10">
      <h1 className="text-2xl font-black text-[#171D63]">Administrar productos</h1>
      <form onSubmit={cargar} className="mt-6 space-y-4">
        <input name="repo" required placeholder="usuario/repositorio" className={campo} value={acceso.repo} onChange={escribir} />
        <input name="token" type="password" required placeholder="Token de GitHub" className={campo} value={acceso.token} onChange={escribir} />
        <button disabled={ocupado} className={boton}>Entrar</button>
      </form>
      <p role="status" className="my-4 font-semibold">{estado}</p>

      {lista && (
        <>
          <form key={editando?.id ?? 'nuevo'} onSubmit={publicar} className="space-y-4">
            <h2 className="font-black text-[#171D63]">{editando ? 'Editar producto' : 'Nuevo producto'}</h2>
            <input name="nombre" required placeholder="Nombre del producto" defaultValue={editando?.nombre} className={campo} />
            <textarea name="descripcion" placeholder="Descripción" defaultValue={editando?.descripcion} className={campo} />
            <select name="categoria" defaultValue={editando?.categoria} className={campo}>
              {Object.entries(CATEGORIAS).map(([id, nombre]) => (
                <option key={id} value={id}>{nombre}</option>
              ))}
            </select>
            <input name="imagen" type="file" accept="image/*" required={!editando} className={campo} />
            <button disabled={ocupado} className={boton}>{editando ? 'Guardar cambios' : 'Publicar'}</button>
            {editando && (
              <button type="button" onClick={() => setEditando(null)} className="ml-4 underline">Cancelar</button>
            )}
          </form>

          <ul className="mt-8 divide-y">
            {lista.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                <span>{p.nombre} {p.gramaje}</span>
                <span className="flex shrink-0 gap-3">
                  <button disabled={ocupado} onClick={() => { setEditando(p); window.scrollTo(0, 0) }} className="underline">Editar</button>
                  <button disabled={ocupado} onClick={() => (porBorrar === p.id ? borrar(p) : setPorBorrar(p.id))} className="text-red-700 underline">
                    {porBorrar === p.id ? 'Confirmar' : 'Borrar'}
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  )
}
