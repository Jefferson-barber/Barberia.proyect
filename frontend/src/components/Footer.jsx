import { Link } from 'react-router-dom'
import { NEGOCIO } from '../data/negocio'

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 text-sm">
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-brand-400 mb-2">✂ {NEGOCIO.nombre}</p>
          <p>Tradición, estilo y precisión en cada corte.</p>
        </div>
        <div>
          <p className="text-white font-semibold mb-2">Visítanos</p>
          <p>{NEGOCIO.direccion}</p>
          <p>Tel. {NEGOCIO.telefono}</p>
          <p>{NEGOCIO.email}</p>
        </div>
        <div>
          <p className="text-white font-semibold mb-2">Enlaces</p>
          <ul className="space-y-1">
            <li><Link to="/nosotros" className="hover:text-brand-400">Nosotros</Link></li>
            <li><Link to="/galeria" className="hover:text-brand-400">Galería</Link></li>
            <li><Link to="/citas" className="hover:text-brand-400">Agendar cita</Link></li>
            <li><Link to="/contacto" className="hover:text-brand-400">Contacto</Link></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-stone-800 text-center py-4">
        © {new Date().getFullYear()} {NEGOCIO.nombre} · Todos los derechos reservados
      </p>
    </footer>
  )
}
