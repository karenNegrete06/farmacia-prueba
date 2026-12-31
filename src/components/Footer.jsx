export default function Footer() {
  return (
    <footer className="bg-[#10164E] text-white">

      {/* PARTE PRINCIPAL */}
      <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">

          {/* FARMACIA */}
          <div>
            <h2 className="text-xl font-black">
              Farmacia Sagrado Corazón
            </h2>

            <div className="mt-2 h-[3px] w-12 rounded-full bg-[#FFD400]" />

            <p className="mt-5 max-w-[310px] text-[13px] leading-6 text-[#C8D0EA]">
              Cuidando de tu salud y bienestar con atención
              cercana para ti y tu familia.
            </p>
          </div>

          {/* NAVEGACIÓN */}
          <div>
            <h3 className="text-sm font-black">
              Navegación
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-[13px] text-[#C8D0EA]">
              <a href="#inicio" className="transition hover:text-[#FFD400]">
                Inicio
              </a>

              <a href="#productos" className="transition hover:text-[#FFD400]">
                Productos
              </a>

              <a href="#promociones" className="transition hover:text-[#FFD400]">
                Promociones
              </a>

              <a href="#nosotros" className="transition hover:text-[#FFD400]">
                Nosotros
              </a>

              <a href="#sucursales" className="transition hover:text-[#FFD400]">
                Sucursales
              </a>
            </div>
          </div>

          {/* AYUDA */}
          <div>
            <h3 className="text-sm font-black">
              Información
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-[13px] text-[#C8D0EA]">
              <a href="#contacto" className="transition hover:text-[#FFD400]">
                Contacto
              </a>

              <a href="#privacidad" className="transition hover:text-[#FFD400]">
                Aviso de privacidad
              </a>

              <a href="#terminos" className="transition hover:text-[#FFD400]">
                Términos y condiciones
              </a>
            </div>
          </div>

          {/* CONTACTO */}
          <div>
            <h3 className="text-sm font-black">
              Estamos cerca de ti
            </h3>

            <p className="mt-5 text-[13px] leading-6 text-[#C8D0EA]">
              Consulta nuestras sucursales y encuentra la farmacia
              que más te convenga.
            </p>

            <a
              href="#sucursales"
              className="
                mt-5 inline-flex items-center gap-2
                rounded-full bg-[#FFD400]
                px-5 py-2.5
                text-[12px] font-black
                text-[#171D63]
                transition-all duration-300
                hover:bg-[#FFE45C]
              "
            >
              Ver sucursales
              <span>→</span>
            </a>
          </div>
        </div>
      </div>

      {/* PARTE INFERIOR */}
      <div className="border-t border-white/10">
        <div
          className="
            mx-auto flex max-w-[1320px]
            flex-col gap-2
            px-6 py-5
            text-[11px] text-[#9FAACB]

            sm:flex-row
            sm:items-center
            sm:justify-between

            lg:px-10
          "
        >
          <p>
            © 2026 Farmacia Sagrado Corazón de Jesús Siglo XXI.
          </p>

          <p>
            Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}