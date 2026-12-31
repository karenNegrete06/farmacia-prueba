import { Link } from 'react-router-dom'
import { productos } from '../data/Products'

const destacados = productos.filter((p) => [1, 3, 4, 7].includes(p.id))

export default function FeaturedProductsSection() {
  return (
    <section className="bg-[#F7F8FC] px-4 py-14 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="mx-auto w-fit rounded-full bg-[#171D63] px-8 py-3 text-center text-xl font-black text-white sm:text-2xl">
          Productos destacados
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destacados.map((p) => (
            <Link key={p.id} to={`/productos/${p.id}`} className="rounded-3xl border-2 border-[#FFD400] bg-white p-5 text-center transition hover:border-[#171D63]">
              <img src={p.imagen} alt={p.nombre} loading="lazy" className="h-44 w-full object-contain" />
              <h3 className="mt-4 font-black text-[#171D63]">{p.nombre}</h3>
              <p className="text-sm text-gray-500">{p.gramaje}</p>
            </Link>
          ))}
        </div>
        <Link to="/productos" className="mx-auto mt-8 block w-fit rounded-full bg-[#FFD400] px-7 py-3 font-bold text-[#171D63]">
          Ver todos los productos
        </Link>
      </div>
    </section>
  )
}
