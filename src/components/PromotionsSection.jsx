
import { useState } from 'react'

import promoPrincipal from '../assets/images/productos-naturales.webp'
import promoVitaminas from '../assets/images/medicamentos.webp'
import promoCuidado from '../assets/images/cuidado-personal.webp'

const promociones = [
  {
    id: 1,
    etiqueta: 'ESPECIAL PARA TI',
    titulo: 'Descubre nuestras',
    destacado: 'promociones',
    descripcion:
      'Encuentra novedades y productos seleccionados para el cuidado de tu familia.',
    imagen: promoPrincipal,
    enlace: '#productos',
    color: '#171D63',
  },
  {
    id: 2,
    etiqueta: 'VITAMINAS Y SUPLEMENTOS',
    titulo: 'Cuida de ti',
    destacado: 'todos los días',
    descripcion:
      'Explora opciones para complementar tu bienestar.',
    imagen: promoVitaminas,
    enlace: '#productos',
    color: '#183D91',
  },
  {
    id: 3,
    etiqueta: 'CUIDADO PERSONAL',
    titulo: 'Bienestar para',
    destacado: 'toda la familia',
    descripcion:
      'Descubre nuestra variedad de productos de cuidado personal.',
    imagen: promoCuidado,
    enlace: '#productos',
    color: '#171D63',
  },
]

