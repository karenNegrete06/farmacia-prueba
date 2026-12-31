import foto from '../assets/images/hero-productos.webp'

export default function AboutSection() {
  return (
    <section
      id="nosotros"
      className="overflow-hidden bg-[#F7F9FD] px-4 py-16 sm:px-6 lg:px-10"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* ESPACIO PARA FOTO REAL DE LA FARMACIA */}
        <div className="relative">
          <div
            className="
              flex min-h-[360px]
              items-center justify-center
              overflow-hidden rounded-[28px]
              bg-[#E8EEF8]
              sm:min-h-[430px]
            "
          >
            <img src={foto} alt="Atención en mostrador de farmacia" className="h-full min-h-[360px] w-full self-stretch object-cover" />
          </div>

          {/* DETALLE DECORATIVO */}
          <div
            aria-hidden="true"
            className="
              absolute -bottom-4 -right-4
              -z-0 h-28 w-28
              rounded-[24px] bg-[#FFD400]
            "
          />
        </div>

        {/* INFORMACIÓN */}
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[3px] w-8 rounded-full bg-[#FFD400]" />

            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#171D63]">
              Conócenos
            </p>
          </div>

          <h2
            className="
              max-w-[550px]
              text-[32px] font-black
              leading-[1.1] tracking-tight
              text-[#171D63]
              sm:text-[42px]
            "
          >
            Cuidando de ti y de{' '}
            <span className="text-[#D6A900]">
              tu familia
            </span>
          </h2>

          <p className="mt-5 max-w-[560px] text-[14px] leading-7 text-[#64738E]">
            En Farmacia Sagrado Corazón de Jesús Siglo XXI
            trabajamos para ofrecer una atención cercana y
            facilitar el acceso a productos para el cuidado de
            tu salud y bienestar.
          </p>

          <p className="mt-3 max-w-[560px] text-[14px] leading-7 text-[#64738E]">
            Conoce más sobre nuestra farmacia, nuestras
            sucursales y el compromiso que tenemos con nuestros
            clientes.
          </p>

          <a
            href="#nosotros"
            className="
              group mt-7 inline-flex
              items-center gap-3
              rounded-full
              bg-[#171D63]
              px-6 py-3
              text-[13px] font-black text-white
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-[#242D82]
            "
          >
            Conoce nuestra historia

            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}