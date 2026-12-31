import { Link } from 'react-router-dom'

// ======================================================
// VALORES / EXPERIENCIA
// ======================================================

const experiencia = [
  {
    id: 1,
    titulo: 'Atención cercana',
    descripcion:
      'Una experiencia pensada para orientar y facilitar la búsqueda de lo que necesitas.',
    icono: 'personas',
  },
  {
    id: 2,
    titulo: 'Cuidado y bienestar',
    descripcion:
      'Encuentra diferentes opciones relacionadas con el cuidado de tu salud y bienestar.',
    icono: 'corazon',
  },
  {
    id: 3,
    titulo: 'Variedad de productos',
    descripcion:
      'Explora nuestro catálogo organizado por categorías para encontrar fácilmente tus productos.',
    icono: 'productos',
  },
  {
    id: 4,
    titulo: 'Cerca de ti',
    descripcion:
      'Consulta nuestras sucursales y encuentra la opción más conveniente para ti.',
    icono: 'ubicacion',
  },
]

const valoresInstitucionales = [
  {
    id: '01',
    titulo: 'Compromiso',
    descripcion:
      'Orientar nuestro trabajo hacia una atención responsable y cercana.',
    icono: 'corazon',
  },
  {
    id: '02',
    titulo: 'Servicio',
    descripcion:
      'Buscar una experiencia clara, amable y accesible para cada cliente.',
    icono: 'personas',
  },
  {
    id: '03',
    titulo: 'Responsabilidad',
    descripcion:
      'Actuar de manera responsable en cada parte de nuestra atención.',
    icono: 'escudo',
  },
  {
    id: '04',
    titulo: 'Bienestar',
    descripcion:
      'Mantener el cuidado y bienestar como parte central de nuestra atención.',
    icono: 'bienestar',
  },
]

// ======================================================
// ICONOS
// ======================================================

function Icono({ type, className = 'h-6 w-6' }) {
  if (type === 'personas') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className={className}
      >
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19c.6-4 2.5-6 5.5-6s4.9 2 5.5 6" />
        <circle cx="17" cy="9" r="2" />
        <path d="M16 14c2.7.2 4.1 1.8 4.5 5" />
      </svg>
    )
  }

  if (type === 'corazon') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className={className}
      >
        <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10Z" />
      </svg>
    )
  }

  if (type === 'productos') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className={className}
      >
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M8 9h8" />
        <path d="M8 13h5" />
      </svg>
    )
  }

  if (type === 'ubicacion') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className={className}
      >
        <path d="M12 21s6-5.33 6-11a6 6 0 1 0-12 0c0 5.67 6 11 6 11Z" />
        <circle cx="12" cy="10" r="2" />
      </svg>
    )
  }

  if (type === 'escudo') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className={className}
      >
        <path d="M12 3 5 6v5c0 4.5 2.8 8 7 10 4.2-2 7-5.5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    )
  }

  if (type === 'bienestar') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className={className}
      >
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v8" />
        <path d="M8 12h8" />
      </svg>
    )
  }

  return null
}

// ======================================================
// PÁGINA NOSOTROS
// ======================================================

