
import { useState } from 'react'

import medicamentosImg from '../assets/images/medicamentos.webp'
import cuidadoPersonalImg from '../assets/images/cuidado-personal.webp'
import vitaminasImg from '../assets/images/vitaminas.webp'

// CATEGORÍAS
const categorias = [
  {
    id: 'medicamentos',
    nombre: 'Medicamentos',
    imagen: medicamentosImg,
    icono: '💊',
    fondo: '#DCEEFF',
    enlace: '#productos',
  },
  {
    id: 'otc',
    nombre: 'Medicamentos OTC',
    imagen: null,
    icono: '🩹',
    fondo: '#D9F1FF',
    enlace: '#productos',
  },
  {
    id: 'curacion',
    nombre: 'Curación y ortopedia',
    imagen: null,
    icono: '✚',
    fondo: '#EADFFF',
    enlace: '#productos',
  },
  {
    id: 'vitaminas',
    nombre: 'Vitaminas y suplementos',
    imagen: vitaminasImg,
    icono: '✦',
    fondo: '#DDF4DE',
    enlace: '#productos',
  },
  {
    id: 'equipo-medico',
    nombre: 'Equipo médico',
    imagen: null,
    icono: '🩺',
    fondo: '#DDE8FF',
    enlace: '#productos',
  },
  {
    id: 'bebes',
    nombre: 'Bebés',
    imagen: null,
    icono: '♡',
    fondo: '#FFE0EB',
    enlace: '#productos',
  },
  {
    id: 'cuidado-personal',
    nombre: 'Cuidado personal',
    imagen: cuidadoPersonalImg,
    icono: '🧴',
    fondo: '#D9F4F1',
    enlace: '#productos',
  },
  {
    id: 'hogar',
    nombre: 'Hogar y varios',
    imagen: null,
    icono: '⌂',
    fondo: '#FFF0C8',
    enlace: '#productos',
  },
  {
    id: 'salud-sexual',
    nombre: 'Salud sexual',
    imagen: null,
    icono: '♥',
    fondo: '#F1DEFF',
    enlace: '#productos',
  },
  {
    id: 'genericos',
    nombre: 'Genéricos',
    imagen: null,
    icono: '✚',
    fondo: '#D8E9FF',
    enlace: '#productos',
  },
]

// CINCO CATEGORÍAS POR PÁGINA
const paginas = [
  categorias.slice(0, 5),
  categorias.slice(5, 10),
]

