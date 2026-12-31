
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { productos } from '../data/Products'

// ==========================================
// CONFIGURACIÓN DE CATEGORÍAS
// ==========================================

const CATEGORIAS = [
  { id: 'todos', nombre: 'Todos los productos' },
  { id: 'medicamentos', nombre: 'Medicamentos' },
  { id: 'genericos', nombre: 'Genéricos' },
  { id: 'otc', nombre: 'Medicamentos OTC' },
  { id: 'vitaminas', nombre: 'Vitaminas y suplementos' },
  { id: 'cuidado-personal', nombre: 'Cuidado personal' },
  { id: 'equipo-medico', nombre: 'Equipo médico' },
  { id: 'bebes', nombre: 'Bebés' },
  { id: 'material-curacion', nombre: 'Material de curación' },
  { id: 'hogar', nombre: 'Hogar y varios' },
  { id: 'sexual', nombre: 'Salud sexual' },
]

const POR_PAGINA = 12

const normalizar = (valor) =>
  String(valor ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

const categoriaNombre = (id) =>
  CATEGORIAS.find((c) => c.id === id)?.nombre || 'Productos'

const esMedicamento = (p) =>
  ['medicamentos', 'genericos', 'otc'].includes(p.categoria)

// ==========================================
// ICONOS INTERNOS
// ==========================================

function Icono({ nombre, size = 19, className = '' }) {
  const dibujos = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    lista: (
      <>
        <path d="M9 6h12M9 12h12M9 18h12" />
        <path d="M3 6h2M3 12h2M3 18h2" />
      </>
    ),
    filtro: (
      <>
        <path d="M4 7h16M4 17h16" />
        <circle cx="9" cy="7" r="2" />
        <circle cx="15" cy="17" r="2" />
      </>
    ),
    cerrar: <path d="M18 6 6 18M6 6l12 12" />,
    buscar: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    informacion: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </>
    ),
    imagen: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8" cy="8" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </>
    ),
    pastilla: (
      <path d="m10.5 20.5 10-10a6 6 0 0 0-8.5-8.5l-10 10a6 6 0 0 0 8.5 8.5Z" />
    ),
    cruz: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M7 12h10" />
      </>
    ),
    hoja: (
      <path d="M20 4c-9 0-15 3-15 10a6 6 0 0 0 6 6c7 0 10-6 9-16ZM5 20c3-5 7-8 12-11" />
    ),
    frasco: (
      <path d="M9 3h6M10 3v4M14 3v4M8 7h8l2 4v9H6v-9l2-4Z" />
    ),
    bebe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 14c2 2 4 2 6 0M9 10h.01M15 10h.01" />
      </>
    ),
    corazon: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    ),
    casa: (
      <>
        <path d="m3 11 9-8 9 8v10H3V11Z" />
        <path d="M9 21v-7h6v7" />
      </>
    ),
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {dibujos[nombre] || dibujos.pastilla}
    </svg>
  )
}

const iconoCategoria = (id) =>
  ({
    todos: 'grid',
    medicamentos: 'pastilla',
    genericos: 'pastilla',
    otc: 'cruz',
    vitaminas: 'hoja',
    'cuidado-personal': 'frasco',
    'equipo-medico': 'cruz',
    bebes: 'bebe',
    'material-curacion': 'cruz',
    hogar: 'casa',
    sexual: 'corazon',
  })[id] || 'pastilla'

// ==========================================
// TARJETA DE PRODUCTO
// ==========================================

