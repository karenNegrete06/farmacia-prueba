
import {
  Routes,
  Route,
  Link,
  useLocation,
} from 'react-router-dom'

// Componentes generales
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Páginas principales
import Admin from './pages/Admin'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import PickupRequest from './pages/PickupRequest'
import Promotions from './pages/Promotions'
import About from './pages/About'
import Branches from './pages/Branches'

// Cuenta de usuario
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'

// ========================================
// PÁGINA NO ENCONTRADA
// ========================================

function NotFound() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-[#F7F8FC] px-6 py-16">
      <div className="max-w-md text-center">
        <p className="text-7xl font-black text-[#171D63]">
          404
        </p>

        <h1 className="mt-4 text-2xl font-bold text-[#171D63]">
          Página no encontrada
        </h1>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          Lo sentimos, la página que buscas no existe
          o ha cambiado de dirección.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center justify-center rounded-full bg-[#FFD400] px-7 py-3 font-bold text-[#171D63] transition-colors hover:bg-[#FFE35B]"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  )
}

// ========================================
// COMPONENTE PRINCIPAL
// ========================================

function App() {
  const location = useLocation()

  // Las páginas de autenticación tienen
  // un diseño independiente.
  const esRutaAuth =
    location.pathname === '/login' ||
    location.pathname === '/registro'

  return (
    <>
      {/* NAVBAR */}
      {!esRutaAuth && <Navbar />}

      {/* RUTAS */}
      <Routes>
        <Route path="/admin" element={<Admin />} />
        {/* Inicio */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Catálogo */}
        <Route
          path="/productos"
          element={<Products />}
        />

        {/* Detalle del producto */}
        <Route
          path="/productos/:id"
          element={<ProductDetail />}
        />

        {/* Solicitar producto para recoger */}
        <Route
          path="/productos/:id/solicitar"
          element={<PickupRequest />}
        />

        {/* Promociones */}
        <Route
          path="/promociones"
          element={<Promotions />}
        />

        {/* Nosotros */}
        <Route
          path="/nosotros"
          element={<About />}
        />

        {/* Sucursales */}
        <Route
          path="/sucursales"
          element={<Branches />}
        />

        {/* Iniciar sesión */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Registrarse */}
        <Route
          path="/registro"
          element={<Register />}
        />

        {/* Perfil del cliente */}
        <Route
          path="/perfil"
          element={<Profile />}
        />

        {/* Página no encontrada */}
        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>

      {/* FOOTER */}
      {!esRutaAuth && <Footer />}
    </>
  )
}

export default App
