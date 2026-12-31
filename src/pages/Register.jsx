
import { useState } from 'react'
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
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    phone: (
      <path d="M7 3H4.5A1.5 1.5 0 0 0 3 4.5C3 13.6 10.4 21 19.5 21a1.5 1.5 0 0 0 1.5-1.5V17l-4-1-1.2 2a14.3 14.3 0 0 1-9.8-9.8L8 7 7 3Z" />
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path d="M8 10V7a4 4 4 0 0 1 8 0v3" />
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
    check: <path d="m5 12 4 4L19 6" />,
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
// VALIDACIÓN DE CONTRASEÑA
// ============================================

function validarPassword(password) {
  return [
    {
      texto: 'Mínimo 12 caracteres',
      valido: password.length >= 12,
    },
    {
      texto: 'Una letra mayúscula',
      valido: /[A-Z]/.test(password),
    },
    {
      texto: 'Una letra minúscula',
      valido: /[a-z]/.test(password),
    },
    {
      texto: 'Un número',
      valido: /[0-9]/.test(password),
    },
    {
      texto: 'Un símbolo especial',
      valido: /[^A-Za-z0-9\s]/.test(password),
    },
    {
      texto: 'Sin espacios',
      valido: password.length > 0 && !/\s/.test(password),
    },
  ]
}

// ============================================
// CAMPO NORMAL
// ============================================

function InputField({
  id,
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  icon,
  autoComplete,
  ...rest
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-1 block text-[10px] font-bold text-[#24365B]"
      >
        {label}
      </label>

      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#172A57]">
          <Icon name={icon} size={17} />
        </span>

        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          className="
            h-[40px] w-full min-w-0 rounded-xl
            border border-[#D8E3F1] bg-[#FAFCFF]
            pl-9 pr-3 text-[11px] text-[#171D63]
            outline-none transition-all duration-300
            placeholder:text-[#98A6BC]
            focus:border-[#087BE0] focus:bg-white
            focus:ring-4 focus:ring-blue-100
          "
          {...rest}
        />
      </div>
    </div>
  )
}

// ============================================
// CAMPO DE CONTRASEÑA
// ============================================

function PasswordField({
  id,
  label,
  placeholder,
  value,
  onChange,
  mostrar,
  onToggle,
  valido,
}) {
  const tieneTexto = value.length > 0

  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-1 block text-[10px] font-bold text-[#24365B]"
      >
        {label}
      </label>

      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#172A57]">
          <Icon name="lock" size={17} />
        </span>

        <input
          id={id}
          type={mostrar ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete="new-password"
          required
          aria-invalid={tieneTexto && !valido}
          className={`
            h-[40px] w-full min-w-0 rounded-xl
            border bg-[#FAFCFF] pl-9 pr-10
            text-[11px] text-[#171D63]
            outline-none transition-all duration-300
            placeholder:text-[#98A6BC]
            focus:bg-white focus:ring-4 focus:ring-blue-100
            ${
              !tieneTexto
                ? 'border-[#D8E3F1]'
                : valido
                  ? 'border-green-400'
                  : 'border-[#E6A6A6]'
            }
          `}
        />

        <button
          type="button"
          onClick={onToggle}
          aria-label={
            mostrar ? 'Ocultar contraseña' : 'Mostrar contraseña'
          }
          className="
            absolute right-2 top-1/2
            flex h-8 w-8 -translate-y-1/2
            items-center justify-center text-[#172A57]
            transition hover:text-[#087BE0]
          "
        >
          <Icon name={mostrar ? 'eye' : 'eyeOff'} size={17} />
        </button>
      </div>
    </div>
  )
}

// ============================================
// INDICADOR ANIMADO
// ============================================

function PasswordStrength({ requisitos }) {
  const cumplidos = requisitos.filter((r) => r.valido).length
  const total = requisitos.length
  const completa = cumplidos === total
  const porcentaje = (cumplidos / total) * 100

  let etiqueta = 'Muy débil'
  let color = '#EF4444'

  if (cumplidos >= 3) {
    etiqueta = 'En progreso'
    color = '#F59E0B'
  }

  if (cumplidos >= 5) {
    etiqueta = 'Casi lista'
    color = '#0EA5E9'
  }

  if (completa) {
    etiqueta = 'Cumple los requisitos'
    color = '#16A34A'
  }

  return (
    <div
      id="registro-requisitos-password"
      className="
        register-reveal mt-3 rounded-[13px]
        border border-[#E0E9F4] bg-[#F7FAFF] p-3
      "
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold text-[#24365B]">
          Seguridad de tu contraseña
        </span>

        <span
          aria-live="polite"
          className="text-[10px] font-bold"
          style={{ color }}
        >
          {etiqueta}
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="Requisitos de contraseña cumplidos"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={cumplidos}
        className="h-[6px] overflow-hidden rounded-full bg-[#E0E7F0]"
      >
        <div
          className="register-progress h-full rounded-full"
          style={{
            width: `${porcentaje}%`,
            backgroundColor: color,
          }}
        />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-x-3 gap-y-1.5 sm:grid-cols-2">
        {requisitos.map((requisito) => (
          <div
            key={requisito.texto}
            className="flex items-center gap-2"
          >
            <span
              className={`
                flex h-4 w-4 shrink-0 items-center
                justify-center rounded-full
                transition-all duration-300
                ${
                  requisito.valido
                    ? 'bg-green-500 text-white'
                    : 'bg-[#E3EAF3] text-[#9DAABD]'
                }
              `}
            >
              {requisito.valido ? (
                <Icon name="check" size={11} />
              ) : (
                <span className="h-1 w-1 rounded-full bg-current" />
              )}
            </span>

            <span
              className={`
                text-[9px] transition-colors duration-300
                ${
                  requisito.valido
                    ? 'font-semibold text-green-700'
                    : 'text-[#7E8DA4]'
                }
              `}
            >
              {requisito.texto}
            </span>
          </div>
        ))}
      </div>

      {completa && (
        <div
          role="status"
          className="
            register-reveal mt-3 flex items-center gap-2
            rounded-lg border border-green-200
            bg-green-50 px-3 py-2
            text-[10px] font-bold text-green-700
          "
        >
          <Icon name="check" size={16} />
          ¡Excelente! Tu contraseña cumple los requisitos.
        </div>
      )}
    </div>
  )
}

// ============================================
// REGISTRO
// ============================================

export default function Register() {
  const navigate = useNavigate()
  const location = useLocation()

  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [confirmarPassword, setConfirmarPassword] = useState('')

  const [mostrarPassword, setMostrarPassword] = useState(false)
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false)

  const [aceptaTerminos, setAceptaTerminos] = useState(false)
  const [verificacionDemo, setVerificacionDemo] = useState(false)

  const [saliendo, setSaliendo] = useState(false)
  const [error, setError] = useState('')

  const from = location.state?.from

  const destino =
    typeof from === 'string' &&
    from.startsWith('/') &&
    !from.startsWith('//') &&
    !from.startsWith('/\\')
      ? from
      : '/'

  const requisitos = validarPassword(password)
  const passwordValida = requisitos.every((r) => r.valido)

  const coinciden =
    confirmarPassword.length > 0 &&
    password === confirmarPassword

  // ============================================
  // REGISTRO PROVISIONAL
  // ============================================

  const registrarUsuario = (event) => {
    event.preventDefault()
    setError('')

    if (
      !nombre.trim() ||
      !telefono.trim() ||
      !correo.trim() ||
      !password ||
      !confirmarPassword
    ) {
      setError('Completa todos los campos para continuar.')
      return
    }

    const telefonoLimpio = telefono.replace(/\D/g, '')

    if (telefonoLimpio.length !== 10) {
      setError('Ingresa un teléfono válido de 10 dígitos.')
      return
    }

    if (!passwordValida) {
      setError('Tu contraseña no cumple todos los requisitos.')
      return
    }

    if (!coinciden) {
      setError('Las contraseñas no coinciden.')
      return
    }

    if (!verificacionDemo) {
      setError('Marca la casilla de verificación para continuar.')
      return
    }

    if (!aceptaTerminos) {
      setError('Debes aceptar los términos y el aviso de privacidad.')
      return
    }

    // Registro temporal.
    // No guardamos la contraseña en localStorage.
    // La autenticación real se integrará con backend.

    const usuarioTemporal = {
      nombre: nombre.trim(),
      telefono: telefonoLimpio,
      correo: correo.trim().toLowerCase(),
    }

    localStorage.setItem(
      'farmacia_usuario',
      JSON.stringify(usuarioTemporal)
    )

    window.dispatchEvent(new Event('farmacia-auth-change'))

    navigate(destino, { replace: true })
  }

  // ============================================
  // ANIMACIÓN PARA VOLVER AL LOGIN
  // ============================================

  const irAlLogin = () => {
    if (saliendo) return

    setSaliendo(true)
  }

  return (
    <>
      <style>{`
        @keyframes registerFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(22px, -18px, 0);
          }
        }

        @keyframes registerGlow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.65;
            transform: scale(1.15);
          }
        }

        @keyframes registerReveal {
          from {
            opacity: 0;
            transform: translateY(-9px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes registerExit {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(0.97);
          }
        }

        @keyframes registerButtonPulse {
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

        .register-float {
          animation: registerFloat 11s ease-in-out infinite;
        }

        .register-glow {
          animation: registerGlow 8s ease-in-out infinite;
        }

        .register-reveal {
          animation: registerReveal 350ms ease-out both;
        }

        .register-progress {
          transition:
            width 450ms cubic-bezier(.2,.8,.2,1),
            background-color 350ms ease;
        }

        .register-exit {
          animation: registerExit 350ms ease-in forwards;
        }

        .register-button-pulse {
          animation: registerButtonPulse 350ms ease-in-out;
        }

        @media (prefers-reduced-motion: reduce) {
          .register-float,
          .register-glow,
          .register-reveal,
          .register-exit,
          .register-button-pulse {
            animation: none;
          }

          .register-progress {
            transition: none;
          }
        }
      `}</style>

      {/* ============================================
          FONDO AZUL SUAVE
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
        {/* DECORACIONES DEL FONDO */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="
              register-float absolute -left-32 -top-32
              h-[420px] w-[420px] rounded-full
              bg-[#64B8FF]/20 blur-[90px]
            "
          />

          <div
            className="
              register-glow absolute -bottom-40 -right-28
              h-[480px] w-[480px] rounded-full
              bg-[#438FE5]/15 blur-[100px]
            "
          />

          <div
            className="
              absolute -left-24 bottom-[10%]
              h-[260px] w-[260px] rounded-full
              border-[30px] border-[#87C5FF]/10
            "
          />
        </div>

        {/* ============================================
            TARJETA PRINCIPAL
        ============================================ */}

        <section
          onAnimationEnd={(event) => {
            if (
              saliendo &&
              event.target === event.currentTarget &&
              event.animationName === 'registerExit'
            ) {
              navigate('/login', {
                state: { from: destino },
              })
            }
          }}
          className={`
            relative z-10 grid w-full max-w-[990px]
            grid-cols-1 overflow-hidden
            rounded-[24px] bg-white
            shadow-[0_20px_60px_rgba(25,65,120,0.18)]
            lg:grid-cols-[0.95fr_1.05fr]
            ${saliendo ? 'register-exit' : ''}
          `}
        >
          {/* ============================================
              PANEL IZQUIERDO
          ============================================ */}

          <div
            className="
              relative isolate flex flex-col justify-center
              overflow-hidden
              bg-gradient-to-br
              from-[#075FC1] via-[#07418E] to-[#071F59]
              px-6 pb-10 pt-14 text-white
              sm:px-9
              lg:min-h-[570px]
              lg:px-9 lg:py-8
            "
          >
            {/* DECORACIONES AZULES */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div
                className="
                  register-float absolute -right-20 -top-20
                  h-[250px] w-[250px] rounded-full
                  bg-[#1498FF]/25
                "
              />

              <div
                className="
                  register-glow absolute right-[-90px] top-[25%]
                  h-[240px] w-[240px] rounded-full
                  bg-[#1EACFF]/25 blur-[45px]
                "
              />

              <div
                className="
                  register-float absolute -left-20 -bottom-20
                  h-[210px] w-[210px] rounded-full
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
            </div>

            {/* BOTÓN X */}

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
              "
            >
              <Icon name="close" size={16} />
            </Link>

            {/* CONTENIDO */}

            <div className="relative z-10">

              {/* LOGO */}

              <img
                src={logoFarmacia}
                alt="Farmacias Sagrado Corazón de Jesús Siglo XXI"
                className="
                  block h-auto w-full
                  max-w-[345px] object-contain
                "
              />

              {/* MENSAJE */}

              <div className="mt-5">
                <p
                  className="
                    text-[9px] font-black uppercase
                    tracking-[0.2em] text-[#FFD400]
                  "
                >
                  ÚNETE A NUESTRA FAMILIA
                </p>

                <h1
                  className="
                    mt-2 text-[32px] font-black
                    leading-[1.08] tracking-tight
                    sm:text-[37px]
                  "
                >
                  Crea tu cuenta

                  <span className="block text-[#FFD400]">
                    en nuestra farmacia
                  </span>
                </h1>

                <p
                  className="
                    mt-4 max-w-[350px]
                    text-[11px] leading-5 text-white/90
                  "
                >
                  Regístrate y disfruta de nuestros
                  beneficios, promociones y la comodidad
                  de recoger tus productos en tu sucursal
                  favorita.
                </p>
              </div>

              {/* BENEFICIOS */}

              <div className="mt-6 hidden grid-cols-3 gap-3 lg:grid">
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

            {/* CURVA INFERIOR MÓVIL */}

            <svg
              viewBox="0 0 400 40"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="
                pointer-events-none absolute bottom-0 left-0
                h-9 w-full lg:hidden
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
              PANEL DERECHO
          ============================================ */}

          <div
            className="
              relative flex min-w-0 items-center
              bg-white px-6 py-5
              sm:px-8 lg:px-9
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
                FORMULARIO
            ============================================ */}

            <div className="relative z-10 mx-auto w-full max-w-[425px]">

              {/* ENCABEZADO */}

              <div className="mb-4">
                <p
                  className="
                    text-[9px] font-black uppercase
                    tracking-[0.2em] text-[#0872D1]
                  "
                >
                  BIENVENIDO A TU CUENTA
                </p>

                <h2
                  className="
                    mt-1.5 text-[29px] font-black
                    leading-[1.1] tracking-tight
                    text-[#101B45]
                    sm:text-[32px]
                  "
                >
                  Crear una{' '}

                  <span className="text-[#0755B6]">
                    cuenta
                  </span>
                </h2>

                <div
                  className="
                    mt-2 h-[4px] w-[55px]
                    rounded-full bg-[#FFD400]
                  "
                />

                <p
                  className="
                    mt-2 text-[10px]
                    leading-4 text-[#74819A]
                  "
                >
                  Completa tus datos y forma parte
                  de nuestra farmacia.
                </p>
              </div>

              {/* FORMULARIO */}

              <form onSubmit={registrarUsuario}>

                {/* NOMBRE Y TELÉFONO */}

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <InputField
                    id="registro-nombre"
                    label="Nombre completo"
                    placeholder="Tu nombre completo"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    icon="user"
                    autoComplete="name"
                    required
                  />

                  <InputField
                    id="registro-telefono"
                    label="Teléfono"
                    type="tel"
                    placeholder="10 dígitos"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    icon="phone"
                    autoComplete="tel"
                    inputMode="numeric"
                    maxLength={16}
                    required
                  />
                </div>

                {/* CORREO */}

                <div className="mt-2.5">
                  <InputField
                    id="registro-correo"
                    label="Correo electrónico"
                    type="email"
                    placeholder="correo@ejemplo.com"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    icon="mail"
                    autoComplete="email"
                    required
                  />
                </div>

                {/* CONTRASEÑAS */}

                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <PasswordField
                    id="registro-password"
                    label="Contraseña"
                    placeholder="Contraseña segura"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    mostrar={mostrarPassword}
                    onToggle={() =>
                      setMostrarPassword((v) => !v)
                    }
                    valido={passwordValida}
                  />

                  <PasswordField
                    id="registro-confirmar"
                    label="Confirmar contraseña"
                    placeholder="Repite tu contraseña"
                    value={confirmarPassword}
                    onChange={(e) =>
                      setConfirmarPassword(e.target.value)
                    }
                    mostrar={mostrarConfirmacion}
                    onToggle={() =>
                      setMostrarConfirmacion((v) => !v)
                    }
                    valido={coinciden}
                  />
                </div>

                {/* SEGURIDAD OCULTA AL INICIO */}

                {password.length > 0 && (
                  <PasswordStrength requisitos={requisitos} />
                )}

                {/* COINCIDENCIA */}

                {confirmarPassword.length > 0 && (
                  <div
                    aria-live="polite"
                    className={`
                      register-reveal mt-2.5
                      flex items-center gap-2
                      rounded-lg px-3 py-2
                      text-[10px] font-semibold
                      ${
                        coinciden
                          ? 'bg-green-50 text-green-700'
                          : 'bg-red-50 text-red-600'
                      }
                    `}
                  >
                    <Icon
                      name={coinciden ? 'check' : 'close'}
                      size={15}
                    />

                    {coinciden
                      ? 'Las contraseñas coinciden.'
                      : 'Las contraseñas no coinciden.'}
                  </div>
                )}

                {/* VERIFICACIÓN HUMANA DEMO */}

                <div
                  className="
                    mt-3 flex items-center justify-between gap-3
                    rounded-[12px] border border-[#DDE5EF]
                    bg-[#FAFCFF] px-3 py-2.5
                  "
                >
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={verificacionDemo}
                      onChange={(e) =>
                        setVerificacionDemo(e.target.checked)
                      }
                      className="h-[18px] w-[18px] accent-[#0872D1]"
                    />

                    <span>
                      <span className="block text-[10px] font-bold text-[#171D63]">
                        No soy un robot
                      </span>

                      <span className="block text-[8px] text-[#8794A6]">
                        Verificación de demostración
                      </span>
                    </span>
                  </label>

                  <div className="flex flex-col items-center gap-0.5 text-[#0872D1]">
                    <Icon name="shield" size={20} />
                    <span className="text-[7px] font-bold">
                      Protección
                    </span>
                  </div>
                </div>

                {/* TÉRMINOS */}

                <label className="mt-2.5 flex cursor-pointer items-start gap-2">
                  <input
                    type="checkbox"
                    checked={aceptaTerminos}
                    onChange={(e) =>
                      setAceptaTerminos(e.target.checked)
                    }
                    className="mt-0.5 h-3.5 w-3.5 accent-[#171D63]"
                  />

                  <span className="text-[9px] leading-4 text-[#7E8999]">
                    Acepto los términos de uso y el aviso
                    de privacidad.
                  </span>
                </label>

                {/* ERROR */}

                {error && (
                  <div
                    role="alert"
                    className="
                      mt-3 rounded-lg border border-red-200
                      bg-red-50 px-3 py-2
                      text-[10px] font-semibold text-red-700
                    "
                  >
                    {error}
                  </div>
                )}

                {/* CREAR CUENTA */}

                <button
                  type="submit"
                  className="
                    mt-3 flex h-[43px] w-full
                    items-center justify-center
                    rounded-xl bg-gradient-to-r
                    from-[#0862C8] to-[#082E79]
                    text-[11px] font-black text-white
                    shadow-[0_8px_20px_rgba(7,70,160,0.18)]
                    transition-all duration-300
                    hover:-translate-y-0.5 hover:shadow-lg
                  "
                >
                  Crear mi cuenta
                </button>

                {/* SEPARADOR */}

                <div className="my-2 flex items-center gap-3">
                  <span className="h-px flex-1 bg-[#DDE3EC]" />

                  <span className="text-[10px] text-[#8C97A9]">
                    o
                  </span>

                  <span className="h-px flex-1 bg-[#DDE3EC]" />
                </div>

                {/* ====================================
                    BOTÓN INICIAR SESIÓN ANIMADO
                ==================================== */}

                <button
                  type="button"
                  onClick={irAlLogin}
                  disabled={saliendo}
                  className={`
                    group flex h-[39px] w-full
                    items-center justify-center gap-2
                    rounded-xl border border-[#D8E4F3]
                    bg-[#F6F9FF]
                    text-[11px] font-bold text-[#0755B6]
                    transition-all duration-300
                    hover:border-[#0755B6]
                    hover:bg-[#0755B6]
                    hover:text-white
                    hover:shadow-[0_6px_18px_rgba(7,85,182,0.18)]
                    active:scale-[0.97]
                    ${
                      saliendo
                        ? 'register-button-pulse bg-[#0755B6] text-white'
                        : ''
                    }
                  `}
                >
                  <Icon name="user" size={16} />

                  Iniciar sesión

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
                    mt-2 text-center text-[8px]
                    leading-4 text-[#8994A8]
                  "
                >
                  Registro provisional mientras se desarrolla
                  la autenticación segura del sistema.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
