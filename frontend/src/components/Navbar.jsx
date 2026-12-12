import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/galeria', label: 'Galería' },
  { to: '/citas', label: 'Citas' },
  { to: '/clientes', label: 'Clientes' },
  { to: '/contacto', label: 'Contacto' },
]

const linkClass = ({ isActive }) =>
  `block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
    isActive
      ? 'bg-brand-500 text-white'
      : 'text-stone-300 hover:bg-stone-700 hover:text-white'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-stone-900 text-white shadow-lg sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <NavLink to="/" className="font-display text-brand-400 font-bold text-xl tracking-wide">
          ✂ Barbería Clásica
        </NavLink>

        <ul className="hidden lg:flex gap-1">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'} className={linkClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen(o => !o)}
          className="lg:hidden p-2 rounded-md text-stone-300 hover:bg-stone-700"
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          <span className="text-2xl leading-none">{open ? '✕' : '☰'}</span>
        </button>
      </div>

      {open && (
        <ul className="lg:hidden px-4 pb-4 space-y-1">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'} className={linkClass} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
