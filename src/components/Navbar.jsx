
import { useEffect, useState } from 'react'
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import logoFarmacia from '../assets/images/logo-farmacia.webp'

// =====================================
// ENLACES PRINCIPALES
// =====================================

const links = [
  { name: 'Inicio', to: '/' },
  { name: 'Promociones', to: '/promociones' },
  { name: 'Productos', to: '/productos' },
  { name: 'Nosotros', to: '/nosotros' },
  { name: 'Sucursales', to: '/sucursales' },
]

// =====================================
// CATEGORÍAS DEL CATÁLOGO
// =====================================

const categories = [
  {
    id: 'medicamentos',
    name: 'Medicamentos',
    subcategories: [
      'Alergología e inmunología',
      'Analgésicos',
      'Antibióticos',
      'Cardiología',
      'Dermatología',
      'Diabetes y endocrinología',
      'Gastroenterología',
      'Ginecología',
      'Neurología',
      'Oftalmología',
      'Respiratorio',
      'Urología',
    ],
  },
  {
    id: 'vitaminas',
    name: 'Vitaminas y suplementos',
    subcategories: [
      'Multivitamínicos',
      'Vitaminas y minerales',
      'Electrolitos',
      'Nutricionales',
    ],
  },
  {
    id: 'cuidado-personal',
    name: 'Cuidado personal y belleza',
    subcategories: [
      'Cuidado de la piel',
      'Cosméticos',
      'Afeitado',
      'Cuidado de pies y manos',
    ],
  },
  {
    id: 'equipo-medico',
    name: 'Equipo médico y diagnóstico',
    subcategories: [
      'Glucosa',
      'Nebulizadores',
      'Oxímetros',
      'Presión arterial',
      'Pruebas de embarazo',
      'Termómetros',
    ],
  },
  {
    id: 'bebes',
    name: 'Bebés',
    subcategories: [
      'Accesorios para bebés',
      'Alimentos para bebés',
      'Cuidado del bebé',
      'Fórmulas infantiles',
      'Pañales',
    ],
  },
  {
    id: 'material-curacion',
    name: 'Material de curación',
    subcategories: [
      'Vendas y gasas',
      'Apósitos',
      'Primeros auxilios',
    ],
  },
]

// =====================================
// ICONOS
// =====================================

function SearchIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