export default function CategoriesSection() {
  const [paginaActual, setPaginaActual] = useState(0)

  const siguiente = () => {
    setPaginaActual(
      (actual) => (actual + 1) % paginas.length
    )
  }

  const anterior = () => {
    setPaginaActual(
      (actual) =>
        (actual - 1 + paginas.length) % paginas.length
    )
  }

  return (
    <section
      id="categorias"
      className="
        w-full bg-white
        px-4 pt-8 pb-9
        sm:px-6
        lg:px-10
      "
    >
      <div className="mx-auto max-w-[1320px]">

        {/* ENCABEZADO */}
        <div
          className="
            mb-6 flex flex-wrap
            items-end justify-between gap-4
          "
        >
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span
                className="
                  h-[3px] w-8
                  rounded-full bg-[#FFD400]
                "
              />

              <p
                className="
                  text-[10px] font-black
                  uppercase tracking-[0.23em]
                  text-[#171D63]
                  sm:text-xs
                "
              >
                Nuestro catálogo
              </p>
            </div>

            <h2
              className="
                text-[27px] font-black
                leading-tight tracking-tight
                text-[#171D63]
                sm:text-4xl
                lg:text-[40px]
              "
            >
              Explora nuestras{' '}
              <span className="text-[#D6A900]">
                categorías
              </span>
            </h2>

            <p
              className="
                mt-2 text-[13px]
                text-[#48659A]
                sm:text-sm
              "
            >
              Encuentra productos para el cuidado
              de tu salud y bienestar.
            </p>
          </div>

          {/* FLECHAS */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={anterior}
              aria-label="Ver categorías anteriores"
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full

                border border-[#D5E2F5]
                bg-white text-[#171D63]

                shadow-[0_4px_14px_rgba(23,29,99,0.08)]

                transition-all duration-300
                hover:-translate-x-1
                hover:border-[#171D63]
                hover:bg-[#EFF5FF]

                active:scale-95

                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-[#171D63]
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
              aria-label="Ver categorías siguientes"
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full

                bg-[#FFD400]
                text-[#171D63]

                shadow-[0_5px_15px_rgba(255,212,0,0.25)]

                transition-all duration-300
                hover:translate-x-1
                hover:bg-[#FFE45C]

                active:scale-95

                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-[#171D63]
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

        {/* CARRUSEL */}
        <div className="overflow-hidden">
          <div
            className="
              flex
              transition-transform duration-700
              ease-[cubic-bezier(0.22,1,0.36,1)]
              motion-reduce:transition-none
            "
            style={{
              transform: `translateX(-${paginaActual * 100}%)`,
            }}
          >
            {paginas.map((grupo, numeroPagina) => (
              <div
                key={numeroPagina}
                className="w-full shrink-0"
                aria-hidden={numeroPagina !== paginaActual}
              >
                {/* CINCO CATEGORÍAS */}
                <div
                  className="
                    grid grid-cols-5
                    gap-2
                    sm:gap-3
                    lg:gap-5

                    pt-3 pb-2
                  "
                >
                  {grupo.map((categoria) => (
                    <a
                      key={categoria.id}
                      href={categoria.enlace}
                      tabIndex={
                        numeroPagina === paginaActual
                          ? 0
                          : -1
                      }
                      aria-label={`Explorar ${categoria.nombre}`}
                      className="
                        group flex min-w-0
                        flex-col items-center
                        text-center

                        focus-visible:rounded-xl
                        focus-visible:outline
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-[#171D63]
                      "
                    >
                      {/* CONTENEDOR EXTERIOR DEL CÍRCULO */}
                      <div
                        className="
                          relative
                          aspect-square
                          w-full

                          max-w-[115px]
                          sm:max-w-[125px]
                          lg:max-w-[135px]

                          rounded-full

                          bg-white
                          p-[4px]

                          shadow-[0_6px_18px_rgba(23,29,99,0.10)]
                          ring-1 ring-[#DCE5F5]

                          transition-all duration-500

                          group-hover:-translate-y-1
                          group-hover:shadow-[0_12px_26px_rgba(23,29,99,0.16)]
                          group-hover:ring-2
                          group-hover:ring-[#FFD400]

                          motion-reduce:transition-none
                        "
                      >
                        {/* CÍRCULO INTERIOR */}
                        <div
                          className="
                            relative
                            h-full w-full
                            overflow-hidden
                            rounded-full
                          "
                          style={{
                            backgroundColor: categoria.fondo,
                          }}
                        >
                          {categoria.imagen ? (
                            /* FOTOGRAFÍA */
                            <img
                              src={categoria.imagen}
                              alt=""
                              loading="lazy"
                              className="
                                absolute inset-0
                                h-full w-full

                                rounded-full
                                object-cover
                                object-center

                                transition-transform duration-700
                                group-hover:scale-[1.03]

                                motion-reduce:transition-none
                              "
                            />
                          ) : (
                            <>
                              {/* DECORACIÓN */}
                              <span
                                aria-hidden="true"
                                className="
                                  pointer-events-none
                                  absolute -right-5 -top-5

                                  h-16 w-16
                                  rounded-full

                                  border-[12px]
                                  border-white/25

                                  sm:h-20 sm:w-20
                                "
                              />

                              <span
                                aria-hidden="true"
                                className="
                                  pointer-events-none
                                  absolute -bottom-5 -left-5

                                  h-16 w-16
                                  rounded-full

                                  bg-white/20

                                  sm:h-20 sm:w-20
                                "
                              />

                              {/* ÍCONO */}
                              <div
                                className="
                                  relative z-10
                                  flex h-full w-full
                                  items-center justify-center
                                "
                              >
                                <span
                                  aria-hidden="true"
                                  className="
                                    font-black
                                    text-[#171D63]

                                    text-[24px]
                                    sm:text-[36px]
                                    lg:text-[48px]

                                    transition-transform duration-500
                                    group-hover:scale-110

                                    motion-reduce:transition-none
                                  "
                                >
                                  {categoria.icono}
                                </span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      {/* NOMBRE DE LA CATEGORÍA */}
                      <h3
                        className="
                          mt-3 max-w-[145px]

                          text-[10px] font-extrabold
                          leading-snug
                          text-[#171D63]

                          sm:text-[12px]
                          lg:text-[14px]

                          transition-colors duration-300
                          group-hover:text-[#C79D00]
                        "
                      >
                        {categoria.nombre}
                      </h3>

                      {/* DETALLE AMARILLO */}
                      <span
                        aria-hidden="true"
                        className="
                          mt-2 h-[3px] w-0
                          rounded-full
                          bg-[#FFD400]

                          transition-all duration-300
                          group-hover:w-8
                        "
                      />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* INDICADORES DEL CARRUSEL */}
        <div
          className="
            mt-5 flex items-center
            justify-center gap-3
          "
          aria-label="Páginas de categorías"
        >
          {paginas.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setPaginaActual(index)}
              aria-label={`Ver grupo ${index + 1} de categorías`}
              aria-current={
                paginaActual === index
                  ? 'page'
                  : undefined
              }
              className={`
                h-[7px] rounded-full
                transition-all duration-500

                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#171D63]

                ${
                  paginaActual === index
                    ? 'w-9 bg-[#FFD400]'
                    : 'w-3 bg-[#C5D5EF] hover:bg-[#171D63]'
                }
              `}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
