import { useMemo, useState } from 'react'

import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom'

import { productos } from '../data/Products'
import { sucursales } from '../data/branches'

// ======================================================
// DISPONIBILIDAD PROVISIONAL POR SUCURSAL
//
// Después esta información vendrá del inventario real.
// La disponibilidad NO pertenece directamente a la
// sucursal, sino al producto dentro de cada sucursal.
// ======================================================

const disponibilidadProducto = {
  1: true,
  2: true,
  3: false,
}

// ======================================================
// ICONOS
// ======================================================

function ArrowLeftIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-4"
    >
      <path d="M19 12H5" />
      <path d="m10 17-5-5 5-5" />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-4"
    >
      <path d="M5 12h14" />
      <path d="m14 7 5 5-5 5" />
    </svg>
  )
}

function PinIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
    >
      <path d="M12 21s6-5.3 6-11a6 6 0 1 0-12 0c0 5.7 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-4 w-4"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

function StoreIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-6 w-6"
    >
      <path d="M4 10v10h16V10" />
      <path d="M3 10 5 4h14l2 6" />
      <path d="M3 10a3 3 0 0 0 5 2 3 3 0 0 0 4 0 3 3 0 0 0 4 0 3 3 0 0 0 5-2" />
      <path d="M9 20v-5h6v5" />
    </svg>
  )
}

function PackageIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-6 w-6"
    >
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4.5 7.5 7.5 4 7.5-4" />
      <path d="M12 11.5V21" />
    </svg>
  )
}

function CheckIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      className={className}
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-4"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </svg>
  )
}

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