function TarjetaProducto({ producto, vista, onAbrir }) {
  const medicamento = esMedicamento(producto)
  const lista = vista === 'lista'

  return (
    <article
      className={`
        group flex overflow-hidden rounded-[18px]
        border border-[#E5EAF2] bg-white
        shadow-[0_3px_12px_rgba(23,29,99,0.035)]
        transition-all duration-300
        hover:-translate-y-1 hover:border-[#CCD5E8]
        hover:shadow-[0_14px_32px_rgba(23,29,99,0.12)]
        ${lista ? 'flex-col sm:flex-row' : 'flex-col'}
      `}
    >
      {/* IMAGEN */}

      <button
        type="button"
        onClick={() => onAbrir(producto)}
        aria-label={`Ver producto ${producto.nombre}`}
        className={`
          relative flex shrink-0 items-center
          justify-center overflow-hidden bg-white
          ${lista ? 'h-[235px] sm:h-auto sm:w-[280px]' : 'h-[225px]'}
        `}
      >
        <span
          className="
            absolute left-4 top-4 z-10 rounded-lg
            bg-[#EDF1FF] px-3 py-1.5
            text-[10px] font-bold text-[#171D63]
          "
        >
          {producto.categoria === 'genericos'
            ? 'Genérico'
            : categoriaNombre(producto.categoria)}
        </span>

        {producto.imagen ? (
          <img
            src={producto.imagen}
            alt={`${producto.nombre} ${producto.gramaje || ''}`}
            loading="lazy"
            className="
              h-[175px] w-[88%] object-contain
              transition-transform duration-500
              group-hover:scale-[1.09]
            "
          />
        ) : (
          <div
            className="
              flex h-28 w-28 flex-col items-center
              justify-center gap-2 rounded-xl
              bg-[#F5F7FB] text-[#A5AEC0]
            "
          >
            <Icono nombre="imagen" size={35} />
            <span className="text-[11px]">
              Sin fotografía
            </span>
          </div>
        )}
      </button>

      {/* INFORMACIÓN */}

      <div className="flex flex-1 flex-col px-4 pb-4 pt-1">
        <div className="flex-1">
          <h3
            className="
              line-clamp-2 text-[16px] font-extrabold
              leading-[22px] text-[#171D63]
            "
          >
            {producto.nombre}
          </h3>

          {producto.gramaje && (
            <p className="mt-1 text-[13px] font-medium text-[#344B7B]">
              {producto.gramaje}
            </p>
          )}

          {producto.subcategoria && (
            <p className="mt-1.5 text-[12px] text-[#8491A9]">
              {producto.subcategoria}
            </p>
          )}

          {!medicamento && producto.presentacion && (
            <p className="mt-2 text-xs text-[#8491A9]">
              {producto.presentacion}
            </p>
          )}

          {!medicamento && producto.descripcion && (
            <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#8491A9]">
              {producto.descripcion}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onAbrir(producto)}
          className="
            mt-4 w-full rounded-[9px] bg-[#171D63]
            px-4 py-3 text-center text-[12px]
            font-bold text-white transition-all duration-300
            hover:bg-[#28388E]
            hover:shadow-[0_6px_15px_rgba(23,29,99,0.20)]
            active:scale-[0.98]
          "
        >
          Ver producto
        </button>
      </div>
    </article>
  )
}

// ==========================================
// MODAL DE PRODUCTO — DISEÑO MEJORADO
// ==========================================

function ModalProducto({ producto, onCerrar }) {
  useEffect(() => {
    if (!producto) return

    const cerrarEscape = (evento) => {
      if (evento.key === 'Escape') onCerrar()
    }

    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    window.addEventListener('keydown', cerrarEscape)

    return () => {
      document.body.style.overflow = overflowAnterior
      window.removeEventListener('keydown', cerrarEscape)
    }
  }, [producto, onCerrar])

  if (!producto) return null

  const medicamento = esMedicamento(producto)

  return (
    <div
      className="
        fixed inset-0 z-[100]
        flex items-center justify-center
        bg-[#0D1438]/75
        p-3 backdrop-blur-[6px]
        sm:p-6
      "
      onClick={onCerrar}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Información de ${producto.nombre}`}
        onClick={(evento) => evento.stopPropagation()}
        className="
          relative max-h-[92vh]
          w-full max-w-[920px]
          overflow-y-auto
          rounded-[22px] bg-white
          shadow-[0_30px_90px_rgba(0,0,0,0.25)]
          sm:rounded-[28px]
        "
      >
        {/* BOTÓN CERRAR */}

        <button
          type="button"
          onClick={onCerrar}
          aria-label="Cerrar producto"
          className="
            absolute right-5 top-5 z-20
            flex h-10 w-10
            items-center justify-center
            rounded-full border
            border-[#E8ECF3]
            bg-white text-[#171D63]
            shadow-sm
            transition-all duration-200
            hover:rotate-90
            hover:bg-[#F3F5FA]
          "
        >
          <Icono nombre="cerrar" size={20} />
        </button>

        <div className="grid md:grid-cols-[52%_48%]">

          {/* =====================================
              IMAGEN DEL MEDICAMENTO
          ===================================== */}

          <div
            className="
              relative flex min-h-[300px]
              items-center justify-center
              overflow-hidden
              bg-[#F7F9FC]
              px-8 py-12
              md:min-h-[480px]
              md:px-10
            "
          >
            {/* ETIQUETA SUPERIOR */}

            <span
              className="
                absolute left-6 top-6
                rounded-full border
                border-[#E2E8F2]
                bg-white px-4 py-2
                text-[11px] font-bold
                text-[#171D63]
              "
            >
              {producto.categoria === 'genericos'
                ? 'Medicamento genérico'
                : categoriaNombre(producto.categoria)}
            </span>

            {/* FOTOGRAFÍA */}

            {producto.imagen ? (
              <img
                src={producto.imagen}
                alt={`${producto.nombre} ${producto.gramaje || ''}`}
                className="
                  relative z-10
                  max-h-[340px] w-full
                  object-contain
                  drop-shadow-[0_15px_14px_rgba(20,30,60,0.10)]
                  transition-transform duration-500
                  hover:scale-[1.05]
                  md:max-h-[380px]
                "
              />
            ) : (
              <div
                className="
                  flex flex-col items-center
                  gap-3 text-[#A0ACC0]
                "
              >
                <Icono nombre="imagen" size={65} />
                <span className="text-sm">
                  Imagen no disponible
                </span>
              </div>
            )}

            {/* TEXTO INFERIOR */}

            <span
              className="
                absolute bottom-6 left-0
                right-0 text-center
                text-[10px] font-medium
                tracking-wide text-[#9AA6BA]
              "
            >
              Imagen de referencia del producto
            </span>
          </div>

          {/* =====================================
              INFORMACIÓN DEL PRODUCTO
          ===================================== */}

          <div
            className="
              flex flex-col
              justify-center
              px-7 pb-9 pt-12
              sm:px-9
              md:px-11 md:py-14
            "
          >
            {/* ENCABEZADO */}

            <div className="mb-5">
              <p
                className="
                  mb-3 text-[10px]
                  font-extrabold uppercase
                  tracking-[0.18em]
                  text-[#8A98AF]
                "
              >
                Catálogo de productos
              </p>

              <h2
                className="
                  text-[30px] font-extrabold
                  leading-[1.15]
                  tracking-tight
                  text-[#171D63]
                  sm:text-[36px]
                "
              >
                {producto.nombre}
              </h2>
            </div>

            {/* GRAMAJE */}

            {producto.gramaje && (
              <div className="mb-6">
                <span
                  className="
                    inline-block rounded-xl
                    bg-[#FFF3C4]
                    px-5 py-3
                    text-[18px] font-extrabold
                    text-[#171D63]
                  "
                >
                  {producto.gramaje}
                </span>
              </div>
            )}

            {/* INFORMACIÓN ORGANIZADA */}

            <div
              className="
                overflow-hidden rounded-[16px]
                border border-[#E7ECF4]
                bg-white
              "
            >
              {producto.subcategoria && (
                <div className="flex flex-col gap-1 px-5 py-4">
                  <span
                    className="
                      text-[10px] font-bold
                      uppercase tracking-[0.12em]
                      text-[#9AA5B8]
                    "
                  >
                    Categoría
                  </span>

                  <span
                    className="
                      text-[14px] font-semibold
                      text-[#171D63]
                    "
                  >
                    {producto.subcategoria}
                  </span>
                </div>
              )}

              {!medicamento && producto.presentacion && (
                <div
                  className="
                    border-t border-[#E7ECF4]
                    px-5 py-4
                  "
                >
                  <span
                    className="
                      text-[10px] font-bold
                      uppercase tracking-wider
                      text-[#9AA5B8]
                    "
                  >
                    Presentación
                  </span>

                  <p
                    className="
                      mt-1 text-[14px]
                      font-semibold text-[#171D63]
                    "
                  >
                    {producto.presentacion}
                  </p>
                </div>
              )}
            </div>

            {/* DESCRIPCIÓN SOLO PARA NO MEDICAMENTOS */}

            {!medicamento && producto.descripcion && (
              <p
                className="
                  mt-5 text-[13px]
                  leading-7 text-[#74839C]
                "
              >
                {producto.descripcion}
              </p>
            )}

            {/* SEPARADOR */}

            <div className="my-7 h-px w-full bg-[#E8EDF5]" />

            {/* INFORMACIÓN DE SUCURSALES */}

            <div>
              <h3 className="text-[14px] font-bold text-[#171D63]">
                ¿Necesitas más información?
              </h3>

              <p
                className="
                  mt-2 text-[12px]
                  leading-6 text-[#8491A8]
                "
              >
                Acércate a una de nuestras sucursales
                para recibir atención personalizada.
              </p>

              {/* BOTÓN SIN ICONOS NI FLECHAS */}

              <Link
                to="/sucursales"
                onClick={onCerrar}
                className="
                  mt-6 flex w-full
                  items-center justify-center
                  rounded-xl
                  bg-[#171D63]
                  px-6 py-4
                  text-[13px] font-bold
                  text-white
                  transition-all duration-300
                  hover:bg-[#28388E]
                  hover:shadow-[0_8px_20px_rgba(23,29,99,0.20)]
                  active:scale-[0.98]
                "
              >
                Ver sucursales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ==========================================
// PÁGINA PRINCIPAL
// ==========================================

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const resultadosRef = useRef(null)

  const categoria = searchParams.get('categoria') || 'todos'
  const subcategoria = searchParams.get('subcategoria') || ''
  const busqueda = searchParams.get('buscar') || ''

  const [orden, setOrden] = useState('az')
  const [vista, setVista] = useState('grid')
  const [pagina, setPagina] = useState(1)
  const [modal, setModal] = useState(null)
  const [filtrosMovil, setFiltrosMovil] = useState(false)

  useEffect(() => {
    setPagina(1)
  }, [categoria, subcategoria, busqueda, orden])

  // ==========================================
  // CAMBIO DE CATEGORÍA
  // ==========================================

  const cambiarCategoria = (id) => {
    const params = new URLSearchParams(searchParams)

    if (id === 'todos') {
      params.delete('categoria')
    } else {
      params.set('categoria', id)
    }

    params.delete('subcategoria')

    setSearchParams(params)
    setFiltrosMovil(false)
  }

  const limpiarFiltros = () => {
    setOrden('az')
    setPagina(1)
    setSearchParams({})
    setFiltrosMovil(false)
  }

  // ==========================================
  // FILTRADO Y ORDENAMIENTO
  // ==========================================

  const productosFiltrados = useMemo(() => {
    let resultado = [...productos]

    if (categoria !== 'todos') {
      resultado = resultado.filter((p) =>
        categoria === 'medicamentos'
          ? ['medicamentos', 'genericos', 'otc'].includes(p.categoria)
          : p.categoria === categoria
      )
    }

    if (subcategoria) {
      resultado = resultado.filter(
        (p) =>
          normalizar(p.subcategoria) === normalizar(subcategoria)
      )
    }

    if (busqueda.trim()) {
      resultado = resultado.filter((p) =>
        [
          p.nombre,
          p.gramaje,
          p.presentacion,
          p.categoriaNombre,
          p.subcategoria,
          p.descripcion,
        ].some((campo) =>
          normalizar(campo).includes(normalizar(busqueda))
        )
      )
    }

    if (orden === 'az') {
      resultado.sort(
        (a, b) =>
          a.nombre.localeCompare(b.nombre, 'es') ||
          String(a.gramaje || '').localeCompare(
            String(b.gramaje || ''),
            'es',
            { numeric: true }
          )
      )
    }

    if (orden === 'za') {
      resultado.sort(
        (a, b) =>
          b.nombre.localeCompare(a.nombre, 'es') ||
          String(b.gramaje || '').localeCompare(
            String(a.gramaje || ''),
            'es',
            { numeric: true }
          )
      )
    }

    if (orden === 'categoria') {
      resultado.sort(
        (a, b) =>
          String(a.subcategoria || '').localeCompare(
            String(b.subcategoria || ''),
            'es'
          ) || a.nombre.localeCompare(b.nombre, 'es')
      )
    }

    return resultado
  }, [categoria, subcategoria, busqueda, orden])

  // ==========================================
  // PAGINACIÓN
  // ==========================================

  const totalPaginas = Math.ceil(
    productosFiltrados.length / POR_PAGINA
  )

  const paginaActual = Math.min(
    pagina,
    Math.max(totalPaginas, 1)
  )

  const productosVisibles = productosFiltrados.slice(
    (paginaActual - 1) * POR_PAGINA,
    paginaActual * POR_PAGINA
  )

  const irPagina = (numero) => {
    if (numero < 1 || numero > totalPaginas) return

    setPagina(numero)

    resultadosRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  const hayFiltros =
    categoria !== 'todos' ||
    Boolean(subcategoria) ||
    Boolean(busqueda)

  // ==========================================
  // FILTROS LATERALES
  // ==========================================

  const panelFiltros = (
    <>
      <div className="px-4 pb-5 pt-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[17px] font-extrabold text-[#171D63]">
            Categorías
          </h2>

          <button
            type="button"
            onClick={limpiarFiltros}
            className="
              text-[12px] font-semibold text-[#53658A]
              hover:text-[#171D63]
            "
          >
            Limpiar
          </button>
        </div>

        <div className="space-y-1">
          {CATEGORIAS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => cambiarCategoria(item.id)}
              className={`
                flex w-full items-center gap-3 rounded-[10px]
                px-3 py-3 text-left text-[12px]
                font-semibold transition-all duration-200
                ${
                  categoria === item.id
                    ? 'bg-[#171D63] text-white shadow-[0_5px_14px_rgba(23,29,99,0.18)]'
                    : 'text-[#5F708E] hover:bg-[#F1F4FA] hover:text-[#171D63]'
                }
              `}
            >
              <Icono
                nombre={iconoCategoria(item.id)}
                size={18}
                className="shrink-0"
              />

              <span>{item.nombre}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-[#E9EDF4] px-4 pb-6 pt-5">
        <h3 className="mb-4 text-[16px] font-extrabold text-[#171D63]">
          Ordenar por
        </h3>

        <div className="space-y-2">
          {[
            { id: 'az', nombre: 'Nombre: A - Z' },
            { id: 'za', nombre: 'Nombre: Z - A' },
            { id: 'categoria', nombre: 'Por categoría' },
          ].map((item) => (
            <label
              key={item.id}
              className={`
                flex cursor-pointer items-center gap-3
                rounded-lg px-3 py-2.5 text-[12px]
                font-medium transition-colors
                ${
                  orden === item.id
                    ? 'bg-[#EFF2F9] text-[#171D63]'
                    : 'text-[#60708E] hover:bg-[#F6F8FB]'
                }
              `}
            >
              <input
                type="radio"
                name="orden"
                value={item.id}
                checked={orden === item.id}
                onChange={() => setOrden(item.id)}
                className="h-4 w-4 accent-[#171D63]"
              />

              {item.nombre}
            </label>
          ))}
        </div>
      </div>
    </>
  )

  // ==========================================
  // INTERFAZ PRINCIPAL
  // ==========================================

  return (
    <main className="min-h-screen bg-[#F6F8FC]">

      {/* =====================================
          ENCABEZADO LIMPIO
      ===================================== */}

      <section className="border-b border-[#E8ECF3] bg-white">
        <div
          className="
            mx-auto max-w-[1450px]
            px-5 py-7 sm:px-8 sm:py-9 lg:px-10
          "
        >
          <div
            className="
              flex flex-col gap-3
              lg:flex-row lg:items-end
              lg:justify-between lg:gap-10
            "
          >
            <div className="max-w-[760px]">
              <p
                className="
                  mb-3 text-[11px] font-bold
                  uppercase tracking-[0.19em]
                  text-[#8A94A8]
                "
              >
                Farmacia Sagrado Corazón
              </p>

              <h1
                className="
                  text-[30px] font-extrabold
                  leading-tight tracking-tight
                  text-[#171D63] sm:text-[42px]
                "
              >
                Encuentra lo que necesitas
                <span className="text-[#E8BB00]">.</span>
              </h1>

              <p
                className="
                  mt-3 max-w-[610px]
                  text-[13px] leading-6
                  text-[#71809A] sm:text-[14px]
                "
              >
                Explora nuestros medicamentos y productos
                para el cuidado de tu salud y bienestar.
              </p>
            </div>

            <p
              className="
                hidden shrink-0 border-l-2
                border-[#FFD400] pl-4
                text-[12px] font-medium
                leading-5 text-[#61718C]
                lg:block
              "
            >
              Tu bienestar, nuestra prioridad.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================
          CATÁLOGO DE PRODUCTOS
      ===================================== */}

      <section
        ref={resultadosRef}
        id="productos"
        className="
          scroll-mt-24 px-4 pb-16 pt-6
          sm:px-6 lg:px-8
        "
      >
        <div
          className="
            mx-auto grid max-w-[1450px]
            grid-cols-1 items-start gap-6
            lg:grid-cols-[260px_minmax(0,1fr)]
          "
        >
          {/* FILTROS DE ESCRITORIO */}

          <aside
            className="
              hidden overflow-hidden rounded-[18px]
              border border-[#E5EAF2] bg-white
              shadow-[0_4px_20px_rgba(23,29,99,0.045)]
              lg:block
            "
          >
            {panelFiltros}
          </aside>

          {/* PRODUCTOS */}

          <div className="min-w-0">
            <div
              className="
                mb-5 flex flex-wrap
                items-center justify-between gap-4
              "
            >
              <div>
                <h2
                  className="
                    text-[21px] font-extrabold
                    text-[#171D63] sm:text-[25px]
                  "
                >
                  {categoria === 'todos'
                    ? 'Todos nuestros productos'
                    : categoriaNombre(categoria)}
                </h2>

                <p className="mt-1 text-[12px] text-[#7C8BA6]">
                  <span className="font-bold text-[#171D63]">
                    {productosFiltrados.length}
                  </span>{' '}
                  {productosFiltrados.length === 1
                    ? 'producto encontrado'
                    : 'productos encontrados'}
                </p>
              </div>

              {/* CAMBIO DE VISTA */}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFiltrosMovil(true)}
                  className="
                    flex h-10 items-center gap-2
                    rounded-xl border border-[#E0E6F0]
                    bg-white px-3 text-[12px]
                    font-bold text-[#171D63] lg:hidden
                  "
                >
                  <Icono nombre="filtro" size={17} />
                  Filtros
                </button>

                <button
                  type="button"
                  onClick={() => setVista('grid')}
                  aria-label="Vista de cuadrícula"
                  aria-pressed={vista === 'grid'}
                  className={`
                    flex h-10 items-center gap-2
                    rounded-xl px-3 text-[12px]
                    font-semibold transition-all
                    ${
                      vista === 'grid'
                        ? 'bg-[#171D63] text-white'
                        : 'border border-[#E0E6F0] bg-white text-[#60708E]'
                    }
                  `}
                >
                  <Icono nombre="grid" size={17} />
                  <span className="hidden sm:inline">
                    Cuadrícula
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setVista('lista')}
                  aria-label="Vista de lista"
                  aria-pressed={vista === 'lista'}
                  className={`
                    flex h-10 items-center gap-2
                    rounded-xl px-3 text-[12px]
                    font-semibold transition-all
                    ${
                      vista === 'lista'
                        ? 'bg-[#171D63] text-white'
                        : 'border border-[#E0E6F0] bg-white text-[#60708E]'
                    }
                  `}
                >
                  <Icono nombre="lista" size={17} />
                  <span className="hidden sm:inline">
                    Lista
                  </span>
                </button>
              </div>
            </div>

            {/* FILTROS ACTIVOS */}

            {hayFiltros && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {busqueda && (
                  <span
                    className="
                      rounded-full border border-[#E0E6F0]
                      bg-white px-3 py-2 text-[11px]
                      text-[#60708E]
                    "
                  >
                    Búsqueda: {busqueda}
                  </span>
                )}

                {subcategoria && (
                  <span
                    className="
                      rounded-full bg-[#FFF2C2]
                      px-3 py-2 text-[11px]
                      font-bold text-[#171D63]
                    "
                  >
                    {subcategoria}
                  </span>
                )}

                <button
                  type="button"
                  onClick={limpiarFiltros}
                  className="
                    rounded-full border border-[#DCE3EE]
                    bg-white px-4 py-2 text-[11px]
                    font-bold text-[#171D63]
                    hover:border-[#171D63]
                  "
                >
                  Limpiar filtros
                </button>
              </div>
            )}

            {/* TARJETAS */}

            {productosVisibles.length > 0 ? (
              <div
                className={
                  vista === 'grid'
                    ? 'grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4'
                    : 'grid grid-cols-1 gap-4'
                }
              >
                {productosVisibles.map((producto) => (
                  <TarjetaProducto
                    key={producto.id}
                    producto={producto}
                    vista={vista}
                    onAbrir={setModal}
                  />
                ))}
              </div>
            ) : (
              <div
                className="
                  rounded-2xl border border-dashed
                  border-[#D5DEEC] bg-white
                  px-6 py-16 text-center
                "
              >
                <div
                  className="
                    mx-auto flex h-16 w-16
                    items-center justify-center
                    rounded-full bg-[#F3F5FA]
                    text-[#9CAAC0]
                  "
                >
                  <Icono nombre="buscar" size={30} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#171D63]">
                  No encontramos productos
                </h3>

                <p className="mt-2 text-sm text-[#8290A8]">
                  Intenta con otra búsqueda o categoría.
                </p>

                <button
                  type="button"
                  onClick={limpiarFiltros}
                  className="
                    mt-6 rounded-xl bg-[#171D63]
                    px-6 py-3 text-xs font-bold text-white
                  "
                >
                  Ver todos los productos
                </button>
              </div>
            )}

            {/* PAGINACIÓN */}

            {totalPaginas > 1 && (
              <nav
                aria-label="Paginación"
                className="
                  mt-9 flex flex-wrap
                  items-center justify-center gap-2
                "
              >
                <button
                  type="button"
                  onClick={() => irPagina(paginaActual - 1)}
                  disabled={paginaActual === 1}
                  className="
                    rounded-lg border border-[#DFE5EF]
                    bg-white px-4 py-2.5 text-xs
                    font-bold text-[#171D63]
                    disabled:opacity-40
                  "
                >
                  Anterior
                </button>

                {Array.from(
                  { length: totalPaginas },
                  (_, i) => i + 1
                ).map((numero) => (
                  <button
                    key={numero}
                    type="button"
                    onClick={() => irPagina(numero)}
                    aria-current={
                      paginaActual === numero
                        ? 'page'
                        : undefined
                    }
                    className={`
                      h-10 min-w-10 rounded-lg px-2
                      text-xs font-bold
                      ${
                        paginaActual === numero
                          ? 'bg-[#171D63] text-white'
                          : 'border border-[#DFE5EF] bg-white text-[#60708E]'
                      }
                    `}
                  >
                    {numero}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => irPagina(paginaActual + 1)}
                  disabled={paginaActual === totalPaginas}
                  className="
                    rounded-lg bg-[#FFD400]
                    px-4 py-2.5 text-xs
                    font-bold text-[#171D63]
                    disabled:opacity-40
                  "
                >
                  Siguiente
                </button>
              </nav>
            )}

            {/* AVISO INFORMATIVO */}

            <div
              className="
                mt-10 flex items-start gap-4
                rounded-2xl border border-[#E5EAF2]
                bg-white p-5
              "
            >
              <div
                className="
                  flex h-11 w-11 shrink-0
                  items-center justify-center
                  rounded-xl bg-[#FFF3C5]
                  text-[#171D63]
                "
              >
                <Icono nombre="informacion" size={22} />
              </div>

              <div>
                <h3 className="text-[13px] font-bold text-[#171D63]">
                  Catálogo informativo
                </h3>

                <p className="mt-1 text-[12px] leading-6 text-[#8290A8]">
                  Los productos mostrados son informativos.
                  No se muestran precios ni existencias y no
                  se realizan compras en línea. Consulta
                  directamente en nuestras sucursales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          FILTROS PARA CELULAR
      ===================================== */}

      {filtrosMovil && (
        <div className="fixed inset-0 z-[90] lg:hidden">
          <button
            type="button"
            aria-label="Cerrar filtros"
            onClick={() => setFiltrosMovil(false)}
            className="absolute inset-0 bg-[#101633]/60"
          />

          <div
            className="
              absolute bottom-0 right-0 top-0
              w-[min(340px,90vw)]
              overflow-y-auto bg-white shadow-2xl
            "
          >
            <div
              className="
                sticky top-0 z-10 flex items-center
                justify-between border-b
                border-[#E8EDF5] bg-white
                px-5 py-4
              "
            >
              <h2 className="text-lg font-bold text-[#171D63]">
                Filtrar productos
              </h2>

              <button
                type="button"
                onClick={() => setFiltrosMovil(false)}
                aria-label="Cerrar"
                className="
                  flex h-9 w-9 items-center
                  justify-center rounded-full
                  bg-[#F3F5FA] text-[#171D63]
                "
              >
                <Icono nombre="cerrar" size={20} />
              </button>
            </div>

            {panelFiltros}

            <div className="px-4 pb-8">
              <button
                type="button"
                onClick={() => setFiltrosMovil(false)}
                className="
                  w-full rounded-xl bg-[#171D63]
                  py-3.5 text-xs font-bold text-white
                "
              >
                Ver resultados
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL MEJORADO */}

      <ModalProducto
        producto={modal}
        onCerrar={() => setModal(null)}
      />
    </main>
  )
}