function ArrowIcon({ className = '' }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

// =====================================
// NAVBAR INFORMATIVO
// =====================================

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [openCategory, setOpenCategory] = useState(null)

  // =====================================
  // CERRAR MENÚ
  // =====================================

  const closeMenu = () => {
    setMenuOpen(false)
    setOpenCategory(null)
  }

  // =====================================
  // BUSCADOR DE PRODUCTOS
  // =====================================

  const handleSearch = (e) => {
    e.preventDefault()

    const value = search.trim()

    if (!value) return

    closeMenu()

    navigate(
      `/productos?buscar=${encodeURIComponent(value)}`
    )
  }

  // =====================================
  // CERRAR MENÚ AL CAMBIAR DE PÁGINA
  // =====================================

  useEffect(() => {
    setMenuOpen(false)
    setOpenCategory(null)
  }, [location.pathname, location.search])

  // =====================================
  // CERRAR MENÚ CON ESCAPE
  // =====================================

  useEffect(() => {
    const onEscape = (event) => {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    window.addEventListener('keydown', onEscape)

    return () => {
      window.removeEventListener('keydown', onEscape)
    }
  }, [])

  // =====================================
  // BLOQUEAR SCROLL CON MENÚ ABIERTO
  // =====================================

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  return (
    <header
      className="
        sticky top-0 z-50
        shadow-[0_5px_25px_rgba(23,29,99,0.22)]
      "
    >
      {/* =====================================
          PRIMERA FILA
          LOGO / BUSCADOR / MENÚ
      ====================================== */}

      <div className="bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-10 2xl:px-12">
          <div
            className="
              flex min-h-[88px] items-center
              gap-3 md:gap-6 lg:min-h-[105px]
              lg:gap-10
            "
          >
            {/* LOGO */}

            <Link
              to="/"
              onClick={closeMenu}
              aria-label="Ir al inicio"
              className="
                flex shrink-0 items-center
                transition-transform duration-300
                hover:scale-[1.02]
              "
            >
              <img
                src={logoFarmacia}
                alt="Farmacia Sagrado Corazón de Jesús Siglo XXI"
                className="
                  block
                  w-[110px] sm:w-[155px]
                  md:w-[205px] lg:w-[255px]
                  xl:w-[275px]
                  max-h-[78px]
                  object-contain object-left
                "
              />
            </Link>

            {/* =====================================
                BUSCADOR
            ====================================== */}

            <form
              onSubmit={handleSearch}
              role="search"
              className="
                mx-auto flex h-[44px]
                min-w-0 max-w-[760px]
                flex-1 items-center
                overflow-hidden rounded-full
                border border-[#DFE3ED]
                bg-[#F5F6FA]
                transition-all duration-300
                focus-within:border-[#F2D500]
                focus-within:ring-2
                focus-within:ring-[#F2D500]/20
                md:h-[52px]
              "
            >
              <span
                className="
                  hidden pl-4 pr-2
                  text-[#171D63]
                  sm:flex md:pl-5
                "
              >
                <SearchIcon size={19} />
              </span>

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar medicamentos, vitaminas, productos..."
                aria-label="Buscar productos"
                className="
                  h-full min-w-0 flex-1
                  border-none bg-transparent
                  pl-3 pr-2 text-[12px]
                  text-[#171D63] outline-none
                  placeholder:text-[#8D96AE]
                  sm:pl-0 sm:text-sm
                "
              />

              <button
                type="submit"
                aria-label="Realizar búsqueda"
                className="
                  mr-1 flex h-[38px] w-[38px]
                  shrink-0 items-center
                  justify-center rounded-full
                  bg-[#F2D500] text-[#171D63]
                  transition-all duration-300
                  hover:scale-105 hover:bg-[#FFE500]
                  md:h-[44px] md:w-[44px]
                "
              >
                <SearchIcon />
              </button>
            </form>

            {/* =====================================
                MENÚ HAMBURGUESA
            ====================================== */}

            <button
              type="button"
              onClick={() => {
                setMenuOpen((prev) => !prev)
                setOpenCategory(null)
              }}
              aria-label={
                menuOpen
                  ? 'Cerrar menú de categorías'
                  : 'Abrir menú de categorías'
              }
              aria-expanded={menuOpen}
              aria-controls="menu-categorias"
              className="
                group flex shrink-0
                flex-col items-center
                justify-center gap-1
                text-[#171D63]
              "
            >
              <span
                className="
                  flex h-[43px] w-[43px]
                  flex-col items-center
                  justify-center gap-[5px]
                  rounded-full bg-[#F2D500]
                  transition-all duration-300
                  group-hover:scale-105
                  group-hover:bg-[#FFE500]
                  md:h-[52px] md:w-[52px]
                "
              >
                <span
                  className={`
                    block h-[2.5px] w-5
                    rounded-full bg-[#171D63]
                    transition-all duration-300
                    ${
                      menuOpen
                        ? 'translate-y-[7.5px] rotate-45'
                        : ''
                    }
                  `}
                />

                <span
                  className={`
                    block h-[2.5px] w-5
                    rounded-full bg-[#171D63]
                    transition-all duration-300
                    ${menuOpen ? 'opacity-0' : ''}
                  `}
                />

                <span
                  className={`
                    block h-[2.5px] w-5
                    rounded-full bg-[#171D63]
                    transition-all duration-300
                    ${
                      menuOpen
                        ? '-translate-y-[7.5px] -rotate-45'
                        : ''
                    }
                  `}
                />
              </span>

              <span
                className="
                  hidden text-xs font-bold
                  sm:block md:text-sm
                "
              >
                Menú
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* =====================================
          SEGUNDA FILA
          NAVEGACIÓN PRINCIPAL
      ====================================== */}

      <div
        className="
          border-b-[3px] border-[#F2D500]
          bg-[#171D63]
        "
      >
        <nav
          aria-label="Navegación principal"
          className="
            mx-auto flex max-w-[1450px]
            items-center justify-start
            gap-1 overflow-x-auto
            px-3 sm:justify-center
            sm:gap-3 md:px-8
            lg:gap-8 lg:px-10
          "
        >
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              end={link.to === '/'}
              onClick={closeMenu}
              className={({ isActive }) => `
                relative shrink-0
                whitespace-nowrap
                px-2 py-4
                text-[12px] font-bold
                transition-all duration-300
                sm:px-3 sm:text-sm
                md:py-5
                lg:px-5 lg:text-[15px]
                ${
                  isActive
                    ? 'text-[#F2D500]'
                    : 'text-white/90 hover:text-[#F2D500]'
                }
              `}
            >
              {({ isActive }) => (
                <>
                  {link.name}

                  <span
                    className={`
                      absolute bottom-[8px]
                      left-1/2 h-[3px]
                      -translate-x-1/2
                      rounded-full bg-[#F2D500]
                      transition-all duration-300
                      ${
                        isActive
                          ? 'w-8 opacity-100'
                          : 'w-0 opacity-0'
                      }
                    `}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* =====================================
          FONDO OSCURO DEL MENÚ
      ====================================== */}

      {menuOpen && (
        <button
          type="button"
          aria-label="Cerrar menú de categorías"
          onClick={closeMenu}
          className="
            fixed inset-0 z-[60]
            cursor-default bg-[#10162E]/55
            backdrop-blur-[2px]
          "
        />
      )}

      {/* =====================================
          PANEL LATERAL DE CATEGORÍAS
      ====================================== */}

      <aside
        id="menu-categorias"
        aria-label="Menú de categorías"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`
          fixed right-0 top-0 z-[70]
          flex h-dvh w-[90%]
          max-w-[430px] flex-col
          bg-white
          shadow-[-10px_0_40px_rgba(0,0,0,0.18)]
          transition-transform duration-300 ease-out
          sm:w-[400px]
          ${
            menuOpen
              ? 'translate-x-0'
              : 'translate-x-full'
          }
        `}
      >
        {/* =====================================
            ENCABEZADO
        ====================================== */}

        <div
          className="
            flex items-center justify-between
            bg-[#171D63] px-6 py-6
          "
        >
          <div>
            <p
              className="
                text-xs font-bold uppercase
                tracking-widest text-[#F2D500]
              "
            >
              Explora nuestro catálogo
            </p>

            <h2
              className="
                mt-1 text-xl font-bold text-white
              "
            >
              Categorías
            </h2>
          </div>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Cerrar menú"
            className="
              flex h-10 w-10
              items-center justify-center
              rounded-full bg-white/10
              text-white transition-colors
              hover:bg-white/20
            "
          >
            <CloseIcon />
          </button>
        </div>

        {/* =====================================
            LISTADO DE CATEGORÍAS
        ====================================== */}

        <div className="flex-1 overflow-y-auto px-4 py-5">
          <p
            className="
              px-3 pb-3 text-xs
              font-bold uppercase
              tracking-wider text-[#8D96AE]
            "
          >
            Departamentos y categorías
          </p>

          <div className="flex flex-col gap-1">
            {categories.map((category) => {
              const isExpanded =
                openCategory === category.id

              return (
                <div key={category.id}>
                  {/* CATEGORÍA PRINCIPAL */}

                  <button
                    type="button"
                    onClick={() =>
                      setOpenCategory((prev) =>
                        prev === category.id
                          ? null
                          : category.id
                      )
                    }
                    aria-expanded={isExpanded}
                    className={`
                      flex w-full items-center
                      justify-between gap-3
                      rounded-xl px-4 py-4
                      text-left font-semibold
                      transition-all duration-300
                      ${
                        isExpanded
                          ? 'bg-[#171D63] text-white'
                          : 'text-[#171D63] hover:bg-[#F3F5FB]'
                      }
                    `}
                  >
                    <span>{category.name}</span>

                    <ArrowIcon
                      className={`
                        shrink-0
                        transition-transform duration-300
                        ${
                          isExpanded
                            ? 'rotate-90 text-[#F2D500]'
                            : ''
                        }
                      `}
                    />
                  </button>

                  {/* SUBCATEGORÍAS */}

                  {isExpanded && (
                    <div
                      className="
                        my-2 ml-4 flex flex-col
                        gap-1 border-l-2
                        border-[#F2D500] pl-4
                      "
                    >
                      <Link
                        to={`/productos?categoria=${category.id}`}
                        onClick={closeMenu}
                        className="
                          px-3 py-2.5 text-sm
                          font-bold text-[#171D63]
                          transition-colors
                          hover:text-[#C6A900]
                        "
                      >
                        Ver todos los productos
                      </Link>

                      {category.subcategories.map(
                        (subcategory) => (
                          <Link
                            key={subcategory}
                            to={`/productos?categoria=${category.id}&subcategoria=${encodeURIComponent(
                              subcategory
                            )}`}
                            onClick={closeMenu}
                            className="
                              rounded-lg px-3 py-2.5
                              text-sm text-[#56617C]
                              transition-colors
                              hover:bg-[#F3F5FB]
                              hover:text-[#171D63]
                            "
                          >
                            {subcategory}
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* =====================================
            PIE DEL MENÚ
        ====================================== */}

        <div
          className="
            border-t border-[#E5E8F0] p-5
          "
        >
          <Link
            to="/productos"
            onClick={closeMenu}
            className="
              flex w-full items-center
              justify-center gap-2
              rounded-xl bg-[#F2D500]
              px-5 py-3.5
              font-bold text-[#171D63]
              transition-colors
              hover:bg-[#FFE500]
            "
          >
            Explorar catálogo completo

            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </aside>
    </header>
  )
}

export default Navbar
