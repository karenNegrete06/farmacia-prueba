const beneficios = [
  {
    numero: '01',
    titulo: 'Atención cercana',
    descripcion: 'Estamos para ayudarte a encontrar lo que necesitas.',
  },
  {
    numero: '02',
    titulo: 'Variedad para tu bienestar',
    descripcion: 'Productos para el cuidado de ti y de toda tu familia.',
  },
  {
    numero: '03',
    titulo: 'Recoge en sucursal',
    descripcion: 'Consulta productos y solicita recogerlos en tienda.',
  },
  {
    numero: '04',
    titulo: 'Sucursales cerca de ti',
    descripcion: 'Encuentra fácilmente la farmacia que más te convenga.',
  },
]

export default function BenefitsSection() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-10">
      <div
        className="
          relative mx-auto max-w-[1320px]
          overflow-hidden rounded-[28px]
          bg-[#171D63]
          px-6 py-9
          sm:px-9
          lg:px-12 lg:py-10
        "
      >
        {/* DECORACIÓN */}
        <div
          aria-hidden="true"
          className="
            absolute -right-20 -top-32
            h-[300px] w-[300px]
            rounded-full
            border-[55px] border-white/[0.035]
          "
        />

        <div className="relative z-10">
          <div className="mb-8 max-w-[550px]">
            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.22em] text-[#FFD400]">
              Siempre cerca de ti
            </p>

            <h2 className="text-[27px] font-black leading-tight text-white sm:text-[34px]">
              Tu bienestar es nuestra prioridad
            </h2>
          </div>

          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {beneficios.map((beneficio, index) => (
              <div
                key={beneficio.numero}
                className={`
                  relative py-5
                  sm:px-6
                  lg:px-7

                  ${index !== 0 ? 'lg:border-l lg:border-white/15' : ''}
                `}
              >
                <span className="text-[11px] font-black tracking-widest text-[#FFD400]">
                  {beneficio.numero}
                </span>

                <h3 className="mt-3 text-[17px] font-black text-white">
                  {beneficio.titulo}
                </h3>

                <p className="mt-2 max-w-[230px] text-[12px] leading-relaxed text-[#C9D1EC]">
                  {beneficio.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}