
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// =====================================================
// IMÁGENES DE PROMOCIONES
// =====================================================

import accuChek from "../assets/images/promociones/Accu-Chek.webp";
import minoxidil from "../assets/images/promociones/Anacastel Minoxidil.webp";
import astopil from "../assets/images/promociones/Astopil.webp";
import avene from "../assets/images/promociones/avene.webp";
import biometik from "../assets/images/promociones/biometik-anti-frizz.webp";
import headShoulders from "../assets/images/promociones/headyshoulders.webp";
import helloKitty from "../assets/images/promociones/hello-kitty.webp";
import herklin from "../assets/images/promociones/Herklin.webp";
import majaFlor from "../assets/images/promociones/maja-flor-ciruelo.webp";
import majaTalco from "../assets/images/promociones/maja-talco.webp";
import medicasp from "../assets/images/promociones/medicasp.webp";
import metamucil from "../assets/images/promociones/metamucil.webp";
import oldSpice from "../assets/images/promociones/old-spice.webp";

// =====================================================
// DATOS
// =====================================================

const promociones = [
  {
    id: 1,
    nombre: "Biometik Anti-Frizz",
    imagen: biometik,
    categoria: "Cuidado capilar",
  },
  {
    id: 2,
    nombre: "Hello Kitty",
    imagen: helloKitty,
    categoria: "Cuidado personal",
  },
  {
    id: 3,
    nombre: "Avène",
    imagen: avene,
    categoria: "Protección solar",
  },
  {
    id: 4,
    nombre: "Anacastel Minoxidil",
    imagen: minoxidil,
    categoria: "Cuidado capilar",
  },
  {
    id: 5,
    nombre: "Head & Shoulders",
    imagen: headShoulders,
    categoria: "Cuidado capilar",
  },
  {
    id: 6,
    nombre: "Metamucil",
    imagen: metamucil,
    categoria: "Salud y bienestar",
  },
  {
    id: 7,
    nombre: "Maja Talco",
    imagen: majaTalco,
    categoria: "Cuidado personal",
  },
  {
    id: 8,
    nombre: "Maja Flor de Ciruelo",
    imagen: majaFlor,
    categoria: "Cuidado personal",
  },
  {
    id: 9,
    nombre: "Old Spice",
    imagen: oldSpice,
    categoria: "Cuidado personal",
  },
  {
    id: 10,
    nombre: "Herklin",
    imagen: herklin,
    categoria: "Cuidado capilar",
  },
  {
    id: 11,
    nombre: "Astopil",
    imagen: astopil,
    categoria: "Cuidado capilar",
  },
  {
    id: 12,
    nombre: "Medicasp",
    imagen: medicasp,
    categoria: "Cuidado capilar",
  },
  {
    id: 13,
    nombre: "Accu-Chek Instant",
    imagen: accuChek,
    categoria: "Equipo médico",
  },
];

const categorias = [
  { nombre: "Todas", imagen: null },
  { nombre: "Cuidado capilar", imagen: headShoulders },
  { nombre: "Cuidado personal", imagen: majaFlor },
  { nombre: "Salud y bienestar", imagen: metamucil },
  { nombre: "Protección solar", imagen: avene },
  { nombre: "Equipo médico", imagen: accuChek },
];

const slides = [
  promociones[0],
  promociones[2],
  promociones[1],
  promociones[5],
  promociones[4],
];

const destacadas = [
  promociones[1],
  promociones[2],
  promociones[3],
  promociones[4],
];

const adicionales = [
  promociones[0],
  promociones[5],
  promociones[6],
  promociones[7],
  promociones[8],
  promociones[9],
  promociones[10],
  promociones[11],
  promociones[12],
];

// =====================================================
// ICONOS
// =====================================================

function Flecha({ derecha = false }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {derecha ? (
        <path d="m9 18 6-6-6-6" />
      ) : (
        <path d="m15 18-6-6 6-6" />
      )}
    </svg>
  );
}

function IconoUbicacion() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.8" />
    </svg>
  );
}

