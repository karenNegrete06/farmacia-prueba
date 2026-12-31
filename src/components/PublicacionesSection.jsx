import jueves from '../assets/images/publicaciones/jueves.webp'
import hialuronico from '../assets/images/publicaciones/hialuronico.webp'

const publicaciones = [
  { imagen: jueves, texto: 'Jueves: 15% de descuento en genéricos, internacionales, naturales y suplementos' },
  { imagen: hialuronico, texto: 'Gomitas con ácido hialurónico, colágeno y biotina' },
]

export default function PublicacionesSection() {
  return (
    <section className="bg-[#171D63] px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-[900px] text-center">
        <h2 className="text-3xl font-black text-white">Nuestras publicaciones</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {publicaciones.map((p) => (
            <a key={p.texto} href={p.imagen} target="_blank" rel="noreferrer">
              <img src={p.imagen} alt={p.texto} loading="lazy" className="w-full rounded-2xl border-4 border-[#FFD400]" />
            </a>
          ))}
        </div>
        <p className="mt-8 rounded-full bg-white px-5 py-3 font-bold text-[#2F7D32]">
          Aceptamos transferencia bancaria, tarjetas y efectivo
        </p>
      </div>
    </section>
  )
}
