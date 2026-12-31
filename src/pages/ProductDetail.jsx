
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { productos } from '../data/Products'

// ======================================================
// FARMACIA SAGRADO CORAZÓN DE JESÚS SIGLO XXI
// DETALLES DE PRODUCTO - VERSIÓN INFORMATIVA
// ======================================================

// ======================================================
// ICONOS
// ======================================================

function Icono({ tipo, size = 22, className = '' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': true,
  }

  switch (tipo) {
    case 'imagen':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      )

    case 'informacion':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 8h.01" />
        </svg>
      )

    case 'capas':
      return (
        <svg {...props}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </svg>
      )

    case 'escudo':
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )

    case 'buscar':
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7.5" />
          <path d="m20.5 20.5-4-4" />
        </svg>
      )

    case 'mas':
      return (
        <svg {...props}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      )

    case 'menos':
      return (
        <svg {...props}>
          <path d="M5 12h14" />
        </svg>
      )

    default:
      return null
  }
}

// ======================================================
// UTILIDADES
// ======================================================

function obtenerCategoria(producto) {
  if (producto.categoriaNombre) {
    return producto.categoriaNombre
  }

  return String(producto.categoria || 'Producto')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (letra) => letra.toUpperCase())
}

function textoSeguro(valor, alternativa = 'Por confirmar') {
  if (valor === null || valor === undefined) {
    return alternativa
  }

  const texto = String(valor).trim()
  return texto || alternativa
}

// ======================================================
// IMAGEN PROVISIONAL
// ======================================================

function ImagenProvisional({ pequena = false }) {
  return (
    <div
      className={`
        relative z-10 flex flex-col
        items-center justify-center
        rounded-[25px]
        border border-[#DFE6F2]
        bg-white/90
        shadow-[0_16px_40px_rgba(23,29,99,0.07)]
        ${
          pequena
            ? 'h-[110px] w-[125px] gap-2'
            : 'h-[175px] w-[190px] gap-4'
        }
      `}
    >
      <div
        className={`
          flex items-center justify-center
          rounded-[20px]
          bg-[#EFF3FA]
          text-[#91A1BC]
          ${
            pequena
              ? 'h-14 w-14'
              : 'h-[78px] w-[78px]'
          }
        `}
      >
        <Icono
          tipo="imagen"
          size={pequena ? 28 : 40}
        />
      </div>

      <span
        className={`
          font-semibold text-[#91A0B6]
          ${
            pequena
              ? 'text-[9px]'
              : 'text-[11px]'
          }
        `}
      >
        Imagen próximamente
      </span>
    </div>
  )
}

// ======================================================
// VISUALIZADOR DE IMAGEN
// ======================================================