export default function PromotionsSection() {
  const [actual, setActual] = useState(0)

  const siguiente = () => {
    setActual((prev) => (prev + 1) % promociones.length)
  }

  const anterior = () => {
    setActual(
      (prev) =>
        (prev - 1 + promociones.length) % promociones.length
    )
  }

  return (
    <section
      id="promociones"
      className="relative w-full overflow-hidden bg-white px-4 py-10 sm:px-6 lg:px-10"
    >
      <div className="relative mx-auto max-w-[1320px]">

        {/* ENCABEZADO */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-[3px] w-8 rounded-full bg-[#FFD400]" />

              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#171D63]">
                Descubre nuestras ofertas
              </p>
            </div>

            <h2 className="text-[29px] font-black leading-tight tracking-tight text-[#171D63] sm:text-4xl lg:text-[40px]">
              Promociones{' '}
              <span className="text-[#D6A900]">
                para ti
              </span>
            </h2>

            <p className="mt-2 text-[13px] text-[#536A91] sm:text-sm">
              Novedades y oportunidades para cuidar tu bienestar.
            </p>
          </div>

          {/* FLECHAS */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={anterior}
              aria-label="Promoción anterior"
              className="
                flex h-11 w-11 items-center justify-center
                rounded-full border border-[#DCE5F2]
                bg-white text-[#171D63]
                shadow-[0_4px_14px_rgba(23,29,99,0.08)]
                transition-all duration-300
                hover:-translate-x-1 hover:border-[#171D63]
                active:scale-95
              "
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={siguiente}
              aria-label="Siguiente promoción"
              className="
                flex h-11 w-11 items-center justify-center
                rounded-full bg-[#FFD400] text-[#171D63]
                shadow-[0_5px_16px_rgba(255,212,0,0.28)]
                transition-all duration-300
                hover:translate-x-1 hover:bg-[#FFE45C]
                active:scale-95
              "
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* BANNER PRINCIPAL */}
        <div
          className="
            overflow-hidden rounded-[25px]
            shadow-[0_14px_35px_rgba(23,29,99,0.13)]
            lg:rounded-[30px]
          "
        >
          <div
            className="
              flex transition-transform duration-700
              ease-[cubic-bezier(0.22,1,0.36,1)]
              motion-reduce:transition-none
            "
            style={{
              transform: `translateX(-${actual * 100}%)`,
            }}
          >
            {promociones.map((promo, index) => (
              <div
                key={promo.id}
                className="
                  relative w-full shrink-0
                  overflow-hidden bg-[#171D63]
                "
                aria-hidden={index !== actual}
              >
                <div className="grid min-h-[370px] lg:min-h-[355px] lg:grid-cols-[45%_55%]">

                  {/* LADO IZQUIERDO: TEXTO */}
                  <div
                    className="
                      relative z-10 flex
                      items-center overflow-hidden
                      px-7 py-10
                      sm:px-10
                      lg:px-12 lg:py-10
                    "
                    style={{
                      backgroundColor: promo.color,
                    }}
                  >
                    {/* DECORACIÓN */}
                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none absolute
                        -left-20 -top-24
                        h-64 w-64 rounded-full
                        border-[45px] border-white/[0.04]
                      "
                    />

                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none absolute
                        -bottom-32 -right-16
                        h-64 w-64 rounded-full
                        border-[45px] border-[#FFD400]/10
                      "
                    />

                    <div className="relative z-10 max-w-[450px]">

                      {/* ETIQUETA */}
                      <span
                        className="
                          mb-5 inline-flex items-center
                          gap-2 rounded-full
                          bg-[#FFD400]
                          px-4 py-2
                          text-[10px] font-black
                          uppercase tracking-[0.12em]
                          text-[#171D63]
                        "
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                          aria-hidden="true"
                        >
                          <path d="M20.59 13.41 13.42 20.6a2 2 0 0 1-2.83 0L3 13V3h10l7.59 7.59a2 2 0 0 1 0 2.82Z" />
                          <path d="M7 7h.01" />
                        </svg>

                        {promo.etiqueta}
                      </span>

                      {/* TÍTULO */}
                      <h3
                        className="
                          text-[34px] font-black
                          leading-[1.08] tracking-tight
                          text-white
                          sm:text-[42px]
                          lg:text-[44px]
                          xl:text-[50px]
                        "
                      >
                        {promo.titulo}
                        <br />

                        <span className="text-[#FFD400]">
                          {promo.destacado}
                        </span>
                      </h3>

                      <p
                        className="
                          mt-4 max-w-[370px]
                          text-[13px] leading-relaxed
                          text-[#E1E8FF]
                          sm:text-sm
                        "
                      >
                        {promo.descripcion}
                      </p>

                      {/* BOTÓN */}
                      <a
                        href={promo.enlace}
                        tabIndex={index === actual ? 0 : -1}
                        className="
                          group mt-6 inline-flex
                          items-center gap-3
                          rounded-full bg-white
                          px-6 py-3
                          text-[13px] font-extrabold
                          text-[#171D63]

                          shadow-[0_6px_18px_rgba(0,0,0,0.10)]

                          transition-all duration-300
                          hover:-translate-y-0.5
                          hover:bg-[#FFD400]
                        "
                      >
                        Explorar productos

                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="
                            h-4 w-4
                            transition-transform duration-300
                            group-hover:translate-x-1
                          "
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* LADO DERECHO: FOTOGRAFÍA */}
                  <div
                    className="
                      relative min-h-[220px]
                      overflow-hidden
                      bg-[#EAF3FF]
                      sm:min-h-[270px]
                      lg:min-h-full
                    "
                  >
                    <img
                      src={promo.imagen}
                      alt={promo.etiqueta}
                      loading="lazy"
                      className="
                        absolute inset-0
                        h-full w-full
                        object-cover object-center
                        transition-transform duration-700
                        hover:scale-[1.04]
                      "
                    />

                    {/* DETALLE AMARILLO */}
                    <span
                      aria-hidden="true"
                      className="
                        absolute bottom-0 left-0
                        h-[5px] w-32
                        rounded-r-full
                        bg-[#FFD400]
                      "
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* INDICADORES */}
        <div className="mt-5 flex justify-center gap-2">
          {promociones.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActual(index)}
              aria-label={`Ver promoción ${index + 1}`}
              aria-current={
                actual === index ? 'page' : undefined
              }
              className={`
                h-[7px] rounded-full
                transition-all duration-300

                ${
                  actual === index
                    ? 'w-9 bg-[#FFD400]'
                    : 'w-3 bg-[#CBD7EA] hover:bg-[#171D63]'
                }
              `}
            />
          ))}
        </div>

        {/* PROMOCIONES SECUNDARIAS */}
        <div className="mt-7 grid gap-5 md:grid-cols-2">

          {/* VITAMINAS */}
          <a
            href="#productos"
            className="
              group relative flex
              min-h-[235px] items-center
              overflow-hidden rounded-[24px]

              bg-[#FFF1C9]

              shadow-[0_8px_24px_rgba(23,29,99,0.08)]

              transition-all duration-500
              hover:-translate-y-1
              hover:shadow-[0_16px_32px_rgba(23,29,99,0.15)]
            "
          >
            {/* FOTO A LA DERECHA */}
            <div className="absolute inset-y-0 right-0 w-[58%] overflow-hidden">
              <img
                src={promoVitaminas}
                alt=""
                loading="lazy"
                className="
                  h-full w-full object-cover
                  object-center
                  transition-transform duration-700
                  group-hover:scale-105
                "
              />
            </div>

            {/* DEGRADADO SOLO EN LA UNIÓN */}
            <div
              className="
                pointer-events-none absolute inset-0
                bg-gradient-to-r
                from-[#FFF1C9]
                via-[#FFF1C9] via-[42%]
                to-transparent
              "
            />

            <div className="relative z-10 max-w-[65%] px-6 py-7 sm:px-8">
              <span
                className="
                  mb-3 inline-flex
                  rounded-full bg-white/80
                  px-3 py-1.5
                  text-[10px] font-black
                  tracking-[0.08em]
                  text-[#A37A00]
                "
              >
                VITAMINAS Y SUPLEMENTOS
              </span>

              <h3
                className="
                  text-[24px] font-black
                  leading-tight text-[#171D63]
                  sm:text-[29px]
                "
              >
                Cuida de ti
                <br />
                <span className="text-[#B78B00]">
                  todos los días
                </span>
              </h3>

              <span
                className="
                  mt-5 inline-flex
                  items-center gap-2
                  text-[13px] font-extrabold
                  text-[#171D63]
                "
              >
                Descubrir más

                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>

            <span className="absolute bottom-0 left-0 z-10 h-1 w-24 bg-[#FFD400]" />
          </a>

          {/* CUIDADO PERSONAL */}
          <a
            href="#productos"
            className="
              group relative flex
              min-h-[235px] items-center
              overflow-hidden rounded-[24px]

              bg-[#E1F3FF]

              shadow-[0_8px_24px_rgba(23,29,99,0.08)]

              transition-all duration-500
              hover:-translate-y-1
              hover:shadow-[0_16px_32px_rgba(23,29,99,0.15)]
            "
          >
            {/* FOTO A LA DERECHA */}
            <div className="absolute inset-y-0 right-0 w-[58%] overflow-hidden">
              <img
                src={promoCuidado}
                alt=""
                loading="lazy"
                className="
                  h-full w-full object-cover
                  object-center
                  transition-transform duration-700
                  group-hover:scale-105
                "
              />
            </div>

            <div
              className="
                pointer-events-none absolute inset-0
                bg-gradient-to-r
                from-[#E1F3FF]
                via-[#E1F3FF] via-[42%]
                to-transparent
              "
            />

            <div className="relative z-10 max-w-[65%] px-6 py-7 sm:px-8">
              <span
                className="
                  mb-3 inline-flex
                  rounded-full bg-white/80
                  px-3 py-1.5
                  text-[10px] font-black
                  tracking-[0.08em]
                  text-[#2459A3]
                "
              >
                CUIDADO PERSONAL
              </span>

              <h3
                className="
                  text-[24px] font-black
                  leading-tight text-[#171D63]
                  sm:text-[29px]
                "
              >
                Bienestar para
                <br />

                <span className="text-[#2860A9]">
                  toda la familia
                </span>
              </h3>

              <span
                className="
                  mt-5 inline-flex
                  items-center gap-2
                  text-[13px] font-extrabold
                  text-[#171D63]
                "
              >
                Descubrir más

                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>

            <span className="absolute bottom-0 left-0 z-10 h-1 w-24 bg-[#FFD400]" />
          </a>
        </div>
      </div>
    </section>
  )
}
