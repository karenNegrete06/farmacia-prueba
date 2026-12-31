
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { branches } from '../data/branches'

// ============================================
// ICONOS
// ============================================

function Icon({ name, className = 'h-5 w-5' }) {
  const icons = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s6-5.3 6-11a6 6 0 1 0-12 0c0 5.7 6 11 6 11Z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    phone: (
      <path d="M5.5 3.5 9 3l2 5-2.5 1.8a15.5 15.5 0 0 0 5.7 5.7L16 13l5 2-.5 3.5A2.5 2.5 0 0 1 18 21C9.7 21 3 14.3 3 6a2.5 2.5 0 0 1 2.5-2.5Z" />
    ),
    store: (
      <>
        <path d="M4 10v10h16V10" />
        <path d="M3 10 5 4h14l2 6" />
        <path d="M3 10a3 3 0 0 0 5 2 3 3 0 0 0 4 0 3 3 0 0 0 4 0 3 3 0 0 0 5-2" />
        <path d="M9 20v-5h6v5" />
      </>
    ),
    navigation: (
      <path d="m21 3-7.5 18-2.8-7.7L3 10.5 21 3Z" />
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m14 7 5 5-5 5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5" />
        <path d="M12 8h.01" />
      </>
    ),
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}

// ============================================
// ENLACES Y MAPA
// ============================================

function tieneCoordenadas(sucursal) {
  return (
    Number.isFinite(sucursal.lat) &&
    Number.isFinite(sucursal.lng)
  )
}

function obtenerDireccionCompleta(sucursal) {
  return `${sucursal.direccion}, ${sucursal.municipio}, México`
}

function obtenerEnlaceMaps(sucursal) {
  if (tieneCoordenadas(sucursal)) {
    return (
      'https://www.google.com/maps/dir/?api=1' +
      `&destination=${sucursal.lat}%2C${sucursal.lng}`
    )
  }

  return (
    'https://www.google.com/maps/search/?api=1' +
    `&query=${encodeURIComponent(obtenerDireccionCompleta(sucursal))}`
  )
}

function obtenerMapa(sucursal) {
  if (!tieneCoordenadas(sucursal)) return null

  const { lat, lng } = sucursal
  const margen = 0.006

  const bbox = [
    lng - margen,
    lat - margen,
    lng + margen,
    lat + margen,
  ].join(',')

  return (
    'https://www.openstreetmap.org/export/embed.html' +
    `?bbox=${encodeURIComponent(bbox)}` +
    '&layer=mapnik' +
    `&marker=${encodeURIComponent(`${lat},${lng}`)}`
  )
}

// ============================================
// TARJETA DE SUCURSAL
// ============================================