function GaleriaProducto({ producto }) {
  const [ampliada, setAmpliada] = useState(false)

  useEffect(() => {
    setAmpliada(false)
  }, [producto.id])

  useEffect(() => {
    if (!ampliada) return

    const cerrarConEscape = (evento) => {
      if (evento.key === 'Escape') {
        setAmpliada(false)
      }
    }

    window.addEventListener('keydown', cerrarConEscape)

    return () => {
      window.removeEventListener('keydown', cerrarConEscape)
    }
  }, [ampliada])

  return (
    <>
      <div
        className="
          relative flex min-h-[360px]
          items-center justify-center
          overflow-hidden
          bg-gradient-to-br
          from-[#FCFDFF]
          via-[#F1F5FC]
          to-[#E8EEF9]
          sm:min-h-[470px]
          lg:min-h-[540px]
        "
      >
        {/* FORMAS DECORATIVAS */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-24 -top-24
            h-[330px] w-[330px]
            rounded-full
            border-[50px] border-white/50
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-24 -left-20
            h-[270px] w-[270px]
            rounded-full bg-[#FFD400]/10
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            bottom-12 right-12
            h-16 w-16 rounded-full
            border border-[#D8E1F1]
          "
        />

        {/* IMAGEN */}

        {producto.imagen ? (
          <button
            type="button"
            onClick={() => setAmpliada(true)}
            aria-label={`Ampliar imagen de ${producto.nombre}`}
            className="
              relative z-10 flex h-full
              w-full cursor-zoom-in
              items-center justify-center
              p-8 sm:p-12
            "
          >
            <img
              src={producto.imagen}
              alt={producto.nombre}
              className="
                max-h-[430px] w-full
                object-contain
                drop-shadow-[0_20px_25px_rgba(23,29,99,0.10)]
                transition-transform duration-500
                hover:scale-[1.04]
              "
            />
          </button>
        ) : (
          <ImagenProvisional />
        )}

        {/* PIE DE IMAGEN */}

        <div
          className="
            absolute bottom-0 left-0
            h-[4px] w-full
            bg-gradient-to-r
            from-[#171D63]
            via-[#FFD400]
            to-[#171D63]
          "
        />
      </div>

      {/* MODAL PARA AMPLIAR IMAGEN */}

      {ampliada && producto.imagen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Imagen ampliada de ${producto.nombre}`}
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            bg-[#10142B]/85
            p-5 backdrop-blur-sm
          "
          onClick={() => setAmpliada(false)}
        >
          <div
            className="
              relative flex w-full max-w-[850px]
              items-center justify-center
              rounded-[25px] bg-white p-8
              shadow-2xl
            "
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAmpliada(false)}
              aria-label="Cerrar imagen ampliada"
              className="
                absolute right-4 top-4
                flex h-10 w-10
                items-center justify-center
                rounded-full bg-[#F0F3FA]
                text-xl font-bold text-[#171D63]
                transition-colors
                hover:bg-[#FFD400]
              "
            >
              ×
            </button>

            <img
              src={producto.imagen}
              alt={producto.nombre}
              className="
                max-h-[75vh] w-full
                object-contain
              "
            />
          </div>
        </div>
      )}
    </>
  )
}

// ======================================================
// INFORMACIÓN DESPLEGABLE
// ======================================================

function Acordeon({
  titulo,
  icono,
  children,
  abiertoInicial = false,
}) {
  const [abierto, setAbierto] = useState(abiertoInicial)

  return (
    <div
      className="
        overflow-hidden rounded-[17px]
        border border-[#E3E9F2]
        bg-white
        transition-all duration-300
        hover:border-[#CFD8E8]
      "
    >
      <button
        type="button"
        onClick={() => setAbierto((anterior) => !anterior)}
        aria-expanded={abierto}
        className="
          flex w-full items-center
          justify-between gap-4
          px-5 py-4 text-left
          transition-colors
          hover:bg-[#FAFBFE]
        "
      >
        <span className="flex items-center gap-3">
          <span
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-[12px]
              bg-[#EFF3FA]
              text-[#171D63]
            "
          >
            <Icono tipo={icono} size={20} />
          </span>

          <span
            className="
              text-[13px] font-black
              text-[#171D63]
            "
          >
            {titulo}
          </span>
        </span>

        <span
          className="
            flex h-8 w-8 shrink-0
            items-center justify-center
            rounded-full bg-[#F4F6FB]
            text-[#171D63]
          "
        >
          <Icono
            tipo={abierto ? 'menos' : 'mas'}
            size={16}
          />
        </span>
      </button>

      {abierto && (
        <div
          className="
            border-t border-[#EDF0F5]
            px-5 pb-5 pt-4
          "
        >
          {children}
        </div>
      )}
    </div>
  )
}

// ======================================================
// TARJETA DE PRODUCTO RELACIONADO
// ======================================================

function ProductoRelacionado({ producto }) {
  return (
    <article
      className="
        group flex h-full flex-col
        overflow-hidden rounded-[23px]
        border border-[#E3E9F2]
        bg-white
        shadow-[0_5px_20px_rgba(23,29,99,0.04)]
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#CDD7E8]
        hover:shadow-[0_16px_36px_rgba(23,29,99,0.10)]
      "
    >
      <Link
        to={`/productos/${producto.id}`}
        aria-label={`Ver detalles de ${producto.nombre}`}
        className="
          relative flex h-[205px]
          items-center justify-center
          overflow-hidden
          bg-gradient-to-br
          from-[#FAFBFF] via-[#F1F5FC]
          to-[#E9EFF9]
        "
      >
        <div
          aria-hidden="true"
          className="
            absolute -right-10 -top-10
            h-36 w-36 rounded-full
            border-[25px] border-white/50
          "
        />

        {producto.imagen ? (
          <img
            src={producto.imagen}
            alt={producto.nombre}
            loading="lazy"
            className="
              relative z-10 h-[160px]
              w-[80%] object-contain
              transition-transform duration-500
              group-hover:scale-105
            "
          />
        ) : (
          <ImagenProvisional pequena />
        )}

        <div
          className="
            absolute bottom-0 left-0
            h-[3px] w-full
            bg-gradient-to-r
            from-[#171D63] via-[#FFD400]
            to-[#171D63]
          "
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <span
          className="
            text-[10px] font-bold
            uppercase tracking-wider
            text-[#B38E00]
          "
        >
          {obtenerCategoria(producto)}
        </span>

        <h3
          className="
            mt-2 text-[17px] font-black
            leading-snug text-[#171D63]
          "
        >
          {producto.nombre}
        </h3>

        <p
          className="
            mt-2 text-[11px]
            font-semibold text-[#8B98AC]
          "
        >
          {textoSeguro(producto.presentacion)}
        </p>

        <p
          className="
            mt-3 line-clamp-2
            text-[12px] leading-6
            text-[#69788F]
          "
        >
          {textoSeguro(
            producto.descripcion,
            'Conoce más sobre este producto.'
          )}
        </p>

        <div className="mt-auto pt-5">
          <Link
            to={`/productos/${producto.id}`}
            className="
              flex h-11 items-center
              justify-center rounded-[13px]
              bg-[#171D63]
              px-5 text-[12px]
              font-bold text-white
              transition-all duration-300
              hover:bg-[#2B368C]
            "
          >
            Ver detalles
          </Link>
        </div>
      </div>
    </article>
  )
}

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

export default function ProductDetail() {
  const { id } = useParams()

  const producto = useMemo(() => {
    return productos.find(
      (item) => String(item.id) === String(id)
    )
  }, [id])

  const relacionados = useMemo(() => {
    if (!producto) return []

    return productos
      .filter(
        (item) =>
          String(item.id) !== String(producto.id) &&
          item.categoria === producto.categoria
      )
      .slice(0, 4)
  }, [producto])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  // ======================================================
  // PRODUCTO NO ENCONTRADO
  // ======================================================

  if (!producto) {
    return (
      <main
        className="
          flex min-h-[75vh]
          items-center justify-center
          bg-[#F7F9FC] px-4 py-16
        "
      >
        <div
          className="
            w-full max-w-[600px]
            rounded-[28px]
            border border-[#E3E9F2]
            bg-white px-7 py-14
            text-center
            shadow-[0_12px_38px_rgba(23,29,99,0.06)]
          "
        >
          <div
            className="
              mx-auto flex h-16 w-16
              items-center justify-center
              rounded-[20px]
              bg-[#FFF3B9]
              text-[#171D63]
            "
          >
            <Icono tipo="buscar" size={28} />
          </div>

          <h1
            className="
              mt-6 text-[29px]
              font-black text-[#171D63]
            "
          >
            Producto no encontrado
          </h1>

          <p
            className="
              mt-3 text-[13px]
              leading-7 text-[#718098]
            "
          >
            No encontramos información sobre este producto.
            Puedes regresar al catálogo para seguir explorando.
          </p>

          <Link
            to="/productos"
            className="
              mt-7 inline-flex
              items-center justify-center
              rounded-[13px]
              bg-[#171D63]
              px-7 py-3.5
              text-[12px] font-bold
              text-white
              transition-colors
              hover:bg-[#2B368C]
            "
          >
            Volver al catálogo
          </Link>
        </div>
      </main>
    )
  }

  const categoria = obtenerCategoria(producto)

  const enlaceCategoria =
    `/productos?categoria=${encodeURIComponent(
      producto.categoria || ''
    )}`

  const enlaceSubcategoria =
    `${enlaceCategoria}&subcategoria=${encodeURIComponent(
      producto.subcategoria || ''
    )}`

  return (
    <main className="min-h-screen bg-[#F7F9FC]">

      {/* ==================================================
          RUTA DE NAVEGACIÓN
      ================================================== */}

      <div
        className="
          border-b border-[#E8ECF3]
          bg-white px-4 py-3.5
          sm:px-6 lg:px-10
        "
      >
        <nav
          aria-label="Ruta de navegación"
          className="
            mx-auto flex max-w-[1280px]
            items-center gap-2
            overflow-hidden text-[12px]
          "
        >
          <Link
            to="/"
            className="
              shrink-0 text-[#8190A6]
              hover:text-[#171D63]
            "
          >
            Inicio
          </Link>

          <span className="text-[#BBC5D4]">/</span>

          <Link
            to="/productos"
            className="
              shrink-0 text-[#8190A6]
              hover:text-[#171D63]
            "
          >
            Productos
          </Link>

          <span className="text-[#BBC5D4]">/</span>

          <span
            className="
              truncate font-bold text-[#171D63]
            "
          >
            {producto.nombre}
          </span>
        </nav>
      </div>

      {/* ==================================================
          CONTENIDO PRINCIPAL
      ================================================== */}

      <section
        className="
          px-4 pb-12 pt-6
          sm:px-6 lg:px-10
          lg:pb-16
        "
      >
        <div className="mx-auto max-w-[1280px]">

          {/* BOTÓN DE REGRESO SIN FLECHA */}

          <div className="mb-5">
            <Link
              to="/productos"
              className="
                inline-flex min-h-[43px]
                items-center justify-center
                rounded-[13px]
                border border-[#DCE4F0]
                bg-white px-5
                text-[12px] font-bold
                text-[#171D63]
                shadow-[0_4px_12px_rgba(23,29,99,0.04)]
                transition-all duration-300
                hover:border-[#171D63]
                hover:bg-[#F3F6FC]
                hover:shadow-[0_7px_18px_rgba(23,29,99,0.08)]
              "
            >
              Volver al catálogo
            </Link>
          </div>

          {/* ==================================================
              FICHA PRINCIPAL
          ================================================== */}

          <div
            className="
              grid overflow-hidden
              rounded-[28px]
              border border-[#E1E7F1]
              bg-white
              shadow-[0_14px_45px_rgba(23,29,99,0.065)]
              lg:grid-cols-[0.95fr_1.05fr]
            "
          >
            {/* IMAGEN */}

            <GaleriaProducto producto={producto} />

            {/* INFORMACIÓN */}

            <div
              className="
                flex flex-col
                px-6 py-8
                sm:px-9 sm:py-10
                lg:px-11 lg:py-11
              "
            >
              {/* ==================================================
                  CATEGORÍAS
                  Se eliminó "Ficha informativa"
                  y su línea amarilla.
              ================================================== */}

              <div className="flex flex-wrap gap-2">
                <Link
                  to={enlaceCategoria}
                  className="
                    rounded-full
                    bg-[#EEF2FA]
                    px-4 py-2
                    text-[11px] font-bold
                    text-[#171D63]
                    transition-colors
                    hover:bg-[#DFE7F6]
                  "
                >
                  {categoria}
                </Link>

                {producto.subcategoria && (
                  <Link
                    to={enlaceSubcategoria}
                    className="
                      rounded-full
                      border border-[#E2E8F1]
                      bg-white px-4 py-2
                      text-[11px] font-semibold
                      text-[#64738D]
                      transition-colors
                      hover:border-[#FFD400]
                      hover:text-[#171D63]
                    "
                  >
                    {producto.subcategoria}
                  </Link>
                )}
              </div>

              {/* NOMBRE */}

              <h1
                className="
                  mt-6 text-[34px]
                  font-black leading-[1.12]
                  tracking-[-0.035em]
                  text-[#171D63]
                  sm:text-[43px]
                  lg:text-[46px]
                "
              >
                {producto.nombre}
              </h1>

              {/* PRESENTACIÓN */}

              {producto.presentacion && (
                <div
                  className="
                    mt-5 flex items-center
                    gap-3 rounded-[16px]
                    border border-[#E6EAF2]
                    bg-[#F8FAFD]
                    px-4 py-3.5
                  "
                >
                  <div
                    className="
                      flex h-11 w-11 shrink-0
                      items-center justify-center
                      rounded-[13px]
                      bg-[#E9EEF8]
                      text-[#171D63]
                    "
                  >
                    <Icono tipo="capas" size={21} />
                  </div>

                  <div>
                    <p
                      className="
                        text-[10px] font-bold
                        uppercase tracking-[0.12em]
                        text-[#94A0B2]
                      "
                    >
                      Presentación
                    </p>

                    <p
                      className="
                        mt-1 text-[13px]
                        font-bold text-[#171D63]
                      "
                    >
                      {producto.presentacion}
                    </p>
                  </div>
                </div>
              )}

              {/* DESCRIPCIÓN */}

              <div className="mt-7">
                <h2
                  className="
                    text-[17px] font-black
                    text-[#171D63]
                  "
                >
                  Acerca de este producto
                </h2>

                <div
                  className="
                    mt-3 h-[3px] w-12
                    rounded-full bg-[#FFD400]
                  "
                />

                <p
                  className="
                    mt-4 text-[13px]
                    leading-[1.95]
                    text-[#65748D]
                  "
                >
                  {textoSeguro(
                    producto.descripcion,
                    'La información de este producto estará disponible próximamente.'
                  )}
                </p>
              </div>

              {/* INFORMACIÓN DESPLEGABLE */}

              <div className="mt-7 space-y-3">
                <Acordeon
                  titulo="Información general"
                  icono="informacion"
                >
                  <dl className="space-y-4">
                    <div
                      className="
                        flex flex-wrap
                        justify-between gap-2
                      "
                    >
                      <dt
                        className="
                          text-[12px]
                          text-[#8592A7]
                        "
                      >
                        Categoría
                      </dt>

                      <dd
                        className="
                          text-[12px] font-bold
                          text-[#171D63]
                        "
                      >
                        {categoria}
                      </dd>
                    </div>

                    <div
                      className="
                        flex flex-wrap
                        justify-between gap-2
                      "
                    >
                      <dt
                        className="
                          text-[12px]
                          text-[#8592A7]
                        "
                      >
                        Subcategoría
                      </dt>

                      <dd
                        className="
                          text-[12px] font-bold
                          text-[#171D63]
                        "
                      >
                        {textoSeguro(
                          producto.subcategoria,
                          'General'
                        )}
                      </dd>
                    </div>

                    <div
                      className="
                        flex flex-wrap
                        justify-between gap-2
                      "
                    >
                      <dt
                        className="
                          text-[12px]
                          text-[#8592A7]
                        "
                      >
                        Presentación
                      </dt>

                      <dd
                        className="
                          text-[12px] font-bold
                          text-[#171D63]
                        "
                      >
                        {textoSeguro(producto.presentacion)}
                      </dd>
                    </div>
                  </dl>
                </Acordeon>

                <Acordeon
                  titulo="Información importante"
                  icono="escudo"
                >
                  <p
                    className="
                      text-[12px] leading-[1.9]
                      text-[#69788F]
                    "
                  >
                    La información de este catálogo
                    tiene fines informativos y no
                    sustituye la orientación de un
                    profesional de la salud.
                  </p>
                </Acordeon>
              </div>

              {/* BOTONES */}

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Link
                  to="/productos"
                  className="
                    flex min-h-[47px]
                    items-center justify-center
                    rounded-[13px]
                    bg-[#171D63]
                    px-5 text-center
                    text-[12px] font-bold
                    text-white
                    transition-all duration-300
                    hover:bg-[#2B368C]
                    hover:shadow-[0_7px_18px_rgba(23,29,99,0.18)]
                  "
                >
                  Explorar productos
                </Link>

                <Link
                  to="/sucursales"
                  className="
                    flex min-h-[47px]
                    items-center justify-center
                    rounded-[13px]
                    border border-[#DCE4F0]
                    bg-white px-5
                    text-center text-[12px]
                    font-bold text-[#171D63]
                    transition-all duration-300
                    hover:border-[#171D63]
                    hover:bg-[#F4F6FB]
                  "
                >
                  Conocer sucursales
                </Link>
              </div>
            </div>
          </div>

          {/* ==================================================
              AVISO INFORMATIVO
          ================================================== */}

          <div
            className="
              mt-5 flex flex-col
              gap-4 rounded-[19px]
              border border-[#EFE4B7]
              bg-[#FFF9E5]
              px-5 py-5
              sm:flex-row sm:items-start
            "
          >
            <div
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-[13px]
                bg-[#FFF0B3]
                text-[#171D63]
              "
            >
              <Icono tipo="escudo" size={23} />
            </div>

            <div>
              <h3
                className="
                  text-[13px] font-black
                  text-[#171D63]
                "
              >
                Catálogo informativo
              </h3>

              <p
                className="
                  mt-1 text-[12px]
                  leading-[1.85]
                  text-[#786E4B]
                "
              >
                Este sitio presenta información general
                de productos. No muestra precios ni
                existencias y no permite realizar compras
                o solicitudes en línea. Para recibir
                orientación, puedes acudir a una de
                nuestras sucursales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          PRODUCTOS RELACIONADOS
      ================================================== */}

      {relacionados.length > 0 && (
        <section
          className="
            border-t border-[#E7EBF2]
            bg-white px-4 py-14
            sm:px-6 lg:px-10
          "
        >
          <div className="mx-auto max-w-[1280px]">
            <div
              className="
                mb-8 flex flex-wrap
                items-end justify-between gap-4
              "
            >
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <span
                    className="
                      h-[3px] w-8
                      rounded-full bg-[#FFD400]
                    "
                  />

                  <span
                    className="
                      text-[10px] font-black
                      uppercase tracking-[0.18em]
                      text-[#171D63]
                    "
                  >
                    Descubre más
                  </span>
                </div>

                <h2
                  className="
                    text-[28px] font-black
                    tracking-tight text-[#171D63]
                    sm:text-[34px]
                  "
                >
                  Productos relacionados
                </h2>

                <p
                  className="
                    mt-2 text-[12px]
                    leading-6 text-[#78869C]
                  "
                >
                  Conoce otros productos que forman
                  parte de esta categoría.
                </p>
              </div>

              <Link
                to={enlaceCategoria}
                className="
                  inline-flex min-h-[43px]
                  items-center justify-center
                  rounded-[12px]
                  border border-[#DFE5EF]
                  bg-[#F8FAFD]
                  px-5 text-[11px]
                  font-bold text-[#171D63]
                  transition-colors
                  hover:border-[#171D63]
                  hover:bg-white
                "
              >
                Explorar categoría
              </Link>
            </div>

            <div
              className="
                grid gap-6
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
              "
            >
              {relacionados.map((item) => (
                <ProductoRelacionado
                  key={item.id}
                  producto={item}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================================================
          BANNER INSTITUCIONAL
      ================================================== */}

      <section className="px-4 py-12 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1280px]">
          <div
            className="
              relative overflow-hidden
              rounded-[27px]
              bg-[#171D63]
              px-7 py-9
              sm:px-10 lg:px-12
            "
          >
            <div
              aria-hidden="true"
              className="
                absolute -right-16 -top-24
                h-[280px] w-[280px]
                rounded-full
                border-[40px] border-white/5
              "
            />

            <div
              aria-hidden="true"
              className="
                absolute -bottom-24 right-[15%]
                h-[230px] w-[230px]
                rounded-full
                bg-[#FFD400]/10 blur-xl
              "
            />

            <div
              className="
                relative flex flex-col
                items-start gap-6
                md:flex-row md:items-center
              "
            >
              <div
                className="
                  flex h-14 w-14 shrink-0
                  items-center justify-center
                  rounded-[17px]
                  bg-[#FFD400]
                  text-[#171D63]
                "
              >
                <Icono tipo="escudo" size={27} />
              </div>

              <div className="flex-1">
                <p
                  className="
                    text-[10px] font-black
                    uppercase tracking-[0.18em]
                    text-[#FFD400]
                  "
                >
                  Farmacia Sagrado Corazón
                </p>

                <h2
                  className="
                    mt-2 text-[25px]
                    font-black leading-tight
                    text-white
                    sm:text-[29px]
                  "
                >
                  Cuidamos de ti y tu familia
                </h2>

                <p
                  className="
                    mt-3 max-w-[650px]
                    text-[12px] leading-7
                    text-white/75
                  "
                >
                  Conoce nuestras sucursales,
                  nuestra historia y los productos
                  que forman parte de nuestro
                  catálogo informativo.
                </p>
              </div>

              <Link
                to="/nosotros"
                className="
                  inline-flex min-h-[46px]
                  shrink-0 items-center
                  justify-center rounded-[13px]
                  bg-[#FFD400]
                  px-6 text-[12px]
                  font-black text-[#171D63]
                  transition-colors
                  hover:bg-[#FFE45C]
                "
              >
                Conoce nuestra farmacia
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