function IconoCorazon() {
  return (
    <svg
      width="27"
      height="27"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}

// =====================================================
// TÍTULOS
// =====================================================

function TituloSeccion({
  titulo,
  destacado,
  descripcion,
}) {
  return (
    <div className="mb-6">
      <div className="mb-3 h-[3px] w-10 rounded-full bg-[#FFD400]" />

      <h2 className="text-[23px] font-extrabold tracking-tight text-[#171D63] sm:text-[28px]">
        {titulo}{" "}
        {destacado && (
          <span className="text-[#C99400]">
            {destacado}
          </span>
        )}
      </h2>

      {descripcion && (
        <p className="mt-2 text-[13px] leading-6 text-[#273453]">
          {descripcion}
        </p>
      )}
    </div>
  );
}

// =====================================================
// TARJETAS DE PROMOCIONES
//
// CORRECCIÓN:
// - Sin aspect-[16/9]
// - Sin object-contain dentro de un marco fijo
// - Imagen a ancho completo
// - Altura natural
// - Sin franjas blancas artificiales
// =====================================================

function TarjetaPromocion({ promocion, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(promocion)}
      aria-label={`Ampliar promoción de ${promocion.nombre}`}
      className="group block w-full overflow-hidden rounded-[15px] border border-[#E1E6F0] bg-white text-left shadow-[0_6px_20px_rgba(23,29,99,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(23,29,99,0.14)]"
    >
      <img
        src={promocion.imagen}
        alt={`Promoción de ${promocion.nombre}`}
        loading="lazy"
        className="block h-auto w-full"
      />
    </button>
  );
}

// =====================================================
// TARJETAS DE CATEGORÍAS
// =====================================================

function TarjetaCategoria({
  categoria,
  activa,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={() => onClick(categoria.nombre)}
      aria-pressed={activa}
      className={`group flex w-full flex-col overflow-hidden rounded-[15px] border text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(23,29,99,0.13)] ${
        activa
          ? "border-[#171D63] shadow-[0_6px_18px_rgba(23,29,99,0.14)]"
          : "border-[#E3E8F2] shadow-[0_4px_14px_rgba(23,29,99,0.07)]"
      }`}
    >
      <div className="h-[95px] w-full overflow-hidden bg-[#F5F7FC] sm:h-[105px] lg:h-[100px]">
        {categoria.nombre === "Todas" ? (
          <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-[2px]">
            {[
              biometik,
              avene,
              metamucil,
              helloKitty,
            ].map((imagen, indice) => (
              <img
                key={indice}
                src={imagen}
                alt=""
                className="block h-full w-full object-cover"
              />
            ))}
          </div>
        ) : (
          <img
            src={categoria.imagen}
            alt={categoria.nombre}
            loading="lazy"
            className="block h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
          />
        )}
      </div>

      <div
        className={`flex min-h-[48px] w-full flex-1 items-center justify-center px-2 py-2 ${
          activa
            ? "bg-[#171D63]"
            : "bg-white group-hover:bg-[#F9FAFF]"
        }`}
      >
        <span
          className={`text-[12px] font-extrabold leading-5 ${
            activa
              ? "text-white"
              : "text-[#171D63]"
          }`}
        >
          {categoria.nombre}
        </span>
      </div>

      <div
        className={`h-[3px] w-full ${
          activa
            ? "bg-[#FFD400]"
            : "bg-transparent"
        }`}
      />
    </button>
  );
}

// =====================================================
// CARRUSEL PRINCIPAL
// =====================================================