function SucursalCard({
  sucursal,
  activa,
  onSeleccionar,
}) {
  return (
    <article
      className={`
        group overflow-hidden rounded-[24px]
        border bg-white transition-all duration-300
        ${
          activa
            ? 'border-[#171D63] shadow-[0_15px_40px_rgba(23,29,99,0.12)]'
            : 'border-[#E3E7ED] hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(23,29,99,0.08)]'
        }
      `}
    >
      {/* FOTO */}

      <div className="relative h-[190px] overflow-hidden bg-[#EEF1F5]">
        {sucursal.imagen ? (
          <img
            src={sucursal.imagen}
            alt={sucursal.nombre}
            className="
              h-full w-full object-cover
              transition duration-500
              group-hover:scale-[1.03]
            "
          />
        ) : (
          <div
            className="
              absolute inset-0 flex items-center justify-center
              bg-gradient-to-br from-[#F0F2F6] to-[#E3E8EE]
            "
          >
            <div className="text-center">
              <Icon
                name="store"
                className="mx-auto h-8 w-8 text-[#A0A9B6]"
              />

              <p
                className="
                  mt-3 text-[8px] font-bold uppercase
                  tracking-[0.13em] text-[#A0A9B6]
                "
              >
                Foto de sucursal
              </p>
            </div>
          </div>
        )}

        {/* ETIQUETA */}

        <div
          className="
            absolute left-4 top-4 rounded-full
            bg-white/95 px-3 py-1.5
            shadow-sm backdrop-blur
          "
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FFD400]" />

            <span className="text-[8px] font-black text-[#171D63]">
              {sucursal.nombre}
            </span>
          </div>
        </div>

        {activa && (
          <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-[#FFD400]" />
        )}
      </div>

      {/* INFORMACIÓN */}

      <div className="p-5">
        <div className="flex items-start gap-3">
          <div
            className="
              mt-0.5 flex h-9 w-9 shrink-0
              items-center justify-center rounded-[11px]
              bg-[#FFF5B8] text-[#171D63]
            "
          >
            <Icon name="pin" className="h-4 w-4" />
          </div>

          <div>
            <h3 className="text-[14px] font-black text-[#171D63]">
              {sucursal.nombre}
            </h3>

            <p className="mt-1 text-[10px] leading-5 text-[#8792A3]">
              {obtenerDireccionCompleta(sucursal)}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#EEF0F4] pt-4">
          <div className="flex items-start gap-2">
            <Icon
              name="clock"
              className="h-5 w-5 shrink-0 text-[#171D63]"
            />

            <div>
              <p
                className="
                  text-[8px] font-black uppercase
                  tracking-[0.1em] text-[#A0A9B6]
                "
              >
                Horario
              </p>

              <p className="mt-1 text-[10px] font-bold text-[#171D63]">
                {sucursal.horario}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Icon
              name="phone"
              className="h-5 w-5 shrink-0 text-[#171D63]"
            />

            <div>
              <p
                className="
                  text-[8px] font-black uppercase
                  tracking-[0.1em] text-[#A0A9B6]
                "
              >
                Teléfono
              </p>

              {sucursal.telefono ? (
                <a
                  href={`tel:${sucursal.telefono}`}
                  className="
                    mt-1 block text-[10px] font-bold
                    text-[#171D63] hover:underline
                  "
                >
                  {sucursal.telefono}
                </a>
              ) : (
                <p className="mt-1 text-[10px] font-bold text-[#171D63]">
                  Por confirmar
                </p>
              )}
            </div>
          </div>
        </div>

        {/* SELECCIÓN */}

        <button
          type="button"
          onClick={() => onSeleccionar(sucursal.id)}
          className={`
            mt-5 flex w-full items-center
            justify-between rounded-[12px]
            px-4 py-3 text-[10px]
            font-black transition-all duration-300
            active:scale-[0.98]
            ${
              activa
                ? 'bg-[#171D63] text-white'
                : 'bg-[#F5F7FA] text-[#171D63] hover:bg-[#171D63] hover:text-white'
            }
          `}
        >
          {activa
            ? 'Sucursal seleccionada'
            : 'Ver esta sucursal'}

          {activa ? (
            <Icon name="check" className="h-4 w-4" />
          ) : (
            <Icon name="arrow" className="h-4 w-4" />
          )}
        </button>
      </div>
    </article>
  )
}

// ============================================
// PÁGINA PRINCIPAL
// ============================================

export default function Branches() {
  const [busqueda, setBusqueda] = useState('')
  const [seleccionada, setSeleccionada] = useState(
    branches[0]?.id ?? null
  )
  const [mensaje, setMensaje] = useState('')

  const resultados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase()

    if (!termino) return branches

    return branches.filter((sucursal) =>
      [
        sucursal.nombre,
        sucursal.direccion,
        sucursal.municipio,
      ]
        .join(' ')
        .toLowerCase()
        .includes(termino)
    )
  }, [busqueda])

  const sucursalSeleccionada =
    branches.find(
      (sucursal) => sucursal.id === seleccionada
    ) ?? branches[0] ?? null

  const mapaUrl = sucursalSeleccionada
    ? obtenerMapa(sucursalSeleccionada)
    : null

  const seleccionarSucursal = (id) => {
    setSeleccionada(id)
    setMensaje('')
  }

  const usarUbicacion = () => {
    setMensaje('')

    if (!navigator.geolocation) {
      setMensaje(
        'Tu navegador no permite obtener la ubicación.'
      )
      return
    }

    navigator.geolocation.getCurrentPosition(
      (posicion) => {
        const { latitude, longitude } = posicion.coords

        const url =
          'https://www.google.com/maps/search/?api=1' +
          `&query=${encodeURIComponent(
            `farmacias cerca de ${latitude},${longitude}`
          )}`

        window.open(
          url,
          '_blank',
          'noopener,noreferrer'
        )
      },
      () => {
        setMensaje(
          'No pudimos obtener tu ubicación. Puedes seleccionar una sucursal manualmente.'
        )
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
      }
    )
  }

  return (
    <main className="min-h-screen bg-white">

      {/* ============================================
          HERO ORIGINAL
      ============================================ */}

      <section className="relative overflow-hidden bg-[#F7F8FC]">
        <div
          className="
            mx-auto grid min-h-[455px]
            max-w-[1400px]
            lg:grid-cols-[0.95fr_1.05fr]
          "
        >
          {/* CONTENIDO */}

          <div
            className="
              relative z-10 flex items-center
              px-5 py-12 sm:px-8
              lg:px-12 xl:px-16
            "
          >
            <div className="w-full max-w-[610px]">

              {/* RUTA */}

              <div className="mb-7 flex items-center gap-2 text-[11px]">
                <Link
                  to="/"
                  className="
                    font-semibold text-[#929CAB]
                    transition hover:text-[#171D63]
                  "
                >
                  Inicio
                </Link>

                <span className="text-[#C1C8D2]">/</span>

                <span className="font-bold text-[#171D63]">
                  Sucursales
                </span>
              </div>

              {/* ETIQUETA */}

              <div className="flex items-center gap-3">
                <span className="h-[3px] w-9 rounded-full bg-[#FFD400]" />

                <p
                  className="
                    text-[9px] font-black uppercase
                    tracking-[0.2em] text-[#171D63]
                  "
                >
                  Encuentra tu farmacia
                </p>
              </div>

              {/* TÍTULO */}

              <h1
                className="
                  mt-4 text-[39px] font-black
                  leading-[1.05] tracking-[-0.035em]
                  text-[#171D63]
                  sm:text-[50px] xl:text-[58px]
                "
              >
                Una sucursal

                <span className="block">
                  siempre{' '}

                  <span className="relative inline-block">
                    cerca de ti

                    <span
                      className="
                        absolute -bottom-1 left-0
                        h-[5px] w-full rounded-full
                        bg-[#FFD400]/70
                      "
                    />
                  </span>
                </span>
              </h1>

              <p
                className="
                  mt-5 max-w-[530px]
                  text-[12px] leading-6
                  text-[#6F7D92]
                "
              >
                Consulta nuestras ubicaciones, horarios y
                formas de contacto para encontrar la sucursal
                más conveniente para ti.
              </p>

              {/* BUSCADOR */}

              <div
                className="
                  mt-7 flex max-w-[590px]
                  flex-col gap-2 sm:flex-row
                "
              >
                <div className="relative flex-1">
                  <span
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2 text-[#8D98A9]
                    "
                  >
                    <Icon name="search" />
                  </span>

                  <input
                    type="search"
                    value={busqueda}
                    onChange={(e) =>
                      setBusqueda(e.target.value)
                    }
                    placeholder="Buscar sucursal..."
                    aria-label="Buscar sucursal"
                    className="
                      h-[52px] w-full rounded-[14px]
                      border border-[#DFE4EC] bg-white
                      pl-12 pr-4 text-[11px]
                      font-semibold text-[#171D63]
                      outline-none
                      shadow-[0_7px_22px_rgba(23,29,99,0.04)]
                      transition
                      placeholder:font-medium
                      placeholder:text-[#A6AFBC]
                      focus:border-[#171D63]/40
                    "
                  />
                </div>

                <button
                  type="button"
                  onClick={usarUbicacion}
                  className="
                    flex h-[52px] items-center
                    justify-center gap-2
                    rounded-[14px] bg-[#171D63]
                    px-5 text-[10px]
                    font-black text-white
                    transition hover:bg-[#252D78]
                  "
                >
                  <Icon
                    name="navigation"
                    className="h-4 w-4"
                  />

                  Usar mi ubicación
                </button>
              </div>

              {mensaje && (
                <p
                  role="status"
                  className="
                    mt-3 max-w-[570px]
                    text-[10px] leading-5
                    text-[#8792A3]
                  "
                >
                  {mensaje}
                </p>
              )}
            </div>
          </div>

          {/* ============================================
              IMAGEN HERO
          ============================================ */}

          <div
            className="
              relative hidden min-h-[455px]
              overflow-hidden lg:block
            "
          >
            {/* 
              Aquí agregaremos la fotografía real
              de una sucursal cuando la tengas.
            */}

            <div
              className="
                absolute inset-0
                bg-gradient-to-br
                from-[#E7EBF2] via-[#F2F4F8]
                to-[#DDE3EB]
              "
            />

            <div
              className="
                absolute inset-0
                flex items-center justify-center
              "
            >
              <div className="text-center">
                <div
                  className="
                    mx-auto flex h-[88px] w-[88px]
                    items-center justify-center
                    rounded-full bg-white
                    text-[#171D63]
                    shadow-[0_18px_45px_rgba(23,29,99,0.10)]
                  "
                >
                  <Icon
                    name="store"
                    className="h-9 w-9"
                  />
                </div>

                <p
                  className="
                    mt-4 text-[10px] font-black
                    uppercase tracking-[0.16em]
                    text-[#171D63]
                  "
                >
                  Fotografía de la farmacia
                </p>

                <p className="mt-2 text-[9px] text-[#929CAB]">
                  Aquí colocaremos una imagen real
                </p>
              </div>
            </div>

            {/* CURVA ORIGINAL */}

            <div
              className="
                absolute -left-[150px] top-[-10%]
                h-[120%] w-[210px]
                rounded-[50%] bg-[#F7F8FC]
              "
            />

            {/* LÍNEA AMARILLA */}

            <div
              className="
                absolute bottom-0 right-0
                h-[8px] w-[46%]
                bg-[#FFD400]
              "
            />

            {/* ETIQUETA */}

            <div
              className="
                absolute bottom-7 right-7
                rounded-[16px] bg-white/95
                px-5 py-4
                shadow-[0_12px_35px_rgba(23,29,99,0.12)]
                backdrop-blur
              "
            >
              <div className="flex items-center gap-3">
                <span
                  className="
                    flex h-9 w-9 items-center
                    justify-center rounded-full
                    bg-[#FFD400] text-[#171D63]
                  "
                >
                  <Icon
                    name="pin"
                    className="h-4 w-4"
                  />
                </span>

                <div>
                  <p className="text-[9px] font-black text-[#171D63]">
                    Estamos cerca de ti
                  </p>

                  <p className="mt-1 text-[8px] text-[#8C97A7]">
                    Consulta nuestras ubicaciones
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          TARJETAS DE SUCURSALES
      ============================================ */}

      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1280px]">

          <div
            className="
              mb-9 flex flex-col gap-4
              md:flex-row md:items-end
              md:justify-between
            "
          >
            <div>
              <p
                className="
                  text-[9px] font-black uppercase
                  tracking-[0.18em] text-[#C5A500]
                "
              >
                Nuestras ubicaciones
              </p>

              <h2
                className="
                  mt-2 text-[29px] font-black
                  tracking-tight text-[#171D63]
                  sm:text-[36px]
                "
              >
                Encuentra tu sucursal
              </h2>

              <p className="mt-2 text-[11px] text-[#7E8999]">
                Selecciona una para consultar su información.
              </p>
            </div>

            <p className="text-[10px] font-bold text-[#9AA4B2]">
              {resultados.length}{' '}
              {resultados.length === 1
                ? 'sucursal'
                : 'sucursales'}
            </p>
          </div>

          {resultados.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {resultados.map((sucursal) => (
                <SucursalCard
                  key={sucursal.id}
                  sucursal={sucursal}
                  activa={seleccionada === sucursal.id}
                  onSeleccionar={seleccionarSucursal}
                />
              ))}
            </div>
          ) : (
            <div
              className="
                rounded-[22px] border border-dashed
                border-[#D4DAE3] bg-[#F8F9FB]
                py-12 text-center
              "
            >
              <div className="flex justify-center text-[#A0A9B6]">
                <Icon name="search" />
              </div>

              <h3 className="mt-4 text-[13px] font-black text-[#171D63]">
                No encontramos sucursales
              </h3>

              <button
                type="button"
                onClick={() => setBusqueda('')}
                className="
                  mt-3 text-[10px] font-black
                  text-[#C3A000] hover:underline
                "
              >
                Mostrar todas
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ============================================
          MAPA REAL
      ============================================ */}

      <section
        id="mapa-sucursales"
        className="
          scroll-mt-20 bg-[#F6F7FA]
          px-5 py-16 sm:px-8 lg:px-10
        "
      >
        <div className="mx-auto max-w-[1280px]">

          <div className="mb-7 max-w-[600px]">
            <p
              className="
                text-[9px] font-black uppercase
                tracking-[0.18em] text-[#C5A500]
              "
            >
              Ubicación
            </p>

            <h2
              className="
                mt-2 text-[29px] font-black
                text-[#171D63] sm:text-[35px]
              "
            >
              Encuéntranos fácilmente
            </h2>

            <p className="mt-2 text-[11px] leading-5 text-[#7E8999]">
              Consulta la ubicación de la sucursal seleccionada.
            </p>
          </div>

          {/* MAPA */}

          <div
            className="
              relative overflow-hidden
              rounded-[26px]
              border border-[#DDE3EA]
              bg-[#E8EDF1]
              shadow-[0_15px_40px_rgba(23,29,99,0.07)]
            "
          >
            {mapaUrl ? (
              <iframe
                key={sucursalSeleccionada.id}
                title={`Mapa de ${sucursalSeleccionada.nombre}`}
                src={mapaUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="
                  block h-[450px] w-full border-0
                  sm:h-[520px]
                "
              />
            ) : (
              <div
                className="
                  flex h-[450px] items-center
                  justify-center bg-gradient-to-br
                  from-[#E7EBF2] to-[#DDE3EB]
                  px-6 text-center
                  sm:h-[520px]
                "
              >
                <div className="max-w-[350px]">
                  <div
                    className="
                      mx-auto flex h-16 w-16
                      items-center justify-center
                      rounded-full bg-white
                      text-[#171D63] shadow-md
                    "
                  >
                    <Icon
                      name="pin"
                      className="h-7 w-7"
                    />
                  </div>

                  <h3
                    className="
                      mt-4 text-[17px] font-black
                      text-[#171D63]
                    "
                  >
                    Ubicación pendiente
                  </h3>

                  <p
                    className="
                      mt-2 text-[11px] leading-5
                      text-[#7E8999]
                    "
                  >
                    Todavía no tenemos las coordenadas
                    exactas de esta sucursal.
                    Puedes buscar su dirección en Google Maps.
                  </p>
                </div>
              </div>
            )}

            {/* AVISO */}

            <div
              className="
                absolute right-4 top-4
                rounded-full bg-white/95
                px-4 py-2 shadow-sm
              "
            >
              <p className="text-[9px] font-black text-[#171D63]">
                {mapaUrl
                  ? 'Punto provisional'
                  : 'Coordenadas pendientes'}
              </p>
            </div>
          </div>

          {/* INFORMACIÓN BAJO EL MAPA */}

          {sucursalSeleccionada && (
            <div
              className="
                mt-5 flex flex-col gap-5
                rounded-[20px] border border-[#E3E7ED]
                bg-white p-5
                shadow-[0_8px_25px_rgba(23,29,99,0.04)]
                md:flex-row md:items-center
                md:justify-between
              "
            >
              <div className="flex items-start gap-3">
                <span
                  className="
                    flex h-11 w-11 shrink-0
                    items-center justify-center
                    rounded-[12px]
                    bg-[#FFD400] text-[#171D63]
                  "
                >
                  <Icon
                    name="store"
                    className="h-5 w-5"
                  />
                </span>

                <div>
                  <p
                    className="
                      text-[9px] font-black uppercase
                      tracking-[0.1em] text-[#B49A00]
                    "
                  >
                    Sucursal seleccionada
                  </p>

                  <h3 className="mt-1 text-[16px] font-black text-[#171D63]">
                    {sucursalSeleccionada.nombre}
                  </h3>

                  <p className="mt-2 text-[11px] leading-5 text-[#8792A3]">
                    {obtenerDireccionCompleta(
                      sucursalSeleccionada
                    )}
                  </p>

                  {!mapaUrl && (
                    <p className="mt-2 text-[10px] text-[#A08300]">
                      Ubicación exacta pendiente de confirmar.
                    </p>
                  )}
                </div>
              </div>

              <a
                href={obtenerEnlaceMaps(
                  sucursalSeleccionada
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex shrink-0
                  items-center justify-center gap-2
                  rounded-[12px] bg-[#171D63]
                  px-6 py-3.5
                  text-[11px] font-black text-white
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:bg-[#252D78]
                  hover:shadow-lg
                "
              >
                <Icon
                  name="navigation"
                  className="h-4 w-4"
                />

                {mapaUrl
                  ? 'Cómo llegar'
                  : 'Buscar dirección'}

                <Icon
                  name="arrow"
                  className="h-4 w-4"
                />
              </a>
            </div>
          )}

          <p
            className="
              mt-4 flex items-start gap-2
              text-[10px] leading-5
              text-[#8792A3]
            "
          >
            <Icon
              name="info"
              className="mt-0.5 h-4 w-4 shrink-0"
            />

            La primera ubicación utiliza el punto que nos
            compartiste. Las demás coordenadas todavía
            están pendientes de confirmar.
          </p>
        </div>
      </section>

      {/* ============================================
          BENEFICIOS ORIGINALES
      ============================================ */}

      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1100px]">

          <div className="mb-9 text-center">
            <p
              className="
                text-[9px] font-black uppercase
                tracking-[0.18em] text-[#C5A500]
              "
            >
              Pensado para ti
            </p>

            <h2
              className="
                mt-2 text-[28px] font-black
                text-[#171D63]
              "
            >
              Tu salud, más cerca de ti
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-3">

            {/* BENEFICIO 1 */}

            <div className="text-center">
              <div
                className="
                  mx-auto flex h-14 w-14
                  items-center justify-center
                  rounded-full bg-[#FFF3A9]
                  text-[#171D63]
                "
              >
                <Icon name="pin" />
              </div>

              <h3 className="mt-4 text-[12px] font-black text-[#171D63]">
                Encuentra tu sucursal
              </h3>

              <p
                className="
                  mx-auto mt-2 max-w-[260px]
                  text-[10px] leading-5
                  text-[#8792A3]
                "
              >
                Consulta nuestras ubicaciones y elige
                la más conveniente.
              </p>
            </div>

            {/* BENEFICIO 2 */}

            <div className="text-center">
              <div
                className="
                  mx-auto flex h-14 w-14
                  items-center justify-center
                  rounded-full bg-[#EEF0FF]
                  text-[#171D63]
                "
              >
                <Icon name="search" />
              </div>

              <h3 className="mt-4 text-[12px] font-black text-[#171D63]">
                Consulta productos
              </h3>

              <p
                className="
                  mx-auto mt-2 max-w-[260px]
                  text-[10px] leading-5
                  text-[#8792A3]
                "
              >
                Explora nuestro catálogo antes de
                visitar la farmacia.
              </p>
            </div>

            {/* BENEFICIO 3 */}

            <div className="text-center">
              <div
                className="
                  mx-auto flex h-14 w-14
                  items-center justify-center
                  rounded-full bg-[#FFF3A9]
                  text-[#171D63]
                "
              >
                <Icon name="store" />
              </div>

              <h3 className="mt-4 text-[12px] font-black text-[#171D63]">
                Recoge en tienda
              </h3>

              <p
                className="
                  mx-auto mt-2 max-w-[260px]
                  text-[10px] leading-5
                  text-[#8792A3]
                "
              >
                Próximamente podrás solicitar productos
                para recogerlos en la sucursal elegida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          CTA ORIGINAL
      ============================================ */}

      <section className="px-5 pb-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1280px]">
          <div
            className="
              relative overflow-hidden
              rounded-[25px] bg-[#171D63]
              px-7 py-9 sm:px-10 lg:px-12
            "
          >
            <div
              className="
                absolute bottom-0 right-0
                h-full w-[7px] bg-[#FFD400]
              "
            />

            <div
              className="
                relative flex flex-col gap-6
                md:flex-row md:items-center
                md:justify-between
              "
            >
              <div>
                <p
                  className="
                    text-[8px] font-black uppercase
                    tracking-[0.16em] text-[#FFD400]
                  "
                >
                  Antes de visitarnos
                </p>

                <h2 className="mt-2 text-[23px] font-black text-white">
                  ¿Buscas algún producto?
                </h2>

                <p className="mt-2 text-[10px] text-white/60">
                  Consulta nuestro catálogo y encuentra
                  lo que necesitas.
                </p>
              </div>

              <Link
                to="/productos"
                className="
                  group inline-flex shrink-0
                  items-center justify-center gap-3
                  rounded-full bg-[#FFD400]
                  px-6 py-3.5
                  text-[10px] font-black
                  text-[#171D63]
                  transition hover:bg-[#FFE35B]
                "
              >
                Ver catálogo

                <span
                  className="
                    transition-transform
                    group-hover:translate-x-1
                  "
                >
                  <Icon
                    name="arrow"
                    className="h-4 w-4"
                  />
                </span>
              </Link>
            </div>
          </div>

          <p
            className="
              mt-5 text-center text-[9px]
              leading-4 text-[#A0A8B4]
            "
          >
            Las direcciones corresponden a la información
            proporcionada para Farmacia Sagrado Corazón
            de Jesús Siglo XXI. Los horarios, teléfonos,
            fotografías y coordenadas restantes están
            pendientes de confirmar.
          </p>
        </div>
      </section>
    </main>
  )
}