export default function About() {
  return (
    <main className="min-h-screen bg-[#F7F9FC]">

      {/* =================================================
          ENCABEZADO
      ================================================== */}

      <section className="relative overflow-hidden bg-white px-4 pb-10 pt-7 sm:px-6 lg:px-10">
        <div className="relative z-10 mx-auto max-w-[1320px]">

          {/* BREADCRUMB */}

          <div className="mb-6 flex items-center gap-2 text-[12px]">
            <Link
              to="/"
              className="font-semibold text-[#75829B] transition hover:text-[#171D63]"
            >
              Inicio
            </Link>

            <span className="text-[#B3BDCC]">/</span>

            <span className="font-bold text-[#171D63]">
              Nosotros
            </span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_420px]">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-[3px] w-8 rounded-full bg-[#FFD400]" />

                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#171D63]">
                  Conócenos
                </p>
              </div>

              <h1 className="max-w-[760px] text-[35px] font-black leading-[1.08] tracking-tight text-[#171D63] sm:text-[44px] lg:text-[50px]">
                Cuidamos de ti y de{' '}
                <span className="text-[#D6A900]">
                  tu familia
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[14px] leading-6 text-[#63728D]">
                Conoce más sobre Farmacia Sagrado Corazón y
                el espacio que estamos creando para acercarte
                a nuestros productos, promociones y
                sucursales.
              </p>
            </div>

            {/* MINI CARD */}

            <div className="hidden justify-end lg:flex">
              <div className="flex items-center gap-4 rounded-[20px] border border-[#E3E8F0] bg-[#F8FAFD] px-5 py-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFF3AF] text-[#171D63]">
                  <Icono
                    type="corazon"
                    className="h-5 w-5"
                  />
                </div>

                <p className="max-w-[290px] text-[11px] leading-5 text-[#718098]">
                  Un espacio pensado para acercarte a la
                  información de la farmacia de una manera
                  sencilla y accesible.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute -right-20 -top-24 h-[250px] w-[250px] rounded-full bg-[#FFD400]/[0.07]"
        />
      </section>

      {/* =================================================
          PRESENTACIÓN PRINCIPAL
      ================================================== */}

      <section className="px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1320px]">

          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

            {/* FOTO */}

            <div className="relative">
              <div className="relative min-h-[430px] overflow-hidden rounded-[30px] bg-[#EDEFF5] shadow-[0_18px_40px_rgba(23,29,99,0.08)]">

                <div className="absolute inset-6 flex items-center justify-center rounded-[24px] border-2 border-dashed border-[#C9D2E0] bg-white/50">
                  <div className="text-center">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[22px] bg-white text-[#9BA7B8] shadow-sm">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        className="h-9 w-9"
                      >
                        <rect
                          x="3"
                          y="3"
                          width="18"
                          height="18"
                          rx="2"
                        />

                        <circle
                          cx="8.5"
                          cy="8.5"
                          r="1.5"
                        />

                        <path d="m21 15-5-5L5 21" />
                      </svg>
                    </div>

                    <p className="mt-4 text-[11px] font-bold text-[#7C899D]">
                      Fotografía de la farmacia
                    </p>

                    <p className="mt-1 text-[9px] text-[#A0AABA]">
                      Aquí colocaremos una fotografía real
                    </p>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -bottom-20 -right-20 h-[210px] w-[210px] rounded-full bg-[#FFD400]/15"
                />
              </div>

              {/* TARJETA FLOTANTE */}

              <div className="absolute -bottom-5 left-5 right-5 rounded-[20px] bg-[#171D63] px-6 py-5 shadow-[0_14px_30px_rgba(23,29,99,0.22)] sm:left-auto sm:right-[-20px] sm:w-[300px]">
                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFD400] text-[#171D63]">
                    <Icono
                      type="corazon"
                      className="h-5 w-5"
                    />
                  </div>

                  <div>
                    <p className="text-[12px] font-black text-white">
                      Atención cercana
                    </p>

                    <p className="mt-1 text-[10px] leading-4 text-white/60">
                      Pensando en ti y en tu familia.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* INFORMACIÓN */}

            <div className="pt-6 lg:pt-0">

              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#C5A500]">
                Farmacia Sagrado Corazón
              </p>

              <h2 className="mt-3 text-[29px] font-black leading-tight tracking-tight text-[#171D63] sm:text-[36px]">
                Un espacio para el cuidado de tu salud y
                bienestar
              </h2>

              <p className="mt-5 text-[13px] leading-7 text-[#65748C]">
                En nuestro sitio podrás consultar diferentes
                categorías de productos, promociones e
                información de nuestras sucursales.
              </p>

              <p className="mt-4 text-[13px] leading-7 text-[#65748C]">
                También estamos preparando una experiencia
                que permita consultar disponibilidad y
                solicitar productos para recogerlos
                directamente en una sucursal.
              </p>

              {/* MINI CARDS */}

              <div className="mt-7 grid grid-cols-2 gap-3">

                <div className="rounded-[17px] border border-[#E1E6EF] bg-white px-4 py-4">
                  <p className="text-[17px] font-black text-[#171D63]">
                    Catálogo
                  </p>

                  <p className="mt-1 text-[10px] leading-4 text-[#8793A6]">
                    Productos organizados por categorías
                  </p>
                </div>

                <div className="rounded-[17px] border border-[#E1E6EF] bg-white px-4 py-4">
                  <p className="text-[17px] font-black text-[#171D63]">
                    Sucursales
                  </p>

                  <p className="mt-1 text-[10px] leading-4 text-[#8793A6]">
                    Consulta nuestras ubicaciones
                  </p>
                </div>
              </div>

              <Link
                to="/productos"
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#171D63] px-6 py-3.5 text-[11px] font-black text-white transition hover:bg-[#252D78]"
              >
                Explorar productos

                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          MISIÓN, VISIÓN Y VALORES
      ================================================== */}

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1320px]">

          {/* TÍTULO */}

          <div className="mx-auto mb-10 max-w-[700px] text-center">

            <div className="flex items-center justify-center gap-2">
              <span className="h-[3px] w-7 rounded-full bg-[#FFD400]" />

              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#171D63]">
                Nuestra esencia
              </p>

              <span className="h-[3px] w-7 rounded-full bg-[#FFD400]" />
            </div>

            <h2 className="mt-3 text-[28px] font-black tracking-tight text-[#171D63] sm:text-[36px]">
              Lo que nos guía cada día
            </h2>

            <p className="mx-auto mt-3 max-w-[570px] text-[12px] leading-6 text-[#718098]">
              Nuestra misión, visión y valores representan
              los principios que orientan la identidad de
              Farmacia Sagrado Corazón.
            </p>
          </div>

          {/* MISIÓN + VISIÓN */}

          <div className="grid gap-5 lg:grid-cols-2">

            {/* MISIÓN */}

            <article className="relative min-h-[320px] overflow-hidden rounded-[28px] bg-[#171D63] p-7 shadow-[0_15px_35px_rgba(23,29,99,0.12)] sm:p-9">

              <span
                aria-hidden="true"
                className="absolute -right-2 -top-8 text-[140px] font-black leading-none text-white/[0.035]"
              >
                01
              </span>

              <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-[#FFD400] text-[#171D63]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-6 w-6"
                >
                  <circle cx="12" cy="12" r="8" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="12" cy="12" r="1" />
                </svg>
              </div>

              <div className="relative z-10 mt-8">

                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#FFD400]">
                  Nuestro propósito
                </p>

                <h3 className="mt-2 text-[28px] font-black text-white">
                  Misión
                </h3>

                <p className="mt-4 max-w-[520px] text-[12px] leading-6 text-white/65">
                  Aquí se colocará la misión oficial de
                  Farmacia Sagrado Corazón de Jesús Siglo XXI
                  cuando sea proporcionada y autorizada por
                  la farmacia.
                </p>
              </div>

              <div
                aria-hidden="true"
                className="absolute -bottom-24 -right-20 h-[220px] w-[220px] rounded-full border-[35px] border-[#FFD400]/10"
              />
            </article>

            {/* VISIÓN */}

            <article className="relative min-h-[320px] overflow-hidden rounded-[28px] border border-[#E1E6EF] bg-[#F8FAFD] p-7 sm:p-9">

              <span
                aria-hidden="true"
                className="absolute -right-2 -top-8 text-[140px] font-black leading-none text-[#171D63]/[0.035]"
              >
                02
              </span>

              <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-[#FFF1A6] text-[#171D63]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-6 w-6"
                >
                  <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
                  <circle cx="12" cy="12" r="2.5" />
                </svg>
              </div>

              <div className="relative z-10 mt-8">

                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#C5A500]">
                  Hacia dónde vamos
                </p>

                <h3 className="mt-2 text-[28px] font-black text-[#171D63]">
                  Visión
                </h3>

                <p className="mt-4 max-w-[520px] text-[12px] leading-6 text-[#68768D]">
                  Aquí se colocará la visión oficial de
                  Farmacia Sagrado Corazón de Jesús Siglo XXI
                  cuando sea proporcionada y autorizada por
                  la farmacia.
                </p>
              </div>

              <div
                aria-hidden="true"
                className="absolute -bottom-24 -right-20 h-[220px] w-[220px] rounded-full bg-[#FFD400]/10"
              />
            </article>
          </div>

          {/* =============================================
              VALORES
          ============================================== */}

          <div className="mt-6 overflow-hidden rounded-[28px] border border-[#E1E6EF] bg-white">

            {/* HEADER */}

            <div className="flex flex-col gap-4 border-b border-[#E9EDF3] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">

              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#C5A500]">
                  Nuestros principios
                </p>

                <h3 className="mt-1 text-[24px] font-black text-[#171D63]">
                  Valores
                </h3>
              </div>

              <p className="max-w-[430px] text-[11px] leading-5 text-[#7A879B]">
                Principios que buscamos reflejar en la
                atención y experiencia de nuestros clientes.
              </p>
            </div>

            {/* GRID */}

            <div className="grid sm:grid-cols-2 lg:grid-cols-4">
              {valoresInstitucionales.map(
                (valor, index) => (
                  <article
                    key={valor.id}
                    className={`
                      group relative
                      border-[#E9EDF3]
                      p-6
                      transition-all
                      hover:bg-[#F9FAFC]

                      ${
                        index < 3
                          ? 'lg:border-r'
                          : ''
                      }

                      ${
                        index < 2
                          ? 'border-b lg:border-b-0'
                          : ''
                      }

                      ${
                        index === 2
                          ? 'sm:border-r lg:border-b-0'
                          : ''
                      }
                    `}
                  >
                    <span className="text-[10px] font-black text-[#D0AC00]">
                      {valor.id}
                    </span>

                    <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#FFF4B5] text-[#171D63] transition group-hover:bg-[#FFD400]">
                      <Icono
                        type={valor.icono}
                        className="h-5 w-5"
                      />
                    </div>

                    <h4 className="mt-5 text-[14px] font-black text-[#171D63]">
                      {valor.titulo}
                    </h4>

                    <p className="mt-2 text-[10px] leading-5 text-[#77859A]">
                      {valor.descripcion}
                    </p>

                    <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#FFD400] transition-all duration-300 group-hover:w-full" />
                  </article>
                )
              )}
            </div>
          </div>

          {/* AVISO */}

          <div className="mt-5 flex items-start gap-3 rounded-[15px] bg-[#F3F5F9] px-5 py-4">

            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-black text-[#171D63]">
              i
            </span>

            <p className="text-[9px] leading-5 text-[#7B879A]">
              El contenido institucional de misión, visión
              y valores se actualizará con la información
              oficial proporcionada por Farmacia Sagrado
              Corazón de Jesús Siglo XXI.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================
          EXPERIENCIA / FORMA DE ATENCIÓN
      ================================================== */}

      <section className="px-4 py-14 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1320px]">

          <div className="mx-auto mb-9 max-w-[650px] text-center">

            <div className="flex items-center justify-center gap-2">
              <span className="h-[3px] w-7 rounded-full bg-[#FFD400]" />

              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#171D63]">
                Pensando en ti
              </p>

              <span className="h-[3px] w-7 rounded-full bg-[#FFD400]" />
            </div>

            <h2 className="mt-3 text-[28px] font-black tracking-tight text-[#171D63] sm:text-[35px]">
              Una experiencia más cercana
            </h2>

            <p className="mt-3 text-[12px] leading-6 text-[#718098]">
              Nuestro sitio está diseñado para ayudarte a
              encontrar fácilmente la información que
              necesitas.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {experiencia.map((item, index) => (
              <article
                key={item.id}
                className="group relative overflow-hidden rounded-[22px] border border-[#E1E6EF] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#CCD5E3] hover:shadow-[0_12px_28px_rgba(23,29,99,0.08)]"
              >
                <span className="absolute right-4 top-3 text-[35px] font-black text-[#171D63]/[0.035]">
                  0{index + 1}
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#FFF4B5] text-[#171D63] transition group-hover:bg-[#FFD400]">
                  <Icono type={item.icono} />
                </div>

                <h3 className="mt-5 text-[15px] font-black text-[#171D63]">
                  {item.titulo}
                </h3>

                <p className="mt-2 text-[11px] leading-5 text-[#748198]">
                  {item.descripcion}
                </p>

                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#FFD400] transition-all duration-300 group-hover:w-full" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================
          BLOQUE VISUAL
      ================================================== */}

      <section className="px-4 pb-14 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1320px]">

          <div className="relative overflow-hidden rounded-[30px] bg-[#171D63]">

            <div className="grid min-h-[390px] lg:grid-cols-[1fr_0.9fr]">

              {/* TEXTO */}

              <div className="relative z-10 flex items-center px-8 py-12 sm:px-11 lg:px-14">

                <div className="max-w-[570px]">

                  <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#FFD400]">
                    Cerca de nuestra comunidad
                  </p>

                  <h2 className="mt-3 text-[29px] font-black leading-[1.1] text-white sm:text-[37px]">
                    Queremos hacer más sencillo encontrar lo
                    que necesitas
                  </h2>

                  <p className="mt-4 max-w-[500px] text-[12px] leading-6 text-white/65">
                    Consulta nuestro catálogo, conoce
                    nuestras promociones y encuentra la
                    sucursal que mejor se adapte a ti.
                  </p>

                  <Link
                    to="/sucursales"
                    className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#FFD400] px-6 py-3.5 text-[11px] font-black text-[#171D63] transition hover:bg-[#FFE45C]"
                  >
                    Conocer sucursales

                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>

              {/* IMAGEN */}

              <div className="relative min-h-[300px] bg-[#252D78]">

                <div className="absolute inset-7 flex items-center justify-center rounded-[24px] border border-white/15 bg-white/[0.04]">

                  <div className="text-center">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[18px] bg-white/10 text-white/60">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        className="h-7 w-7"
                      >
                        <rect
                          x="3"
                          y="3"
                          width="18"
                          height="18"
                          rx="2"
                        />

                        <circle
                          cx="8.5"
                          cy="8.5"
                          r="1.5"
                        />

                        <path d="m21 15-5-5L5 21" />
                      </svg>
                    </div>

                    <p className="mt-3 text-[10px] font-bold text-white/55">
                      Fotografía de la farmacia
                    </p>

                    <p className="mt-1 text-[9px] text-white/35">
                      Imagen pendiente
                    </p>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -bottom-20 -right-20 h-[210px] w-[210px] rounded-full bg-[#FFD400]/15"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          CTA FINAL
      ================================================== */}

      <section className="bg-white px-4 py-12 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1320px]">

          <div className="relative overflow-hidden rounded-[25px] border border-[#E0E6EF] bg-[#F8FAFD] px-7 py-9 sm:px-10">

            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#C5A500]">
                  Estamos cerca de ti
                </p>

                <h2 className="mt-2 text-[25px] font-black text-[#171D63] sm:text-[30px]">
                  Encuentra tu sucursal
                </h2>

                <p className="mt-2 max-w-[620px] text-[12px] leading-6 text-[#718098]">
                  Consulta nuestras ubicaciones y encuentra
                  la sucursal más conveniente para ti.
                </p>
              </div>

              <Link
                to="/sucursales"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#171D63] px-6 py-3.5 text-[11px] font-black text-white transition hover:bg-[#252D78]"
              >
                Ver sucursales

                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>

            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-12 h-[180px] w-[180px] rounded-full bg-[#FFD400]/15"
            />
          </div>
        </div>
      </section>
    </main>
  )
}