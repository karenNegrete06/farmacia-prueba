
import { useEffect, useState } from 'react'
import {
  Link,
  Navigate,
  useNavigate,
  useSearchParams,
} from 'react-router-dom'

// =====================================
// SUCURSALES
// =====================================

const SUCURSALES = [
  'Reforma Norte N.º 104',
  'Reforma Norte N.º 401-C',
  'Reforma Norte N.º 166',
]

// =====================================
// OPCIONES DEL PERFIL
// =====================================

const OPCIONES = [
  { id: 'datos', nombre: 'Mis datos', icono: 'user' },
  {
    id: 'solicitudes',
    nombre: 'Mis solicitudes',
    icono: 'package',
  },
  { id: 'sucursal', nombre: 'Mi sucursal', icono: 'pin' },
  { id: 'seguridad', nombre: 'Seguridad', icono: 'shield' },
]

// =====================================
// ICONOS
// =====================================

function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    package: (
      <>
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="M3 7v10l9 5 9-5V7M12 12v10" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    shield: (
      <>
        <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    logout: (
      <>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <path d="m16 17 5-5-5-5M21 12H9" />
      </>
    ),
    arrow: <path d="m9 18 6-6-6-6" />,
    edit: (
      <>
        <path d="M12 20h9" />
        <path d="m16 4 4 4-12 12H4v-4L16 4Z" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: (
      <path d="M6 3h4l2 5-3 2a15 15 0 0 0 5 5l2-3 5 2v4c0 2-2 3-4 3C9 21 3 15 3 7c0-2 1-4 3-4Z" />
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
      {paths[name]}
    </svg>
  )
}

// =====================================
// OBTENER USUARIO
// =====================================

function obtenerUsuario() {
  try {
    const guardado = localStorage.getItem(
      'farmacia_usuario'
    )

    return guardado ? JSON.parse(guardado) : null
  } catch {
    return null
  }
}

function obtenerNombre(usuario) {
  return (
    usuario?.nombre ||
    usuario?.name ||
    usuario?.nombres ||
    'Cliente'
  )
}

function obtenerCorreo(usuario) {
  return usuario?.correo || usuario?.email || ''
}

function obtenerIniciales(nombre) {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase())
    .join('')
}

// =====================================
// CAMPO DE INFORMACIÓN
// =====================================

function Campo({ titulo, valor, icono }) {
  return (
    <div
      className="
        rounded-[15px]
        border border-[#E6EAF1]
        bg-[#FAFBFD]
        px-4 py-4
      "
    >
      <div className="flex items-center gap-2 text-[#929BAB]">
        {icono && (
          <Icon name={icono} className="h-4 w-4" />
        )}

        <span className="text-[11px] font-bold">
          {titulo}
        </span>
      </div>

      <p
        className="
          mt-2 break-words
          text-[13px] font-bold
          text-[#171D63]
        "
      >
        {valor || 'No registrado'}
      </p>
    </div>
  )
}

// =====================================
// PERFIL
// =====================================

export default function Profile() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const [usuario, setUsuario] = useState(obtenerUsuario)

  const seccionURL = searchParams.get('seccion')

  const seccionInicial = OPCIONES.some(
    (opcion) => opcion.id === seccionURL
  )
    ? seccionURL
    : 'datos'

  const [seccion, setSeccion] = useState(seccionInicial)
  const [editando, setEditando] = useState(false)
  const [mensaje, setMensaje] = useState('')

  const [formulario, setFormulario] = useState({
    nombre: obtenerNombre(usuario),
    correo: obtenerCorreo(usuario),
    telefono: usuario?.telefono || '',
  })

  const [sucursal, setSucursal] = useState(() => {
    return (
      localStorage.getItem(
        'farmacia_sucursal_preferida'
      ) || ''
    )
  })

  // =====================================
  // SINCRONIZAR SECCIÓN CON URL
  // =====================================

  useEffect(() => {
    setSeccion(seccionInicial)
    setMensaje('')
    setEditando(false)
  }, [seccionInicial])

  // =====================================
  // SINCRONIZAR DATOS DEL USUARIO
  // =====================================

  useEffect(() => {
    if (!usuario) return

    setFormulario({
      nombre: obtenerNombre(usuario),
      correo: obtenerCorreo(usuario),
      telefono: usuario.telefono || '',
    })
  }, [usuario])

  // =====================================
  // CAMBIAR SECCIÓN
  // =====================================

  const cambiarSeccion = (id) => {
    setSeccion(id)
    setMensaje('')
    setEditando(false)

    if (id === 'datos') {
      setSearchParams({})
    } else {
      setSearchParams({ seccion: id })
    }
  }

  // =====================================
  // GUARDAR DATOS
  // =====================================

  const guardarDatos = (e) => {
    e.preventDefault()

    if (!formulario.nombre.trim()) {
      setMensaje('Escribe tu nombre para continuar.')
      return
    }

    const actualizado = {
      ...usuario,
      nombre: formulario.nombre.trim(),
      telefono: formulario.telefono.trim(),
    }

    localStorage.setItem(
      'farmacia_usuario',
      JSON.stringify(actualizado)
    )

    setUsuario(actualizado)
    setEditando(false)

    window.dispatchEvent(
      new Event('farmacia-auth-change')
    )

    setMensaje(
      'Tus datos se actualizaron en este navegador.'
    )
  }

  // =====================================
  // GUARDAR SUCURSAL
  // =====================================

  const guardarSucursal = () => {
    if (!sucursal) return

    localStorage.setItem(
      'farmacia_sucursal_preferida',
      sucursal
    )

    setMensaje(
      'Tu sucursal preferida se guardó correctamente.'
    )
  }

  // =====================================
  // CERRAR SESIÓN
  // =====================================

  const cerrarSesion = () => {
    localStorage.removeItem('farmacia_usuario')
    localStorage.removeItem(
      'farmacia_recordar_usuario'
    )

    window.dispatchEvent(
      new Event('farmacia-auth-change')
    )

    navigate('/', { replace: true })
  }

  // =====================================
  // PROTEGER PÁGINA
  // =====================================

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  const nombre = obtenerNombre(usuario)
  const correo = obtenerCorreo(usuario)

  return (
    <main className="min-h-screen bg-[#F6F8FC] pb-20">

      {/* =====================================
          ENCABEZADO
      ====================================== */}

      <section
        className="
          relative overflow-hidden
          bg-[#171D63]
          px-5 pb-24 pt-12
          text-white sm:px-8
        "
      >
        <div
          className="
            absolute -right-24 -top-32
            h-[350px] w-[350px]
            rounded-full
            border-[70px] border-white/[0.04]
          "
        />

        <div
          className="
            absolute bottom-0 right-[20%]
            h-1.5 w-48 bg-[#FFD400]
          "
        />

        <div className="relative mx-auto max-w-[1200px]">
          <div className="flex items-center gap-2 text-[11px]">
            <Link
              to="/"
              className="text-white/60 hover:text-white"
            >
              Inicio
            </Link>

            <Icon
              name="arrow"
              className="h-3 w-3 text-white/40"
            />

            <span className="font-bold text-[#FFD400]">
              Mi cuenta
            </span>
          </div>

          <p
            className="
              mt-9 text-[10px] font-black
              uppercase tracking-[0.22em]
              text-[#FFD400]
            "
          >
            Farmacia Sagrado Corazón
          </p>

          <h1
            className="
              mt-3 text-[34px]
              font-black tracking-tight
              sm:text-[44px]
            "
          >
            Mi cuenta
          </h1>

          <p
            className="
              mt-2 max-w-[520px]
              text-[12px] leading-6
              text-white/65
            "
          >
            Consulta tus datos, solicitudes y sucursal
            preferida desde un solo lugar.
          </p>
        </div>
      </section>

      {/* =====================================
          CONTENIDO PRINCIPAL
      ====================================== */}

      <div
        className="
          relative mx-auto -mt-12
          grid max-w-[1200px]
          gap-6 px-5 sm:px-8
          lg:grid-cols-[285px_minmax(0,1fr)]
        "
      >

        {/* =====================================
            MENÚ LATERAL
        ====================================== */}

        <aside
          className="
            self-start overflow-hidden
            rounded-[22px]
            border border-[#E5EAF2]
            bg-white
            shadow-[0_12px_40px_rgba(23,29,99,0.07)]
          "
        >
          <div
            className="
              border-b border-[#EDF0F5] p-6
            "
          >
            <div className="flex items-center gap-3">
              <div
                className="
                  flex h-14 w-14 shrink-0
                  items-center justify-center
                  rounded-[17px]
                  bg-[#171D63]
                  text-[19px] font-black
                  text-[#FFD400]
                "
              >
                {obtenerIniciales(nombre) || 'C'}
              </div>

              <div className="min-w-0">
                <p
                  className="
                    truncate text-[14px]
                    font-black text-[#171D63]
                  "
                >
                  {nombre}
                </p>

                <p
                  className="
                    mt-1 truncate text-[10px]
                    text-[#8D98A8]
                  "
                >
                  {correo || 'Mi cuenta'}
                </p>
              </div>
            </div>
          </div>

          <nav
            aria-label="Secciones de mi cuenta"
            className="
              grid grid-cols-2 gap-2 p-3
              sm:grid-cols-4 lg:grid-cols-1
            "
          >
            {OPCIONES.map((opcion) => {
              const activa = seccion === opcion.id

              return (
                <button
                  key={opcion.id}
                  type="button"
                  onClick={() =>
                    cambiarSeccion(opcion.id)
                  }
                  className={`
                    flex items-center gap-3
                    rounded-[12px]
                    px-3 py-3
                    text-left text-[11px]
                    font-bold transition
                    ${
                      activa
                        ? 'bg-[#171D63] text-white shadow-md'
                        : 'text-[#778399] hover:bg-[#F3F5FA] hover:text-[#171D63]'
                    }
                  `}
                >
                  <Icon
                    name={opcion.icono}
                    className={`
                      h-4 w-4 shrink-0
                      ${
                        activa
                          ? 'text-[#FFD400]'
                          : ''
                      }
                    `}
                  />

                  <span>{opcion.nombre}</span>
                </button>
              )
            })}
          </nav>

          <div
            className="
              border-t border-[#EDF0F5] p-3
            "
          >
            <button
              type="button"
              onClick={cerrarSesion}
              className="
                flex w-full items-center gap-3
                rounded-[12px]
                px-3 py-3
                text-[11px] font-bold
                text-[#C94D55]
                transition hover:bg-red-50
              "
            >
              <Icon
                name="logout"
                className="h-4 w-4"
              />

              Cerrar sesión
            </button>
          </div>
        </aside>

        {/* =====================================
            PANEL PRINCIPAL
        ====================================== */}

        <section
          className="
            min-w-0
            rounded-[22px]
            border border-[#E5EAF2]
            bg-white p-5 sm:p-8
            shadow-[0_12px_40px_rgba(23,29,99,0.06)]
          "
        >

          {/* =====================================
              MIS DATOS
          ====================================== */}

          {seccion === 'datos' && (
            <div>
              <div
                className="
                  flex flex-wrap items-start
                  justify-between gap-4
                "
              >
                <div>
                  <p
                    className="
                      text-[10px] font-black
                      uppercase tracking-[0.16em]
                      text-[#C3A000]
                    "
                  >
                    Información personal
                  </p>

                  <h2
                    className="
                      mt-2 text-[23px]
                      font-black text-[#171D63]
                    "
                  >
                    Mis datos
                  </h2>

                  <p
                    className="
                      mt-2 text-[11px]
                      text-[#8792A3]
                    "
                  >
                    Información asociada a tu cuenta.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEditando(!editando)
                    setMensaje('')
                  }}
                  className="
                    inline-flex items-center gap-2
                    rounded-[11px]
                    bg-[#FFF4B3]
                    px-4 py-3
                    text-[10px] font-black
                    text-[#171D63]
                    transition hover:bg-[#FFE775]
                  "
                >
                  <Icon
                    name="edit"
                    className="h-4 w-4"
                  />

                  {editando ? 'Cancelar' : 'Editar datos'}
                </button>
              </div>

              {editando ? (
                <form
                  onSubmit={guardarDatos}
                  className="mt-8 space-y-5"
                >
                  <div>
                    <label
                      htmlFor="perfil-nombre"
                      className="
                        mb-2 block text-[11px]
                        font-bold text-[#171D63]
                      "
                    >
                      Nombre completo
                    </label>

                    <input
                      id="perfil-nombre"
                      required
                      value={formulario.nombre}
                      onChange={(e) =>
                        setFormulario({
                          ...formulario,
                          nombre: e.target.value,
                        })
                      }
                      className="
                        h-12 w-full rounded-[12px]
                        border border-[#DDE3EC]
                        px-4 text-[12px]
                        outline-none
                        focus:border-[#171D63]
                      "
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="perfil-correo"
                      className="
                        mb-2 block text-[11px]
                        font-bold text-[#171D63]
                      "
                    >
                      Correo electrónico
                    </label>

                    <input
                      id="perfil-correo"
                      type="email"
                      value={formulario.correo}
                      readOnly
                      className="
                        h-12 w-full
                        cursor-not-allowed
                        rounded-[12px]
                        border border-[#E5EAF1]
                        bg-[#F5F7FA]
                        px-4 text-[12px]
                        text-[#8792A3]
                      "
                    />

                    <p
                      className="
                        mt-2 text-[10px]
                        text-[#9AA4B2]
                      "
                    >
                      El correo no se modifica desde
                      esta demostración.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="perfil-telefono"
                      className="
                        mb-2 block text-[11px]
                        font-bold text-[#171D63]
                      "
                    >
                      Teléfono
                    </label>

                    <input
                      id="perfil-telefono"
                      type="tel"
                      value={formulario.telefono}
                      onChange={(e) =>
                        setFormulario({
                          ...formulario,
                          telefono: e.target.value,
                        })
                      }
                      placeholder="Escribe tu teléfono"
                      className="
                        h-12 w-full rounded-[12px]
                        border border-[#DDE3EC]
                        px-4 text-[12px]
                        outline-none
                        focus:border-[#171D63]
                      "
                    />
                  </div>

                  <button
                    type="submit"
                    className="
                      rounded-[12px]
                      bg-[#171D63]
                      px-6 py-3.5
                      text-[11px] font-black
                      text-white
                      transition hover:bg-[#252D78]
                    "
                  >
                    Guardar cambios
                  </button>
                </form>
              ) : (
                <div
                  className="
                    mt-8 grid gap-4
                    sm:grid-cols-2
                  "
                >
                  <Campo
                    titulo="Nombre completo"
                    valor={nombre}
                    icono="user"
                  />

                  <Campo
                    titulo="Correo electrónico"
                    valor={correo}
                    icono="mail"
                  />

                  <Campo
                    titulo="Teléfono"
                    valor={usuario.telefono}
                    icono="phone"
                  />

                  <Campo
                    titulo="Tipo de cuenta"
                    valor="Cliente"
                    icono="shield"
                  />
                </div>
              )}
            </div>
          )}

          {/* =====================================
              MIS SOLICITUDES
          ====================================== */}

          {seccion === 'solicitudes' && (
            <div>
              <p
                className="
                  text-[10px] font-black
                  uppercase tracking-[0.16em]
                  text-[#C3A000]
                "
              >
                Mis pedidos
              </p>

              <h2
                className="
                  mt-2 text-[23px]
                  font-black text-[#171D63]
                "
              >
                Mis solicitudes
              </h2>

              <p
                className="
                  mt-2 text-[11px] leading-5
                  text-[#8792A3]
                "
              >
                Aquí aparecerán los productos que
                solicites para recoger en tienda.
              </p>

              <div
                className="
                  mt-10 rounded-[20px]
                  border border-dashed
                  border-[#DDE3EC]
                  bg-[#FAFBFD]
                  px-6 py-12 text-center
                "
              >
                <div
                  className="
                    mx-auto flex h-16 w-16
                    items-center justify-center
                    rounded-full
                    bg-[#EEF0FF]
                    text-[#171D63]
                  "
                >
                  <Icon
                    name="package"
                    className="h-8 w-8"
                  />
                </div>

                <h3
                  className="
                    mt-5 text-[16px]
                    font-black text-[#171D63]
                  "
                >
                  Aún no hay solicitudes
                </h3>

                <p
                  className="
                    mx-auto mt-2 max-w-[340px]
                    text-[11px] leading-5
                    text-[#8792A3]
                  "
                >
                  Cuando conectemos el sistema de
                  solicitudes, podrás consultar aquí
                  su estado e historial.
                </p>

                <Link
                  to="/productos"
                  className="
                    mt-6 inline-flex items-center gap-2
                    rounded-full
                    bg-[#FFD400]
                    px-6 py-3
                    text-[11px] font-black
                    text-[#171D63]
                    transition hover:bg-[#FFE35B]
                  "
                >
                  Explorar productos

                  <Icon
                    name="arrow"
                    className="h-4 w-4"
                  />
                </Link>
              </div>
            </div>
          )}

          {/* =====================================
              MI SUCURSAL
          ====================================== */}

          {seccion === 'sucursal' && (
            <div>
              <p
                className="
                  text-[10px] font-black
                  uppercase tracking-[0.16em]
                  text-[#C3A000]
                "
              >
                Preferencias
              </p>

              <h2
                className="
                  mt-2 text-[23px]
                  font-black text-[#171D63]
                "
              >
                Mi sucursal preferida
              </h2>

              <p
                className="
                  mt-2 text-[11px] leading-5
                  text-[#8792A3]
                "
              >
                Selecciona la sucursal que visitas
                con mayor frecuencia.
              </p>

              <div className="mt-8 space-y-3">
                {SUCURSALES.map((nombreSucursal) => {
                  const seleccionada =
                    sucursal === nombreSucursal

                  return (
                    <button
                      key={nombreSucursal}
                      type="button"
                      onClick={() => {
                        setSucursal(nombreSucursal)
                        setMensaje('')
                      }}
                      className={`
                        flex w-full items-center
                        justify-between gap-3
                        rounded-[15px]
                        border p-4 text-left
                        transition
                        ${
                          seleccionada
                            ? 'border-[#171D63] bg-[#F3F5FF]'
                            : 'border-[#E5EAF1] hover:border-[#B5BDDA]'
                        }
                      `}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="
                            flex h-10 w-10
                            items-center justify-center
                            rounded-[11px]
                            bg-[#FFF3AD]
                            text-[#171D63]
                          "
                        >
                          <Icon name="pin" />
                        </span>

                        <span
                          className="
                            text-[12px] font-bold
                            text-[#171D63]
                          "
                        >
                          {nombreSucursal}
                        </span>
                      </span>

                      {seleccionada && (
                        <Icon
                          name="check"
                          className="
                            h-5 w-5 shrink-0
                            text-[#171D63]
                          "
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={guardarSucursal}
                disabled={!sucursal}
                className="
                  mt-6 rounded-[12px]
                  bg-[#171D63]
                  px-6 py-3.5
                  text-[11px] font-black
                  text-white
                  transition hover:bg-[#252D78]
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                Guardar preferencia
              </button>

              <Link
                to="/sucursales"
                className="
                  ml-4 inline-flex
                  items-center gap-1
                  text-[11px] font-bold
                  text-[#171D63]
                  hover:underline
                "
              >
                Ver sucursales

                <Icon
                  name="arrow"
                  className="h-4 w-4"
                />
              </Link>
            </div>
          )}

          {/* =====================================
              SEGURIDAD
          ====================================== */}

          {seccion === 'seguridad' && (
            <div>
              <p
                className="
                  text-[10px] font-black
                  uppercase tracking-[0.16em]
                  text-[#C3A000]
                "
              >
                Mi cuenta
              </p>

              <h2
                className="
                  mt-2 text-[23px]
                  font-black text-[#171D63]
                "
              >
                Seguridad
              </h2>

              <p
                className="
                  mt-2 text-[11px] leading-5
                  text-[#8792A3]
                "
              >
                Administra el acceso a tu cuenta.
              </p>

              <div
                className="
                  mt-8 flex items-start gap-4
                  rounded-[18px]
                  border border-[#E5EAF1]
                  bg-[#FAFBFD] p-5
                "
              >
                <div
                  className="
                    flex h-12 w-12 shrink-0
                    items-center justify-center
                    rounded-[13px]
                    bg-[#EEF0FF]
                    text-[#171D63]
                  "
                >
                  <Icon
                    name="shield"
                    className="h-6 w-6"
                  />
                </div>

                <div>
                  <h3
                    className="
                      text-[14px] font-black
                      text-[#171D63]
                    "
                  >
                    Contraseña
                  </h3>

                  <p
                    className="
                      mt-2 text-[11px]
                      leading-5 text-[#8792A3]
                    "
                  >
                    El cambio de contraseña estará
                    disponible cuando conectemos la
                    autenticación real.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={cerrarSesion}
                className="
                  mt-7 inline-flex items-center gap-2
                  rounded-[12px]
                  border border-red-200
                  px-5 py-3
                  text-[11px] font-black
                  text-red-600
                  transition hover:bg-red-50
                "
              >
                <Icon
                  name="logout"
                  className="h-4 w-4"
                />

                Cerrar sesión
              </button>
            </div>
          )}

          {/* MENSAJES */}

          {mensaje && (
            <p
              role="status"
              className="
                mt-6 rounded-[12px]
                border border-[#E2E9D3]
                bg-[#F7FAEF]
                px-4 py-3
                text-[11px] font-semibold
                text-[#49652E]
              "
            >
              {mensaje}
            </p>
          )}
        </section>
      </div>
    </main>
  )
}