export default function PickupRequest() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // ======================================================
  // PRODUCTO
  // ======================================================

  const producto = useMemo(
    () => productos.find((item) => item.id === Number(id)),
    [id]
  )

  // ======================================================
  // DATOS RECIBIDOS DESDE LA URL
  //
  // Ejemplo:
  // /productos/1/solicitar?sucursal=2&cantidad=3&paso=3
  // ======================================================

  const sucursalURL = Number(searchParams.get('sucursal'))
  const cantidadURL = Number(searchParams.get('cantidad'))
  const pasoURL = Number(searchParams.get('paso'))

  const sucursalInicial = useMemo(() => {
    if (!sucursalURL) {
      return null
    }

    const existe = sucursales.some(
      (sucursal) =>
        sucursal.id === sucursalURL &&
        disponibilidadProducto[sucursal.id]
    )

    return existe ? sucursalURL : null
  }, [sucursalURL])

  const cantidadInicial =
    cantidadURL >= 1 && cantidadURL <= 10
      ? cantidadURL
      : 1

  const pasoInicial =
    pasoURL === 3 && sucursalInicial
      ? 3
      : 1

  // ======================================================
  // ESTADOS
  // ======================================================

  const [paso, setPaso] = useState(
    () => pasoInicial
  )

  const [sucursalId, setSucursalId] = useState(
    () => sucursalInicial
  )

  const [cantidad, setCantidad] = useState(
    () => cantidadInicial
  )

  const [enviada, setEnviada] = useState(false)

  const sucursalSeleccionada = sucursales.find(
    (sucursal) => sucursal.id === sucursalId
  )

  // ======================================================
  // AVANZAR DESDE EL PRODUCTO
  // ======================================================

  const continuarDesdeProducto = () => {
    if (sucursalId) {
      setPaso(3)
      return
    }

    setPaso(2)
  }

  // ======================================================
  // ENVIAR SOLICITUD
  //
  // Si no existe una sesión provisional, enviamos al
  // cliente al Login y conservamos los datos en la URL.
  // ======================================================

  const enviarSolicitud = () => {
    const usuarioGuardado =
      localStorage.getItem('farmacia_usuario')

    if (!usuarioGuardado) {
      const regreso =
        `/productos/${producto.id}/solicitar` +
        `?sucursal=${sucursalId}` +
        `&cantidad=${cantidad}` +
        `&paso=3`

      navigate('/login', {
        state: {
          from: regreso,
        },
      })

      return
    }

    // Provisional:
    // posteriormente aquí enviaremos la solicitud
    // al backend y guardaremos su estado.
    setEnviada(true)
  }

  // ======================================================
  // PRODUCTO NO ENCONTRADO
  // ======================================================

  if (!producto) {
    return (
      <main className="min-h-[70vh] bg-[#F7F8FB] px-5 py-16">
        <div className="mx-auto max-w-[700px] rounded-[28px] border border-[#E3E7ED] bg-white p-10 text-center shadow-[0_15px_40px_rgba(23,29,99,0.06)]">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF4B0] text-[#171D63]">
            <PackageIcon />
          </div>

          <h1 className="mt-5 text-[25px] font-black text-[#171D63]">
            Producto no encontrado
          </h1>

          <p className="mt-3 text-[11px] text-[#7F8A9B]">
            No encontramos el producto que intentas solicitar.
          </p>

          <Link
            to="/productos"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#171D63] px-6 py-3 text-[10px] font-black text-white"
          >
            <ArrowLeftIcon />
            Regresar al catálogo
          </Link>
        </div>
      </main>
    )
  }

  // ======================================================
  // PRODUCTO AGOTADO
  // ======================================================

  if (producto.disponible === false) {
    return (
      <main className="min-h-[70vh] bg-[#F7F8FB] px-5 py-16">
        <div className="mx-auto max-w-[700px] rounded-[28px] border border-[#E3E7ED] bg-white p-10 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F2F3F6] text-[#8D98A7]">
            <PackageIcon />
          </div>

          <p className="mt-5 text-[9px] font-black uppercase tracking-[0.16em] text-[#A0A9B6]">
            No disponible
          </p>

          <h1 className="mt-2 text-[25px] font-black text-[#171D63]">
            Este producto no está disponible
          </h1>

          <p className="mt-3 text-[11px] leading-5 text-[#7F8A9B]">
            Por el momento no es posible iniciar una solicitud
            para recoger este producto.
          </p>

          <Link
            to={`/productos/${producto.id}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#171D63] px-6 py-3 text-[10px] font-black text-white"
          >
            <ArrowLeftIcon />
            Volver al producto
          </Link>
        </div>
      </main>
    )
  }

  // ======================================================
  // SOLICITUD ENVIADA
  // ======================================================

  if (enviada) {
    return (
      <main className="bg-[#F7F8FB] px-5 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[760px]">

          <div className="overflow-hidden rounded-[30px] border border-[#E2E6ED] bg-white shadow-[0_20px_55px_rgba(23,29,99,0.08)]">

            <div className="h-[7px] bg-[#FFD400]" />

            <div className="px-7 py-12 text-center sm:px-12">

              <div className="mx-auto flex h-[82px] w-[82px] items-center justify-center rounded-full bg-[#171D63] text-[#FFD400] shadow-[0_12px_30px_rgba(23,29,99,0.16)]">
                <CheckIcon className="h-8 w-8" />
              </div>

              <p className="mt-7 text-[9px] font-black uppercase tracking-[0.18em] text-[#C1A000]">
                Solicitud registrada
              </p>

              <h1 className="mt-2 text-[29px] font-black tracking-tight text-[#171D63] sm:text-[36px]">
                ¡Solicitud preparada!
              </h1>

              <p className="mx-auto mt-4 max-w-[520px] text-[11px] leading-6 text-[#7A8799]">
                Esta pantalla representa el flujo que tendrá el
                sistema. Cuando conectemos el backend, la farmacia
                recibirá la solicitud y podrá confirmar la
                disponibilidad.
              </p>

              {/* RESUMEN */}

              <div className="mx-auto mt-8 max-w-[520px] rounded-[20px] bg-[#F7F8FB] p-5 text-left">

                <div className="flex justify-between gap-5 border-b border-[#E6E9EF] pb-4">
                  <span className="text-[9px] font-bold text-[#939DAB]">
                    Producto
                  </span>

                  <span className="text-right text-[10px] font-black text-[#171D63]">
                    {producto.nombre}
                  </span>
                </div>

                <div className="flex justify-between gap-5 border-b border-[#E6E9EF] py-4">
                  <span className="text-[9px] font-bold text-[#939DAB]">
                    Sucursal
                  </span>

                  <span className="text-right text-[10px] font-black text-[#171D63]">
                    {sucursalSeleccionada?.nombre}
                  </span>
                </div>

                <div className="flex justify-between gap-5 pt-4">
                  <span className="text-[9px] font-bold text-[#939DAB]">
                    Cantidad
                  </span>

                  <span className="text-[10px] font-black text-[#171D63]">
                    {cantidad}
                  </span>
                </div>
              </div>

              <div className="mt-7 rounded-[16px] border border-[#F1E3A0] bg-[#FFF9DB] px-5 py-4 text-left">
                <div className="flex gap-3">

                  <span className="mt-0.5 text-[#171D63]">
                    <InfoIcon />
                  </span>

                  <p className="text-[9px] leading-5 text-[#746A37]">
                    La solicitud no reserva el producto hasta que
                    la farmacia confirme su disponibilidad.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

                <Link
                  to="/productos"
                  className="inline-flex items-center justify-center rounded-full border border-[#DCE1E9] px-6 py-3 text-[10px] font-black text-[#171D63] transition hover:bg-[#F6F7F9]"
                >
                  Seguir viendo productos
                </Link>

                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#171D63] px-6 py-3 text-[10px] font-black text-white transition hover:bg-[#252D78]"
                >
                  Ir al inicio
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  // ======================================================
  // VISTA PRINCIPAL
  // ======================================================

  return (
    <main className="min-h-screen bg-[#F7F8FB]">

      {/* ==================================================
          ENCABEZADO
      =================================================== */}

      <section className="border-b border-[#E6E9EF] bg-white px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1180px]">

          <button
            type="button"
            onClick={() =>
              navigate(`/productos/${producto.id}`)
            }
            className="group inline-flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.1em] text-[#8C97A7] transition hover:text-[#171D63]"
          >
            <ArrowLeftIcon />
            Volver al producto
          </button>

          <div className="mt-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            <div>
              <div className="flex items-center gap-3">
                <span className="h-[3px] w-8 rounded-full bg-[#FFD400]" />

                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#171D63]">
                  Recoger en sucursal
                </p>
              </div>

              <h1 className="mt-3 text-[31px] font-black tracking-tight text-[#171D63] sm:text-[40px]">
                Solicita tu producto
              </h1>

              <p className="mt-2 text-[11px] text-[#7D899A]">
                Selecciona dónde quieres recogerlo y revisa tu
                solicitud antes de enviarla.
              </p>
            </div>

            <div className="rounded-full bg-[#FFF7CC] px-4 py-2 text-[8px] font-black uppercase tracking-[0.1em] text-[#8E7800]">
              Sin pago en línea
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          CONTENIDO
      =================================================== */}

      <section className="px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1180px]">

          {/* ==================================================
              STEPPER
          =================================================== */}

          <div className="mx-auto mb-10 max-w-[720px]">

            <div className="relative">

              <div className="absolute left-[16%] right-[16%] top-[19px] h-[2px] bg-[#E0E4EB]" />

              <div
                className="absolute left-[16%] top-[19px] h-[2px] bg-[#FFD400] transition-all duration-500"
                style={{
                  width:
                    paso === 1
                      ? '0%'
                      : paso === 2
                        ? '34%'
                        : '68%',
                }}
              />

              <div className="relative flex justify-between">

                <Step
                  numero="1"
                  texto="Producto"
                  activo={paso >= 1}
                  completado={paso > 1}
                />

                <Step
                  numero="2"
                  texto="Sucursal"
                  activo={paso >= 2}
                  completado={paso > 2}
                />

                <Step
                  numero="3"
                  texto="Confirmar"
                  activo={paso >= 3}
                  completado={false}
                />
              </div>
            </div>
          </div>

          {/* ==================================================
              PASO 1
          =================================================== */}

          {paso === 1 && (
            <div className="mx-auto max-w-[900px]">

              <div className="grid overflow-hidden rounded-[27px] border border-[#E1E5EC] bg-white shadow-[0_12px_35px_rgba(23,29,99,0.05)] md:grid-cols-[280px_1fr]">

                {/* FOTO */}

                <div className="flex min-h-[280px] items-center justify-center bg-[#F1F3F6] p-8">

                  {producto.imagen ? (
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      className="max-h-[230px] max-w-full object-contain"
                    />
                  ) : (
                    <div className="text-center text-[#A0A9B6]">
                      <PackageIcon />

                      <p className="mt-3 text-[8px] font-black uppercase tracking-[0.12em]">
                        Imagen del producto
                      </p>
                    </div>
                  )}
                </div>

                {/* INFO */}

                <div className="flex flex-col justify-center p-7 sm:p-9">

                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#EEF0FF] px-3 py-1.5 text-[8px] font-black text-[#171D63]">
                      {producto.categoriaNombre}
                    </span>

                    <span className="rounded-full bg-[#EAF7EF] px-3 py-1.5 text-[8px] font-black text-[#347A50]">
                      Disponible
                    </span>
                  </div>

                  <h2 className="mt-5 text-[25px] font-black leading-tight text-[#171D63]">
                    {producto.nombre}
                  </h2>

                  <p className="mt-2 text-[10px] font-semibold text-[#8B96A6]">
                    {producto.presentacion}
                  </p>

                  

                  <div className="mt-6 rounded-[15px] bg-[#F7F8FA] px-5 py-4">
                    <p className="text-[9px] leading-5 text-[#7B8798]">
                      Este producto se solicitará para recoger
                      directamente en una sucursal de Farmacia
                      Sagrado Corazón.
                    </p>
                  </div>

                  {sucursalSeleccionada && (
                    <div className="mt-4 flex items-center gap-3 rounded-[15px] border border-[#DDE4EF] bg-[#F8FAFD] px-4 py-3">

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF3AD] text-[#171D63]">
                        <PinIcon className="h-4 w-4" />
                      </div>

                      <div>
                        <p className="text-[8px] font-black uppercase tracking-[0.1em] text-[#A0A9B6]">
                          Sucursal seleccionada
                        </p>

                        <p className="mt-0.5 text-[10px] font-black text-[#171D63]">
                          {sucursalSeleccionada.nombre}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex justify-end">

                <button
                  type="button"
                  onClick={continuarDesdeProducto}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#171D63] px-7 py-3.5 text-[10px] font-black text-white transition hover:bg-[#252D78]"
                >
                  {sucursalSeleccionada
                    ? 'Revisar solicitud'
                    : 'Elegir sucursal'}

                  <ArrowRightIcon />
                </button>
              </div>
            </div>
          )}

          {/* ==================================================
              PASO 2
          =================================================== */}

          {paso === 2 && (
            <div>

              <div className="mb-7 text-center">
                <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#C2A000]">
                  Elige dónde recogerlo
                </p>

                <h2 className="mt-2 text-[27px] font-black text-[#171D63]">
                  Selecciona una sucursal
                </h2>

                <p className="mt-2 text-[10px] text-[#8490A1]">
                  La disponibilidad mostrada es provisional hasta
                  conectar el inventario real.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">

                {sucursales.map((sucursal) => {
                  const seleccionada =
                    sucursalId === sucursal.id

                  const disponibleSucursal =
                    disponibilidadProducto[sucursal.id] ??
                    false

                  return (
                    <button
                      key={sucursal.id}
                      type="button"
                      disabled={!disponibleSucursal}
                      onClick={() =>
                        setSucursalId(sucursal.id)
                      }
                      className={`
                        relative overflow-hidden rounded-[22px]
                        border p-5 text-left transition-all

                        ${
                          !disponibleSucursal
                            ? 'cursor-not-allowed border-[#E5E8ED] bg-[#F2F3F5] opacity-65'
                            : seleccionada
                              ? 'border-[#171D63] bg-[#171D63] shadow-[0_14px_35px_rgba(23,29,99,0.14)]'
                              : 'border-[#E0E5EC] bg-white hover:-translate-y-1 hover:border-[#BFC8D5] hover:shadow-[0_12px_30px_rgba(23,29,99,0.06)]'
                        }
                      `}
                    >

                      {seleccionada && (
                        <div className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-[#FFD400] text-[#171D63]">
                          <CheckIcon />
                        </div>
                      )}

                      <div
                        className={`
                          flex h-11 w-11 items-center justify-center
                          rounded-[13px]

                          ${
                            seleccionada
                              ? 'bg-[#FFD400] text-[#171D63]'
                              : 'bg-[#FFF3AD] text-[#171D63]'
                          }
                        `}
                      >
                        <StoreIcon />
                      </div>

                      <p
                        className={`
                          mt-5 text-[8px] font-black uppercase tracking-[0.12em]

                          ${
                            seleccionada
                              ? 'text-[#FFD400]'
                              : disponibleSucursal
                                ? 'text-[#4B8A62]'
                                : 'text-[#A0A8B4]'
                          }
                        `}
                      >
                        {disponibleSucursal
                          ? 'Disponible'
                          : 'No disponible'}
                      </p>

                      <h3
                        className={`
                          mt-1 text-[14px] font-black

                          ${
                            seleccionada
                              ? 'text-white'
                              : 'text-[#171D63]'
                          }
                        `}
                      >
                        {sucursal.nombre}
                      </h3>

                      <div
                        className={`
                          mt-5 space-y-3 border-t pt-4

                          ${
                            seleccionada
                              ? 'border-white/10'
                              : 'border-[#EDF0F4]'
                          }
                        `}
                      >

                        <div className="flex gap-2">
                          <PinIcon className="mt-0.5 h-4 w-4 shrink-0" />

                          <p
                            className={`text-[9px] leading-4 ${
                              seleccionada
                                ? 'text-white/55'
                                : 'text-[#8490A1]'
                            }`}
                          >
                            {sucursal.direccion}
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <ClockIcon />

                          <p
                            className={`text-[9px] ${
                              seleccionada
                                ? 'text-white/55'
                                : 'text-[#8490A1]'
                            }`}
                          >
                            {sucursal.horario}
                          </p>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">

                <button
                  type="button"
                  onClick={() => setPaso(1)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DCE1E8] bg-white px-6 py-3 text-[10px] font-black text-[#171D63] transition hover:bg-[#F5F6F8]"
                >
                  <ArrowLeftIcon />
                  Regresar
                </button>

                <button
                  type="button"
                  disabled={!sucursalId}
                  onClick={() => setPaso(3)}
                  className={`
                    inline-flex items-center justify-center gap-3
                    rounded-full px-7 py-3 text-[10px]
                    font-black transition

                    ${
                      sucursalId
                        ? 'bg-[#171D63] text-white hover:bg-[#252D78]'
                        : 'cursor-not-allowed bg-[#E1E4E9] text-[#9CA5B2]'
                    }
                  `}
                >
                  Revisar solicitud
                  <ArrowRightIcon />
                </button>
              </div>
            </div>
          )}

          {/* ==================================================
              PASO 3
          =================================================== */}

          {paso === 3 && sucursalSeleccionada && (
            <div className="mx-auto grid max-w-[1000px] gap-6 lg:grid-cols-[1fr_360px]">

              {/* RESUMEN */}

              <div className="rounded-[26px] border border-[#E1E5EC] bg-white p-6 sm:p-8">

                <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#C2A000]">
                  Último paso
                </p>

                <h2 className="mt-2 text-[26px] font-black text-[#171D63]">
                  Revisa tu solicitud
                </h2>

                <p className="mt-2 text-[10px] text-[#8490A1]">
                  Verifica que la información sea correcta antes
                  de continuar.
                </p>

                {/* PRODUCTO */}

                <div className="mt-7 flex items-center gap-4 rounded-[17px] bg-[#F7F8FA] p-4">

                  <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-[13px] bg-white text-[#9BA5B2]">
                    {producto.imagen ? (
                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="h-full w-full object-contain p-2"
                      />
                    ) : (
                      <PackageIcon />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[8px] font-black uppercase tracking-[0.1em] text-[#A0A9B6]">
                      Producto
                    </p>

                    <h3 className="mt-1 text-[13px] font-black text-[#171D63]">
                      {producto.nombre}
                    </h3>

                    <p className="mt-1 text-[9px] text-[#8792A2]">
                      {producto.presentacion}
                    </p>
                  </div>

                  
                </div>

                {/* SUCURSAL */}

                <div className="mt-4 rounded-[17px] border border-[#E7EAF0] p-5">

                  <div className="flex items-start gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#FFF3AD] text-[#171D63]">
                      <PinIcon />
                    </div>

                    <div>
                      <p className="text-[8px] font-black uppercase tracking-[0.1em] text-[#A0A9B6]">
                        Recoger en
                      </p>

                      <h3 className="mt-1 text-[13px] font-black text-[#171D63]">
                        {sucursalSeleccionada.nombre}
                      </h3>

                      <p className="mt-1 text-[9px] text-[#8792A2]">
                        {sucursalSeleccionada.direccion}
                      </p>

                      <p className="mt-1 text-[9px] text-[#8792A2]">
                        {sucursalSeleccionada.horario}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPaso(2)}
                    className="mt-4 text-[8px] font-black uppercase tracking-[0.1em] text-[#171D63] underline decoration-[#FFD400] decoration-2 underline-offset-4"
                  >
                    Cambiar sucursal
                  </button>
                </div>

                {/* CANTIDAD */}

                <div className="mt-6 flex items-center justify-between border-t border-[#E9ECF1] pt-6">

                  <div>
                    <p className="text-[11px] font-black text-[#171D63]">
                      Cantidad
                    </p>

                    <p className="mt-1 text-[8px] text-[#909BAA]">
                      Selecciona las piezas que deseas solicitar.
                    </p>
                  </div>

                  <div className="flex items-center rounded-full border border-[#DCE1E8] bg-white p-1">

                    <button
                      type="button"
                      onClick={() =>
                        setCantidad((actual) =>
                          Math.max(1, actual - 1)
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[16px] font-bold text-[#171D63] transition hover:bg-[#F1F3F6]"
                    >
                      −
                    </button>

                    <span className="min-w-[38px] text-center text-[11px] font-black text-[#171D63]">
                      {cantidad}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setCantidad((actual) =>
                          Math.min(10, actual + 1)
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#171D63] text-[15px] font-bold text-white transition hover:bg-[#252D78]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* PANEL DERECHO */}

              <aside className="h-fit overflow-hidden rounded-[26px] bg-[#171D63]">

                <div className="p-6">

                  <p className="text-[8px] font-black uppercase tracking-[0.15em] text-[#FFD400]">
                    Tu solicitud
                  </p>

                  <h3 className="mt-2 text-[20px] font-black text-white">
                    Resumen
                  </h3>

                  <div className="mt-6 space-y-4">

                    <div className="flex justify-between gap-3">
                      <span className="text-[9px] text-white/45">
                        Producto
                      </span>

                      <span className="max-w-[170px] text-right text-[9px] font-bold text-white/85">
                        {producto.nombre}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="text-[9px] text-white/45">
                        Cantidad
                      </span>

                      <span className="text-[9px] font-bold text-white">
                        {cantidad}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="text-[9px] text-white/45">
                        Sucursal
                      </span>

                      <span className="text-right text-[9px] font-bold text-white/85">
                        {sucursalSeleccionada.nombre}
                      </span>
                    </div>
                  </div>

                  <div className="my-6 h-px bg-white/10" />

                  <div className="flex items-end justify-between">

                    <div>
                      <p className="text-[8px] font-bold text-white/40">
                        Precio mostrado
                      </p>

                      <p className="mt-1 text-[8px] text-white/35">
                        No es pago en línea
                      </p>
                    </div>

                    <p className="text-[21px] font-black text-[#FFD400]">
                      ${(producto.precio * cantidad).toFixed(2)}
                    </p>
                  </div>

                  {/* ==================================================
                      BOTÓN PROTEGIDO POR SESIÓN
                  =================================================== */}

                  <button
                    type="button"
                    onClick={enviarSolicitud}
                    className="group mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#FFD400] px-5 py-3.5 text-[10px] font-black text-[#171D63] transition hover:bg-[#FFE35B]"
                  >
                    Enviar solicitud
                    <ArrowRightIcon />
                  </button>
                </div>

                <div className="border-t border-white/10 bg-white/[0.04] px-6 py-5">

                  <div className="flex gap-3">

                    <span className="mt-0.5 shrink-0 text-[#FFD400]">
                      <InfoIcon />
                    </span>

                    <p className="text-[8px] leading-4 text-white/50">
                      La solicitud no reserva el producto hasta
                      que Farmacia Sagrado Corazón confirme su
                      disponibilidad.
                    </p>
                  </div>
                </div>
              </aside>

              <div className="lg:col-span-2">

                <button
                  type="button"
                  onClick={() => setPaso(2)}
                  className="inline-flex items-center gap-2 text-[9px] font-black text-[#171D63]"
                >
                  <ArrowLeftIcon />
                  Regresar a sucursales
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

// ======================================================
// STEPPER
// ======================================================

function Step({
  numero,
  texto,
  activo,
  completado,
}) {
  return (
    <div className="relative z-10 flex flex-col items-center">

      <div
        className={`
          flex h-10 w-10 items-center justify-center
          rounded-full border-[4px] border-[#F7F8FB]
          text-[10px] font-black transition-all

          ${
            activo
              ? 'bg-[#171D63] text-white'
              : 'bg-[#E1E5EB] text-[#909AA8]'
          }
        `}
      >
        {completado ? (
          <CheckIcon className="h-4 w-4 text-[#FFD400]" />
        ) : (
          numero
        )}
      </div>

      <p
        className={`
          mt-2 text-[8px] font-black uppercase
          tracking-[0.1em]

          ${
            activo
              ? 'text-[#171D63]'
              : 'text-[#A1AAB7]'
          }
        `}
      >
        {texto}
      </p>
    </div>
  )
}