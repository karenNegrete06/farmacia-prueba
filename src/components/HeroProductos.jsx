
import { useEffect, useRef, useState } from 'react'

import bannerDescuentos from '../assets/images/banner-descuentos.webp'
import heroProductos from '../assets/images/hero-productos.webp'

// BANNERS DEL CARRUSEL
const diapositivas = [
  {
    imagen: bannerDescuentos,
    alt: 'Descuentos especiales en productos seleccionados de Farmacia Sagrado Corazón',
  },
  {
    imagen: heroProductos,
    alt: 'Atención cercana en Farmacia Sagrado Corazón',
    titulo: 'Cuidamos tu salud y tu bolsillo',
    descripcion: 'Atención cercana para ti y tu familia.',
  },
]

const DURACION = 6500

const flecha = `
  flex h-9 w-9 items-center justify-center
  rounded-full border border-white/70
  bg-white/90 text-[#171D63]
  shadow-[0_5px_20px_rgba(0,0,0,0.18)]
  backdrop-blur-sm transition-all duration-300
  hover:scale-110 hover:bg-[#FFD400]
  active:scale-95
  focus-visible:outline focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-[#FFD400]
  sm:h-11 sm:w-11
`

export default function HeroProductos() {
  const total = diapositivas.length

  const [posicion, setPosicion] = useState(1)
  const [animar, setAnimar] = useState(true)
  const [pausado, setPausado] = useState(false)
  const [reducirMovimiento, setReducirMovimiento] = useState(false)

  // Se utiliza para reiniciar el cambio automático
  const [reinicio, setReinicio] = useState(0)

  // Proporción original del banner de descuentos
  const [proporcion, setProporcion] = useState(3)

  const moviendo = useRef(false)
  const reiniciando = useRef(false)

  const indiceActual =
    ((posicion - 1) % total + total) % total

  // Copias para crear el efecto infinito
  const imagenes = [
    diapositivas[total - 1],
    ...diapositivas,
    diapositivas[0],
  ]

  // Obtener la proporción real del banner principal
  useEffect(() => {
    const imagen = new Image()

    imagen.onload = () => {
      if (imagen.naturalWidth && imagen.naturalHeight) {
        setProporcion(
          imagen.naturalWidth / imagen.naturalHeight
        )
      }
    }

    imagen.src = bannerDescuentos
  }, [])

  // Detectar si el usuario prefiere menos movimiento
  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const actualizar = () => {
      setReducirMovimiento(media.matches)
    }

    actualizar()

    media.addEventListener?.('change', actualizar)

    return () => {
      media.removeEventListener?.('change', actualizar)
    }
  }, [])

  // Precargar imágenes
  useEffect(() => {
    diapositivas.forEach(({ imagen }) => {
      const precarga = new Image()
      precarga.src = imagen
    })
  }, [])

  // Cambiar diapositiva
  const cambiar = (direccion) => {
    if (moviendo.current || total < 2) return

    moviendo.current = true
    setAnimar(true)
    setPosicion((actual) => actual + direccion)
    setReinicio((actual) => actual + 1)
  }

  // Detectar cuándo termina el movimiento
  const terminarTransicion = (evento) => {
    if (
      evento.target !== evento.currentTarget ||
      evento.propertyName !== 'transform'
    ) {
      return
    }

    if (posicion === total + 1 || posicion === 0) {
      reiniciando.current = true
      setAnimar(false)
      setPosicion(posicion === 0 ? total : 1)
    } else {
      moviendo.current = false
    }
  }

  // Recolocar la copia sin un salto visible
  useEffect(() => {
    if (!reiniciando.current) return

    let segundoFotograma

    const primero = requestAnimationFrame(() => {
      segundoFotograma = requestAnimationFrame(() => {
        reiniciando.current = false
        moviendo.current = false
        setAnimar(true)
      })
    })

    return () => {
      cancelAnimationFrame(primero)

      if (segundoFotograma) {
        cancelAnimationFrame(segundoFotograma)
      }
    }
  }, [posicion])

  // Cambio automático
  useEffect(() => {
    if (pausado || reducirMovimiento || total < 2) return

    const temporizador = window.setTimeout(() => {
      if (!moviendo.current) {
        cambiar(1)
      }
    }, DURACION)

    return () => {
      window.clearTimeout(temporizador)
    }
  }, [pausado, reducirMovimiento, total, reinicio])

  return (
    <section
      id="inicio"
      aria-label="Publicidad y novedades de la farmacia"
      className="relative w-full"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocusCapture={() => setPausado(true)}
      onBlurCapture={(evento) => {
        if (
          !evento.currentTarget.contains(
            evento.relatedTarget
          )
        ) {
          setPausado(false)
        }
      }}
    >
      <div
        className="
          relative w-full overflow-hidden
          border-t-[3px] border-[#FFD400]
          bg-[#102A6A]
        "
      >
        {/*
          El banner utiliza su proporción original.

          En pantallas grandes se limita la altura
          para que las categorías aparezcan antes.
        */}
        <div
          className="
            relative w-full overflow-hidden
            max-h-[420px]
            sm:max-h-[450px]
            lg:max-h-[460px]
          "
          style={{
            aspectRatio: proporcion,
          }}
        >
          {/* PISTA DEL CARRUSEL */}
          <div
            className={`
              flex h-full
              ${
                animar && !reducirMovimiento
                  ? 'transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
                  : 'transition-none'
              }
            `}
            style={{
              transform: `translate3d(-${posicion * 100}%, 0, 0)`,
            }}
            onTransitionEnd={terminarTransicion}
          >
            {imagenes.map((slide, i) => (
              <div
                key={i}
                className="
                  relative h-full w-full shrink-0
                  overflow-hidden bg-[#102A6A]
                "
              >
                {/* IMAGEN PRINCIPAL */}
                <img
  src={slide.imagen}
  alt={slide.alt}
  draggable="false"
  loading={i <= 2 ? 'eager' : 'lazy'}
  className="
    absolute inset-0
    h-full w-full
    object-cover object-center
  "
/>

                {/* TEXTO DEL SEGUNDO BANNER */}
                {slide.titulo && (
                  <>
                    <div
                      className="
                        pointer-events-none
                        absolute inset-0
                        bg-gradient-to-r
                        from-[#102A6A]/60
                        via-[#102A6A]/10
                        to-transparent
                      "
                    />

                    <div
                      className="
                        absolute inset-0
                        flex items-end
                        px-6 pb-6
                        sm:px-10 sm:pb-9
                        lg:px-16 lg:pb-11
                        xl:px-20 xl:pb-12
                      "
                    >
                      <div className="max-w-[520px] text-white">
                        <div
                          className="
                            mb-2 h-[3px] w-12
                            rounded-full bg-[#FFD400]
                            sm:mb-3 sm:w-16
                          "
                        />

                        <h2
                          className="
                            text-lg font-black leading-[1.12]
                            tracking-tight
                            drop-shadow-[0_3px_10px_rgba(0,0,0,0.3)]
                            sm:text-2xl
                            lg:text-[32px]
                            xl:text-[38px]
                          "
                        >
                          {slide.titulo}
                        </h2>

                        <p
                          className="
                            mt-2 text-xs leading-relaxed
                            drop-shadow-md
                            sm:text-sm lg:text-base
                          "
                        >
                          {slide.descripcion}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* FLECHAS */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => cambiar(-1)}
              aria-label="Publicidad anterior"
              className={`
                absolute left-3 top-1/2 z-10
                -translate-y-1/2 sm:left-5
                ${flecha}
              `}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => cambiar(1)}
              aria-label="Publicidad siguiente"
              className={`
                absolute right-3 top-1/2 z-10
                -translate-y-1/2 sm:right-5
                ${flecha}
              `}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>

            <span className="sr-only" aria-live="polite">
              Anuncio {indiceActual + 1} de {total}
            </span>
          </>
        )}

        {/* BORDE AMARILLO INFERIOR */}
        <div
          className="
            pointer-events-none absolute bottom-0 left-0
            z-10 h-[3px] w-full bg-[#FFD400]
          "
        />
      </div>
    </section>
  )
}
