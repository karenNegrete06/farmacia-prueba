
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import logoFarmacia from '../assets/images/logo-farmacia-transparente.webp'

// ============================================
// ICONOS
// ============================================

function Icon({ name, size = 19 }) {
  const icons = {
    close: (
      <>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    eye: (
      <>
        <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    eyeOff: (
      <>
        <path d="M3 3 21 21" />
        <path d="M10.6 6.2A8.8 8.8 0 0 1 12 6c5.5 0 9 6 9 6a15 15 0 0 1-2.1 2.8" />
        <path d="M6.2 6.2C4.2 7.6 3 9.6 3 12c0 0 3.5 6 9 6 1.6 0 3-.5 4.2-1.2" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 20 6v5c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6l8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    store: (
      <>
        <path d="M4 10v10h16V10" />
        <path d="M3 10 5 4h14l2 6" />
        <path d="M9 20v-5h6v5" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8h14l-1 13H6L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    key: (
      <>
        <circle cx="8" cy="15" r="4" />
        <path d="m11 12 9-9 2 2-2 2 1 1-3 3-2-2-3 3" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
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
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}

// ============================================
// BENEFICIOS
// ============================================

function Benefit({ icon, text }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div
        className="
          flex h-9 w-9 items-center justify-center
          rounded-full border border-white/20
          bg-gradient-to-br from-[#149BFF] to-[#0874D5]
          text-white shadow-[0_6px_15px_rgba(0,0,0,0.12)]
        "
      >
        <Icon name={icon} size={17} />
      </div>

      <span className="max-w-[110px] text-[9px] font-semibold leading-4 text-white/90">
        {text}
      </span>
    </div>
  )
}

// ============================================
// LOGIN
// ============================================

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const timerRef = useRef(null)

  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [mostrarPassword, setMostrarPassword] = useState(false)
  const [recordarme, setRecordarme] = useState(false)
  const [error, setError] = useState('')

  // NUEVOS ESTADOS
  const [saliendo, setSaliendo] = useState(false)
  const [mostrarRecuperacion, setMostrarRecuperacion] = useState(false)
  const [correoRecuperacion, setCorreoRecuperacion] = useState('')
  const [avisoRecuperacion, setAvisoRecuperacion] = useState('')

  const regreso = location.state?.from

  const destino =
    typeof regreso === 'string' &&
    regreso.startsWith('/') &&
    !regreso.startsWith('//') &&
    !regreso.startsWith('/\\')
      ? regreso
      : '/'

  // LIMPIAR TEMPORIZADOR
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  // ============================================
  // INICIO DE SESIÓN PROVISIONAL
  // ============================================

  const iniciarSesion = (event) => {
    event.preventDefault()
    setError('')

    if (!correo.trim() || !password.trim()) {
      setError('Ingresa tu correo electrónico y contraseña.')
      return
    }

    const correoLimpio = correo.trim().toLowerCase()

    // DEMOSTRACIÓN:
    // Este flujo aún no comprueba credenciales
    // contra un servidor de autenticación.

    const usuarioTemporal = {
      correo: correoLimpio,
      nombre: correoLimpio.split('@')[0] || 'Cliente',
    }

    localStorage.setItem(
      'farmacia_usuario',
      JSON.stringify(usuarioTemporal)
    )

    if (recordarme) {
      localStorage.setItem(
        'farmacia_recordar_usuario',
        'true'
      )
    } else {
      localStorage.removeItem(
        'farmacia_recordar_usuario'
      )
    }

    window.dispatchEvent(
      new Event('farmacia-auth-change')
    )

    navigate(destino, { replace: true })
  }

  // ============================================
  // ANIMACIÓN PARA CREAR CUENTA
  // ============================================

  const irARegistro = () => {
    if (saliendo) return

    setSaliendo(true)

    const reducirMovimiento = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    timerRef.current = setTimeout(() => {
      navigate('/registro', {
        state: { from: destino },
      })
    }, reducirMovimiento ? 0 : 350)
  }

  // ============================================
  // RECUPERACIÓN DE CONTRASEÑA
  // ============================================

  const abrirRecuperacion = () => {
    setCorreoRecuperacion(correo)
    setAvisoRecuperacion('')
    setMostrarRecuperacion(true)
  }

  const cerrarRecuperacion = () => {
    setMostrarRecuperacion(false)
    setAvisoRecuperacion('')
  }

  const solicitarRecuperacion = (event) => {
    event.preventDefault()

    if (!correoRecuperacion.trim()) {
      setAvisoRecuperacion(
        'Ingresa tu correo electrónico.'
      )
      return
    }

    // La recuperación REAL necesita backend:
    // 1. Buscar la cuenta de manera segura.
    // 2. Generar un token de un solo uso.
    // 3. Enviar un correo de recuperación.
    // 4. Validar el token y cambiar contraseña.
    //
    // No enviamos ningún correo desde este demo.

    setAvisoRecuperacion(
      'La recuperación por correo estará disponible cuando conectemos la autenticación segura.'
    )
  }

  const inputClass = `
    h-[43px] w-full rounded-xl
    border border-[#D8E3F1]
    bg-[#FAFCFF]
    pl-11 pr-11
    text-[12px] text-[#171D63]
    outline-none
    transition-all duration-300
    placeholder:text-[#93A3BC]
    focus:border-[#087BE0]
    focus:bg-white
    focus:ring-4 focus:ring-blue-100
  `

  return (
    <>
      {/* ============================================
          ANIMACIONES
      ============================================ */}

      <style>{`
        @keyframes loginFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(25px, -20px, 0);
          }
        }

        @keyframes loginFloatReverse {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(-22px, 24px, 0);
          }
        }

        @keyframes loginGlow {
          0%, 100% {
            opacity: 0.35;
            transform: scale(1);
          }
          50% {
            opacity: 0.75;
            transform: scale(1.15);
          }
        }

        @keyframes loginSpark {
          0%, 100% {
            opacity: 0.3;
            transform: translateY(0);
          }
          50% {
            opacity: 0.85;
            transform: translateY(-12px);
          }
        }

        @keyframes loginExit {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(0.97);
          }
        }

        @keyframes loginReveal {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes loginButtonPulse {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(0.96);
          }
          100% {
            transform: scale(1);
          }
        }

        .login-float {
          animation: loginFloat 10s ease-in-out infinite;
        }

        .login-float-reverse {
          animation: loginFloatReverse 13s ease-in-out infinite;
        }

        .login-glow {
          animation: loginGlow 8s ease-in-out infinite;
        }

        .login-spark {
          animation: loginSpark 5s ease-in-out infinite;
        }

        .login-exit {
          animation: loginExit 350ms ease-in forwards;
        }

        .login-reveal {
          animation: loginReveal 350ms ease-out both;
        }

        .login-button-pulse {
          animation: loginButtonPulse 350ms ease-in-out;
        }

        @media (prefers-reduced-motion: reduce) {
          .login-float,
          .login-float-reverse,
          .login-glow,
          .login-spark,
          .login-exit,
          .login-reveal,
          .login-button-pulse {
            animation: none;
          }
        }
      `}</style>

      {/* ============================================
          FONDO EXTERIOR
      ============================================ */}

      <main
        className="
          relative flex min-h-screen items-center
          justify-center overflow-x-hidden
          bg-gradient-to-br
          from-[#F0F8FF] via-[#E7F2FF] to-[#D8E9FA]
          px-3 py-4 sm:px-5
        "
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="
              login-float absolute -left-32 -top-32
              h-[420px] w-[420px] rounded-full
              bg-[#64B8FF]/20 blur-[90px]
            "
          />

          <div
            className="
              login-float-reverse absolute -bottom-40 -right-28
              h-[480px] w-[480px] rounded-full
              bg-[#438FE5]/15 blur-[100px]
            "
          />

          <div
            className="
              login-glow absolute right-[10%] top-[5%]
              h-[240px] w-[240px] rounded-full
              bg-white/60 blur-[75px]
            "
          />

          <div
            className="
              absolute -left-24 bottom-[10%]
              h-[260px] w-[260px] rounded-full
              border-[30px] border-[#87C5FF]/10
            "
          />

          <div
            className="
              absolute -right-28 top-[15%]
              h-[300px] w-[300px] rounded-full
              border-[35px] border-[#7BB8F0]/10
            "
          />
        </div>

        {/* ============================================
            TARJETA PRINCIPAL
        ============================================ */}

        <section
          className={`
            relative z-10 grid w-full max-w-[950px]
            grid-cols-1 overflow-hidden rounded-[24px]
            bg-white
            shadow-[0_20px_60px_rgba(25,65,120,0.18)]
            lg:grid-cols-2
            ${saliendo ? 'login-exit' : ''}
          `}
        >
          {/* ============================================
              PANEL AZUL
          ============================================ */}

          <div
            className="
              relative isolate flex flex-col justify-center
              overflow-hidden
              bg-gradient-to-br
              from-[#075FC1] via-[#07418E] to-[#071F59]
              px-6 pb-10 pt-16 text-white
              sm:px-9
              lg:min-h-[510px] lg:px-10 lg:py-10
            "
          >
            {/* DECORACIONES */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div
                className="
                  login-float absolute -right-20 -top-20
                  h-[250px] w-[250px] rounded-full
                  bg-[#1498FF]/25
                "
              />

              <div
                className="
                  login-glow absolute right-[-90px] top-[25%]
                  h-[240px] w-[240px] rounded-full
                  bg-[#1EACFF]/25 blur-[45px]
                "
              />

              <div
                className="
                  login-float-reverse absolute -left-20 bottom-[-90px]
                  h-[200px] w-[200px] rounded-full
                  bg-[#00A7FF]/40
                "
              />

              <div
                className="
                  absolute -bottom-32 left-[15%]
                  h-[210px] w-[210px] rounded-full
                  border-[27px] border-[#FFD400]
                "
              />

              <div
                className="
                  login-spark absolute left-[25%] top-[20%]
                  h-2.5 w-2.5 rounded-full bg-[#FFE66A]
                  shadow-[0_0_15px_6px_rgba(255,230,106,0.4)]
                "
              />
            </div>

            {/* X PARA CERRAR */}

            <Link
              to="/"
              aria-label="Cerrar y volver al inicio"
              title="Volver a la farmacia"
              className="
                absolute left-4 top-4 z-30
                flex h-8 w-8 items-center justify-center
                rounded-full border border-white/30
                bg-white/10 text-white backdrop-blur-md
                transition-all duration-300
                hover:rotate-90 hover:bg-white/25
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-white
              "
            >
              <Icon name="close" size={16} />
            </Link>

            {/* CONTENIDO IZQUIERDO */}

            <div className="relative z-10">

              {/* LOGO SIN FONDO BLANCO */}

              <img
                src={logoFarmacia}
                alt="Farmacias Sagrado Corazón de Jesús Siglo XXI"
                className="
                  block h-auto w-full max-w-[340px]
                  object-contain
                "
              />

              {/* BIENVENIDA */}

              <div className="mt-6">
                <p
                  className="
                    text-[9px] font-black uppercase
                    tracking-[0.2em] text-[#FFD400]
                  "
                >
                  BIENVENIDO
                </p>

                <h1
                  className="
                    mt-2 text-[34px] font-black
                    leading-[1.05] tracking-tight
                    sm:text-[38px]
                  "
                >
                  Bienvenido

                  <span className="block text-[#FFD400]">
                    de nuevo
                  </span>
                </h1>

                <p className="mt-4 text-[13px] font-bold">
                  Tu salud, siempre cerca de ti.
                </p>

                <p
                  className="
                    mt-2 max-w-[320px]
                    text-[11px] leading-5 text-white/85
                  "
                >
                  Solicita tus productos y recógelos
                  en la sucursal que prefieras.
                </p>
              </div>

              {/* BENEFICIOS */}

              <div className="mt-7 hidden grid-cols-3 gap-3 lg:grid">
                <Benefit
                  icon="shield"
                  text="Productos confiables"
                />

                <Benefit
                  icon="store"
                  text="Múltiples sucursales"
                />

                <Benefit
                  icon="bag"
                  text="Recoge en tienda"
                />
              </div>
            </div>

            {/* CURVA MÓVIL */}

            <svg
              viewBox="0 0 400 40"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="
                pointer-events-none absolute
                bottom-0 left-0 h-9 w-full
                lg:hidden
              "
            >
              <path
                d="M0 14 Q200 53 400 14 L400 40 H0Z"
                fill="#FFD400"
              />

              <path
                d="M0 23 Q200 58 400 23 L400 40 H0Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          {/* ============================================
              PANEL BLANCO
          ============================================ */}

          <div
            className="
              relative flex min-w-0 items-center
              bg-white px-6 py-7
              sm:px-9 lg:px-10 lg:py-7
            "
          >
            {/* CURVA AMARILLA */}

            <svg
              viewBox="0 0 100 600"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -left-[80px] top-0
                hidden h-full w-[105px]
                lg:block
              "
            >
              <path
                d="M100 0 H50 C75 105 0 180 15 290 C30 405 85 475 55 600 H100Z"
                fill="#FFD400"
              />

              <path
                d="M100 0 H64 C89 105 14 180 29 290 C44 405 99 475 69 600 H100Z"
                fill="#FFFFFF"
              />
            </svg>

            {/* ============================================
                CONTENIDO DEL FORMULARIO
            ============================================ */}

            <div className="relative z-10 mx-auto w-full max-w-[360px]">

              {/* ENCABEZADO */}

              <div className="mb-5">
                <p
                  className="
                    text-[10px] font-black uppercase
                    tracking-[0.2em] text-[#0872D1]
                  "
                >
                  BIENVENIDO A TU CUENTA
                </p>

                <h2
                  className="
                    mt-2 text-[31px] font-black
                    leading-[1.1] tracking-tight
                    text-[#101B45] sm:text-[34px]
                  "
                >
                  Iniciar{' '}

                  <span className="text-[#0755B6]">
                    sesión
                  </span>
                </h2>

                <div
                  className="
                    mt-3 h-[4px] w-[55px]
                    rounded-full bg-[#FFD400]
                  "
                />

                <p
                  className="
                    mt-3 text-[11px] leading-5
                    text-[#74819A]
                  "
                >
                  Accede a tu cuenta y continúa cuidando
                  de ti y tu familia.
                </p>
              </div>

              {/* ============================================
                  FORMULARIO DE LOGIN
              ============================================ */}

              <form onSubmit={iniciarSesion}>

                {/* CORREO */}

                <div>
                  <label
                    htmlFor="login-correo"
                    className="
                      mb-1.5 block text-[10px]
                      font-bold text-[#344466]
                    "
                  >
                    Correo electrónico
                  </label>

                  <div className="relative">
                    <span
                      className="
                        pointer-events-none absolute
                        left-3.5 top-1/2 -translate-y-1/2
                        text-[#17234C]
                      "
                    >
                      <Icon name="mail" size={18} />
                    </span>

                    <input
                      id="login-correo"
                      type="email"
                      required
                      autoComplete="email"
                      value={correo}
                      onChange={(event) =>
                        setCorreo(event.target.value)
                      }
                      placeholder="correo@ejemplo.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* CONTRASEÑA */}

                <div className="mt-3">
                  <label
                    htmlFor="login-password"
                    className="
                      mb-1.5 block text-[10px]
                      font-bold text-[#344466]
                    "
                  >
                    Contraseña
                  </label>

                  <div className="relative">
                    <span
                      className="
                        pointer-events-none absolute
                        left-3.5 top-1/2 -translate-y-1/2
                        text-[#17234C]
                      "
                    >
                      <Icon name="lock" size={18} />
                    </span>

                    <input
                      id="login-password"
                      type={
                        mostrarPassword
                          ? 'text'
                          : 'password'
                      }
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      placeholder="Ingresa tu contraseña"
                      className={inputClass}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setMostrarPassword((actual) => !actual)
                      }
                      aria-label={
                        mostrarPassword
                          ? 'Ocultar contraseña'
                          : 'Mostrar contraseña'
                      }
                      className="
                        absolute right-3.5 top-1/2
                        -translate-y-1/2
                        text-[#17234C]
                        transition hover:text-[#0872D1]
                      "
                    >
                      <Icon
                        name={
                          mostrarPassword
                            ? 'eye'
                            : 'eyeOff'
                        }
                        size={18}
                      />
                    </button>
                  </div>
                </div>

                {/* ====================================
                    RECORDAR + OLVIDÉ CONTRASEÑA
                ==================================== */}

                <div
                  className="
                    mt-3 flex flex-wrap items-center
                    justify-between gap-x-3 gap-y-2
                  "
                >
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={recordarme}
                      onChange={(event) =>
                        setRecordarme(event.target.checked)
                      }
                      className="
                        h-3.5 w-3.5
                        accent-[#0872D1]
                      "
                    />

                    <span className="text-[9px] font-medium text-[#45536F]">
                      Mantener mi sesión iniciada
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={abrirRecuperacion}
                    className="
                      text-[10px] font-bold text-[#0755B6]
                      transition-colors duration-300
                      hover:text-[#087BE0]
                      hover:underline
                    "
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>

                {/* ERROR */}

                {error && (
                  <p
                    role="alert"
                    className="
                      mt-3 rounded-lg border border-red-200
                      bg-red-50 px-3 py-2
                      text-[11px] text-red-700
                    "
                  >
                    {error}
                  </p>
                )}

                {/* BOTÓN PRINCIPAL */}

                <button
                  type="submit"
                  className="
                    mt-4 flex h-[44px] w-full
                    items-center justify-center
                    rounded-xl
                    bg-gradient-to-r
                    from-[#0862C8] to-[#082E79]
                    text-[12px] font-black text-white
                    shadow-[0_8px_20px_rgba(7,70,160,0.18)]
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:shadow-lg
                    active:scale-[0.98]
                  "
                >
                  Iniciar sesión
                </button>

                {/* SEPARADOR */}

                <div className="my-3 flex items-center gap-3">
                  <span className="h-px flex-1 bg-[#DDE3EC]" />

                  <span className="text-[10px] text-[#8C97A9]">
                    o
                  </span>

                  <span className="h-px flex-1 bg-[#DDE3EC]" />
                </div>

                {/* ====================================
                    CREAR CUENTA CON ANIMACIÓN
                ==================================== */}

                <button
                  type="button"
                  onClick={irARegistro}
                  disabled={saliendo}
                  className={`
                    group flex h-[40px] w-full
                    items-center justify-center gap-2
                    rounded-xl
                    border border-[#D8E4F3]
                    bg-[#F6F9FF]
                    text-[11px] font-bold text-[#0755B6]
                    transition-all duration-300
                    hover:border-[#0755B6]
                    hover:bg-[#0755B6]
                    hover:text-white
                    hover:shadow-[0_6px_18px_rgba(7,85,182,0.18)]
                    active:scale-[0.97]
                    disabled:cursor-wait
                    ${
                      saliendo
                        ? 'login-button-pulse border-[#0755B6] bg-[#0755B6] text-white'
                        : ''
                    }
                  `}
                >
                  <Icon name="user" size={16} />

                  Crear una cuenta

                  <span
                    className="
                      transition-transform duration-300
                      group-hover:translate-x-1
                    "
                  >
                    <Icon name="arrow" size={15} />
                  </span>
                </button>

                <p
                  className="
                    mt-3 text-center text-[9px]
                    leading-4 text-[#8994A8]
                  "
                >
                  Acceso provisional mientras se desarrolla
                  la autenticación del sistema.
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* ============================================
            RECUPERACIÓN DE CONTRASEÑA
        ============================================ */}

        {mostrarRecuperacion && (
          <div
            className="
              fixed inset-0 z-50
              flex items-center justify-center
              bg-[#071B45]/55 px-4 py-5
              backdrop-blur-[5px]
            "
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                cerrarRecuperacion()
              }
            }}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="recuperacion-titulo"
              className="
                login-reveal relative w-full
                max-w-[410px] overflow-hidden
                rounded-[22px] bg-white
                p-6 shadow-[0_25px_70px_rgba(0,0,0,0.22)]
                sm:p-8
              "
            >
              {/* CERRAR */}

              <button
                type="button"
                onClick={cerrarRecuperacion}
                aria-label="Cerrar recuperación"
                className="
                  absolute right-4 top-4
                  flex h-8 w-8 items-center justify-center
                  rounded-full bg-[#F1F5FB]
                  text-[#172A57]
                  transition-all duration-300
                  hover:rotate-90 hover:bg-[#E3EBF6]
                "
              >
                <Icon name="close" size={16} />
              </button>

              {/* ICONO */}

              <div
                className="
                  flex h-12 w-12 items-center justify-center
                  rounded-[15px]
                  bg-gradient-to-br
                  from-[#0B8BE8] to-[#0755B6]
                  text-white
                  shadow-[0_8px_18px_rgba(7,85,182,0.2)]
                "
              >
                <Icon name="key" size={24} />
              </div>

              {/* TÍTULO */}

              <p
                className="
                  mt-5 text-[9px] font-black uppercase
                  tracking-[0.2em] text-[#0872D1]
                "
              >
                RECUPERA TU ACCESO
              </p>

              <h3
                id="recuperacion-titulo"
                className="
                  mt-2 text-[25px] font-black
                  leading-tight text-[#101B45]
                "
              >
                ¿Olvidaste tu{' '}

                <span className="text-[#0755B6]">
                  contraseña?
                </span>
              </h3>

              <div
                className="
                  mt-3 h-[4px] w-[52px]
                  rounded-full bg-[#FFD400]
                "
              />

              <p
                className="
                  mt-4 text-[12px] leading-5
                  text-[#74819A]
                "
              >
                Ingresa el correo electrónico de tu
                cuenta para solicitar la recuperación
                de tu contraseña.
              </p>

              {/* FORMULARIO DE RECUPERACIÓN */}

              <form
                onSubmit={solicitarRecuperacion}
                className="mt-5"
              >
                <label
                  htmlFor="recuperacion-correo"
                  className="
                    mb-1.5 block text-[11px]
                    font-bold text-[#344466]
                  "
                >
                  Correo electrónico
                </label>

                <div className="relative">
                  <span
                    className="
                      pointer-events-none absolute
                      left-3.5 top-1/2
                      -translate-y-1/2 text-[#17234C]
                    "
                  >
                    <Icon name="mail" size={18} />
                  </span>

                  <input
                    id="recuperacion-correo"
                    type="email"
                    required
                    autoComplete="email"
                    value={correoRecuperacion}
                    onChange={(event) =>
                      setCorreoRecuperacion(event.target.value)
                    }
                    placeholder="correo@ejemplo.com"
                    className={inputClass}
                  />
                </div>

                {avisoRecuperacion && (
                  <div
                    role="status"
                    className="
                      login-reveal mt-3
                      rounded-xl border border-[#D8E7F9]
                      bg-[#F2F8FF] px-3 py-3
                      text-[11px] leading-5
                      text-[#24446E]
                    "
                  >
                    {avisoRecuperacion}
                  </div>
                )}

                <button
                  type="submit"
                  className="
                    mt-4 flex h-[43px] w-full
                    items-center justify-center gap-2
                    rounded-xl
                    bg-gradient-to-r
                    from-[#0862C8] to-[#082E79]
                    text-[11px] font-black text-white
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:shadow-lg
                  "
                >
                  <Icon name="mail" size={16} />
                  Solicitar recuperación
                </button>

                <button
                  type="button"
                  onClick={cerrarRecuperacion}
                  className="
                    mt-3 w-full py-2
                    text-[11px] font-bold
                    text-[#0755B6]
                    transition-colors
                    hover:text-[#087BE0]
                  "
                >
                  Volver a iniciar sesión
                </button>

                <p
                  className="
                    mt-2 text-center text-[9px]
                    leading-4 text-[#8994A8]
                  "
                >
                  El envío de correos se activará
                  cuando conectemos el backend.
                </p>
              </form>
            </section>
          </div>
        )}
      </main>
    </>
  )
}