function CarruselPromociones({
  onAbrirImagen,
  pausadoExterno,
}) {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);

  const total = slides.length;
  const anterior = (actual - 1 + total) % total;
  const siguiente = (actual + 1) % total;

  useEffect(() => {
    if (pausado || pausadoExterno) return;

    const intervalo = setInterval(() => {
      setActual(
        (indice) => (indice + 1) % total
      );
    }, 6000);

    return () => clearInterval(intervalo);
  }, [pausado, pausadoExterno, total]);

  const mover = (direccion) => {
    setActual(
      (indice) =>
        (indice + direccion + total) % total
    );
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F7F9FF] via-white to-white pb-7 pt-5 sm:pb-9 sm:pt-7">
      <div className="pointer-events-none absolute -left-20 top-8 h-44 w-44 rounded-full bg-[#FFD400]/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-20 top-10 h-48 w-48 rounded-full bg-[#171D63]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1050px] px-4 sm:px-6 lg:px-8">

        {/* ENCABEZADO */}
        <div className="mb-5">
          <div className="mb-2 flex items-center gap-3">
            <span className="h-[3px] w-9 rounded-full bg-[#FFD400]" />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#171D63]">
              Farmacia Sagrado Corazón
            </span>
          </div>

          <h1 className="text-[27px] font-black leading-tight tracking-tight text-[#171D63] sm:text-[31px] lg:text-[34px]">
            <span className="relative inline-block">
              <span className="relative z-10">
                Promociones
              </span>

              <span className="absolute bottom-[2px] left-0 right-0 h-[26%] rounded bg-[#FFD400]/65" />
            </span>{" "}
            que cuidan de ti
          </h1>

          <p className="mt-2 max-w-[700px] text-[12px] leading-5 text-[#273453] sm:text-[13px]">
            Descubre productos y presentaciones especiales
            para tu salud, cuidado personal y bienestar.
          </p>
        </div>

        {/* CARRUSEL */}
        <div
          className="relative"
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
          onFocusCapture={() => setPausado(true)}
          onBlurCapture={(evento) => {
            if (
              !evento.currentTarget.contains(
                evento.relatedTarget
              )
            ) {
              setPausado(false);
            }
          }}
        >
          <div className="relative flex items-center justify-center">

            {/* IMAGEN LATERAL IZQUIERDA */}
            <button
              type="button"
              onClick={() => mover(-1)}
              aria-label={`Ver ${slides[anterior].nombre}`}
              className="absolute left-0 z-0 hidden w-[31%] overflow-hidden rounded-[13px] border-[3px] border-white bg-white shadow-[0_10px_25px_rgba(23,29,99,0.13)] transition-transform hover:-translate-y-1 lg:block"
            >
              <img
                src={slides[anterior].imagen}
                alt={slides[anterior].nombre}
                className="block h-auto w-full"
              />
            </button>

            {/* IMAGEN LATERAL DERECHA */}
            <button
              type="button"
              onClick={() => mover(1)}
              aria-label={`Ver ${slides[siguiente].nombre}`}
              className="absolute right-0 z-0 hidden w-[31%] overflow-hidden rounded-[13px] border-[3px] border-white bg-white shadow-[0_10px_25px_rgba(23,29,99,0.13)] transition-transform hover:-translate-y-1 lg:block"
            >
              <img
                src={slides[siguiente].imagen}
                alt={slides[siguiente].nombre}
                className="block h-auto w-full"
              />
            </button>

            {/* IMAGEN CENTRAL */}
            <div className="relative z-10 w-full max-w-[540px] lg:w-[55%]">
              <button
                type="button"
                onClick={() =>
                  onAbrirImagen(slides[actual])
                }
                aria-label={`Ampliar ${slides[actual].nombre}`}
                className="block w-full overflow-hidden rounded-[14px] border-[3px] border-white bg-white shadow-[0_14px_34px_rgba(23,29,99,0.17)]"
              >
                <img
                  src={slides[actual].imagen}
                  alt={slides[actual].nombre}
                  className="block h-auto w-full"
                />
              </button>
            </div>

            {/* FLECHAS */}
            <button
              type="button"
              onClick={() => mover(-1)}
              aria-label="Promoción anterior"
              className="absolute left-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#171D63] shadow-lg transition hover:bg-[#FFD400] sm:left-3"
            >
              <Flecha />
            </button>

            <button
              type="button"
              onClick={() => mover(1)}
              aria-label="Promoción siguiente"
              className="absolute right-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#171D63] shadow-lg transition hover:bg-[#FFD400] sm:right-3"
            >
              <Flecha derecha />
            </button>
          </div>

          {/* MINIATURAS */}
          <div className="relative z-20 mt-4 flex justify-center gap-2 overflow-x-auto px-2 py-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActual(index)}
                aria-label={`Seleccionar ${slide.nombre}`}
                aria-pressed={actual === index}
                className={`w-[55px] shrink-0 overflow-hidden rounded-[8px] border-2 bg-white shadow-sm transition sm:w-[66px] lg:w-[72px] ${
                  actual === index
                    ? "border-[#FFD400] shadow-md"
                    : "border-white opacity-65 hover:opacity-100"
                }`}
              >
                <img
                  src={slide.imagen}
                  alt={slide.nombre}
                  className="block h-auto w-full"
                />
              </button>
            ))}
          </div>

          {/* INDICADORES */}
          <div className="mt-1 flex justify-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActual(index)}
                aria-label={`Ir a promoción ${index + 1}`}
                className={`h-[6px] rounded-full transition-all ${
                  actual === index
                    ? "w-7 bg-[#FFD400]"
                    : "w-[6px] bg-[#C7CDDB]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================================================
// DESCUENTOS ESPECIALES
// =====================================================

function DiasEspeciales() {
  const descuentos = [
    {
      dia: "LUNES",
      porcentaje: "25%",
      fondo: "from-[#FFF0A5] to-[#FFF9DB]",
      borde: "border-[#F1D15B]",
      linea: "bg-[#E8B800]",
    },
    {
      dia: "JUEVES",
      porcentaje: "15%",
      fondo: "from-[#EAF3FF] to-[#FFFFFF]",
      borde: "border-[#C8DCF6]",
      linea: "bg-[#447CC5]",
    },
    {
      dia: "DOMINGO",
      porcentaje: "10%",
      fondo: "from-[#FFF4C9] to-[#FFFFFF]",
      borde: "border-[#F0DF9B]",
      linea: "bg-[#E8B800]",
    },
  ];

  return (
    <section className="bg-white px-4 py-10 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-[1050px]">

        {/* ENCABEZADO */}
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 h-[4px] w-14 rounded-full bg-[#FFD400]" />

          <h2 className="text-[32px] font-black leading-tight tracking-tight text-[#171D63] sm:text-[40px] lg:text-[44px]">
            Descuentos{" "}
            <span className="text-[#D6A000]">
              especiales
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-[620px] text-[13px] font-medium leading-6 text-[#1E2A4D] sm:text-[14px]">
            Aprovecha nuestros días de descuento y cuida
            tu salud mientras ahorras.
          </p>
        </div>

        {/* TARJETAS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {descuentos.map((item) => (
            <div
              key={item.dia}
              className={`group relative overflow-hidden rounded-[20px] border bg-gradient-to-b ${item.fondo} ${item.borde} px-5 py-7 text-center shadow-[0_8px_24px_rgba(23,29,99,0.09)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(23,29,99,0.15)]`}
            >
              <div
                className={`mx-auto mb-4 h-[4px] w-11 rounded-full ${item.linea}`}
              />

              <p className="text-[13px] font-black uppercase tracking-[0.17em] text-[#171D63]">
                {item.dia}
              </p>

              <div className="my-4 text-[59px] font-black leading-none tracking-tight text-[#171D63] sm:text-[64px]">
                {item.porcentaje}
              </div>

              <p className="text-[13px] font-bold text-[#1B2549]">
                de descuento
              </p>

              <div className="mx-auto mt-5 max-w-[230px] rounded-full border border-white/80 bg-white px-3 py-2.5 shadow-sm">
                <p className="text-[12px] font-extrabold text-[#171D63]">
                  Medicamentos genéricos
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ADULTOS MAYORES */}
        <div className="mt-6 flex flex-col items-start gap-4 rounded-[18px] border border-[#DCE5F2] bg-gradient-to-r from-[#F0F5FF] to-white p-5 shadow-[0_5px_18px_rgba(23,29,99,0.05)] sm:flex-row sm:items-center sm:p-6">

          <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-[#FFE36B] text-[#171D63] shadow-sm">
            <IconoCorazon />
          </div>

          <div className="flex-1">
            <h3 className="text-[17px] font-extrabold text-[#171D63] sm:text-[19px]">
              Beneficios para adultos mayores
            </h3>

            <p className="mt-1 text-[12px] font-medium leading-6 text-[#1E2A4D] sm:text-[13px]">
              Los martes, miércoles, viernes y sábados
              contamos con descuentos especiales para
              personas de la tercera edad.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:max-w-[230px] sm:justify-end">
            {["MAR", "MIÉ", "VIE", "SÁB"].map((dia) => (
              <span
                key={dia}
                className="rounded-full border border-[#D6DFEE] bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#171D63] shadow-sm"
              >
                {dia}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-5 text-center text-[11px] font-medium leading-5 text-[#273453]">
          Descuentos sujetos a productos participantes
          y condiciones de cada sucursal.
        </p>
      </div>
    </section>
  );
}

// =====================================================
// PÁGINA PRINCIPAL
// =====================================================

export default function Promotions() {
  const [categoriaActiva, setCategoriaActiva] =
    useState("Todas");

  const [imagenAmpliada, setImagenAmpliada] =
    useState(null);

  const carruselInferiorRef = useRef(null);
  const seccionPromocionesRef = useRef(null);

  // CERRAR VISOR CON ESCAPE
  useEffect(() => {
    if (!imagenAmpliada) return;

    const cerrar = (evento) => {
      if (evento.key === "Escape") {
        setImagenAmpliada(null);
      }
    };

    window.addEventListener("keydown", cerrar);

    return () => {
      window.removeEventListener("keydown", cerrar);
    };
  }, [imagenAmpliada]);

  // BLOQUEAR SCROLL AL AMPLIAR IMAGEN
  useEffect(() => {
    if (!imagenAmpliada) return;

    const scrollAnterior =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        scrollAnterior;
    };
  }, [imagenAmpliada]);

  // CAMBIAR CATEGORÍA
  const cambiarCategoria = (nombre) => {
    setCategoriaActiva(nombre);

    seccionPromocionesRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // MOVER CARRUSEL INFERIOR
  const moverCarruselInferior = (direccion) => {
    const elemento = carruselInferiorRef.current;

    if (!elemento) return;

    elemento.scrollBy({
      left:
        direccion *
        Math.min(elemento.clientWidth * 0.8, 650),
      behavior: "smooth",
    });
  };

  const promocionesFiltradas =
    categoriaActiva === "Todas"
      ? promociones
      : promociones.filter(
          (promocion) =>
            promocion.categoria === categoriaActiva
        );

  return (
    <main className="min-h-screen overflow-hidden bg-white">

      {/* =====================================
          1. CARRUSEL PRINCIPAL
      ===================================== */}

      <CarruselPromociones
        onAbrirImagen={setImagenAmpliada}
        pausadoExterno={Boolean(imagenAmpliada)}
      />

      {/* =====================================
          2. DESCUENTOS ESPECIALES
      ===================================== */}

      <DiasEspeciales />

      {/* =====================================
          3. CATEGORÍAS
      ===================================== */}

      <section className="mx-auto max-w-[1200px] px-4 pb-11 pt-7 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <TituloSeccion
            titulo="Explora por categorías"
            descripcion="Encuentra promociones para tu salud y bienestar."
          />

          <button
            type="button"
            onClick={() =>
              cambiarCategoria("Todas")
            }
            className="mb-6 text-[13px] font-bold text-[#171D63] hover:underline"
          >
            Ver todas las promociones
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {categorias.map((categoria) => (
            <TarjetaCategoria
              key={categoria.nombre}
              categoria={categoria}
              activa={
                categoriaActiva === categoria.nombre
              }
              onClick={cambiarCategoria}
            />
          ))}
        </div>
      </section>

      {/* =====================================
          4. PROMOCIONES DESTACADAS
      ===================================== */}

      <section className="bg-[#F8FAFD] py-11 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <TituloSeccion
            titulo="Promociones"
            destacado="destacadas"
            descripcion="Conoce nuestras presentaciones especiales."
          />

          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            {destacadas.map((promocion) => (
              <TarjetaPromocion
                key={promocion.id}
                promocion={promocion}
                onClick={setImagenAmpliada}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          5. PROMOCIONES POR CATEGORÍA
      ===================================== */}

      <section
        ref={seccionPromocionesRef}
        className="scroll-mt-28 bg-white py-11 sm:py-14"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <TituloSeccion
            titulo="Promociones por categoría"
            descripcion="Explora los productos de cada sección."
          />

          {/* FILTROS */}
          <div className="mb-6 flex flex-wrap gap-2">
            {categorias.map((categoria) => (
              <button
                key={categoria.nombre}
                type="button"
                onClick={() =>
                  cambiarCategoria(categoria.nombre)
                }
                aria-pressed={
                  categoriaActiva === categoria.nombre
                }
                className={`rounded-full border px-4 py-2 text-xs font-bold transition sm:text-[13px] ${
                  categoriaActiva === categoria.nombre
                    ? "border-[#171D63] bg-[#171D63] text-white"
                    : "border-[#DDE5F1] bg-white text-[#171D63] hover:border-[#171D63]"
                }`}
              >
                {categoria.nombre}
              </button>
            ))}
          </div>

          {/* GALERÍA CON IMÁGENES COMPLETAS */}
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {promocionesFiltradas.map(
              (promocion) => (
                <TarjetaPromocion
                  key={promocion.id}
                  promocion={promocion}
                  onClick={setImagenAmpliada}
                />
              )
            )}
          </div>
        </div>
      </section>

      {/* =====================================
          6. MÁS PROMOCIONES
      ===================================== */}

      <section className="bg-[#F8FAFD] py-11 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-start justify-between gap-4">
            <TituloSeccion
              titulo="Más promociones"
              descripcion="Descubre más productos destacados."
            />

            <div className="flex shrink-0 gap-2 pt-3">
              <button
                type="button"
                onClick={() =>
                  moverCarruselInferior(-1)
                }
                aria-label="Promociones anteriores"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFE6F2] bg-white text-[#171D63] shadow-sm transition hover:bg-[#FFD400]"
              >
                <Flecha />
              </button>

              <button
                type="button"
                onClick={() =>
                  moverCarruselInferior(1)
                }
                aria-label="Promociones siguientes"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFE6F2] bg-white text-[#171D63] shadow-sm transition hover:bg-[#FFD400]"
              >
                <Flecha derecha />
              </button>
            </div>
          </div>

          <div
            ref={carruselInferiorRef}
            className="flex snap-x snap-mandatory items-start gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {adicionales.map((promocion) => (
              <div
                key={promocion.id}
                className="w-[220px] shrink-0 snap-start sm:w-[260px] lg:w-[280px]"
              >
                <TarjetaPromocion
                  promocion={promocion}
                  onClick={setImagenAmpliada}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          7. SUCURSALES
      ===================================== */}

      <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="relative overflow-hidden rounded-[22px] border border-[#DCE5F2] bg-gradient-to-r from-white via-[#F8FAFF] to-[#EDF4FF] shadow-[0_12px_35px_rgba(23,29,99,0.09)]">

          <div className="h-[5px] w-full bg-gradient-to-r from-[#FFD400] via-[#FFE76A] to-[#171D63]" />

          <div className="flex flex-col items-start justify-between gap-6 px-6 py-7 sm:px-9 sm:py-9 lg:flex-row lg:items-center lg:px-11">

            <div className="flex max-w-[710px] items-start gap-4 sm:gap-5">

              <div className="flex h-[55px] w-[55px] shrink-0 items-center justify-center rounded-[16px] bg-[#171D63] text-[#FFD400] shadow-[0_6px_16px_rgba(23,29,99,0.18)] sm:h-[65px] sm:w-[65px]">
                <IconoUbicacion />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-[3px] w-6 rounded-full bg-[#FFD400]" />

                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#171D63]">
                    Estamos cerca de ti
                  </span>
                </div>

                <h2 className="max-w-[600px] text-[22px] font-black leading-tight tracking-tight text-[#171D63] sm:text-[27px] lg:text-[29px]">
                  Encuentra nuestras promociones
                  <span className="text-[#B88900]">
                    {" "}en tu sucursal
                  </span>
                </h2>

                <p className="mt-3 max-w-[570px] text-[12px] font-medium leading-6 text-[#1E2A4D] sm:text-[13px]">
                  Visítanos y descubre los beneficios
                  que tenemos para ti. Consulta las
                  promociones disponibles directamente
                  en nuestras sucursales.
                </p>
              </div>
            </div>

            <Link
              to="/sucursales"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#FFD400] px-7 py-3.5 text-[13px] font-extrabold text-[#171D63] shadow-[0_6px_18px_rgba(255,212,0,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFE14D] hover:shadow-[0_10px_22px_rgba(255,212,0,0.3)]"
            >
              Ver sucursales
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================
          8. AVISO INFORMATIVO
      ===================================== */}

      <section className="border-t border-[#E9EDF5] bg-[#FAFBFD] px-5 py-7">
        <p className="mx-auto max-w-[950px] text-center text-[12px] font-medium leading-6 text-[#273453]">
          Las imágenes son de carácter informativo.
          Las promociones, descuentos, presentaciones
          y condiciones pueden variar según la sucursal.
          Consulta directamente en Farmacia Sagrado
          Corazón de Jesús Siglo XXI para obtener
          información actualizada.
        </p>
      </section>

      {/* =====================================
          9. VISOR DE IMÁGENES
      ===================================== */}

      {imagenAmpliada && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Promoción de ${imagenAmpliada.nombre}`}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#07102C]/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={() =>
            setImagenAmpliada(null)
          }
        >
          <div
            className="w-full max-w-[1000px] overflow-hidden rounded-[18px] bg-white shadow-2xl"
            onClick={(evento) =>
              evento.stopPropagation()
            }
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-3">
              <h3 className="truncate text-[15px] font-extrabold text-[#171D63]">
                {imagenAmpliada.nombre}
              </h3>

              <button
                type="button"
                onClick={() =>
                  setImagenAmpliada(null)
                }
                aria-label="Cerrar imagen"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0F3F9] text-xl font-bold text-[#171D63] transition hover:bg-[#E0E7F2]"
              >
                ×
              </button>
            </div>

            <div className="flex max-h-[80vh] items-center justify-center overflow-auto bg-[#F8FAFD] p-3 sm:p-4">
              <img
                src={imagenAmpliada.imagen}
                alt={imagenAmpliada.nombre}
                className="max-h-[73vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
