import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { despertarServidor } from './api/client'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Nosotros from './pages/Nosotros'
import Galeria from './pages/Galeria'
import Contacto from './pages/Contacto'
import Clientes from './pages/Clientes'
import Servicios from './pages/Servicios'
import Citas from './pages/Citas'

export default function App() {
  // Despierta el servidor de Render apenas se abre el sitio, para que
  // Citas, Clientes y Servicios carguen más rápido cuando el usuario llegue.
  useEffect(() => {
    despertarServidor()
  }, [])

  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/galeria" element={<Galeria />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/clientes" element={<Clientes />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/citas" element={<Citas />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  )
}
