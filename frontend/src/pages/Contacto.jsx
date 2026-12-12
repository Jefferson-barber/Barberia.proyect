import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { NEGOCIO } from '../data/negocio'

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', mensaje: '' })

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  // Abre WhatsApp con el mensaje ya escrito; no requiere servidor.
  function handleSubmit(e) {
    e.preventDefault()
    const texto = `Hola, soy ${form.nombre}. ${form.mensaje}`
    window.open(`https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank')
  }

  const mapa = `https://www.google.com/maps?q=${encodeURIComponent(NEGOCIO.ciudad)}&output=embed`

  return (
    <div>
      <PageHeader
        title="Contacto"
        subtitle="Escríbenos, llámanos o pasa a visitarnos. Con gusto resolvemos tus dudas."
        image="/img/silla.jpg"
      />

      <section className="max-w-6xl mx-auto px-4 py-16 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold text-stone-900 mb-6">Información</h2>
          <ul className="space-y-4 text-stone-700 mb-8">
            <li><span className="font-semibold">📍 Dirección:</span> {NEGOCIO.direccion}</li>
            <li><span className="font-semibold">📞 Teléfono:</span> {NEGOCIO.telefono}</li>
            <li><span className="font-semibold">✉️ Correo:</span> {NEGOCIO.email}</li>
          </ul>

          <h3 className="font-display text-2xl font-semibold text-stone-900 mb-3">Horario</h3>
          <ul className="text-sm text-stone-600 space-y-1 mb-8">
            {NEGOCIO.horario.map(({ dias, horas }) => (
              <li key={dias}><span className="font-medium text-stone-800">{dias}:</span> {horas}</li>
            ))}
          </ul>

          <div className="rounded-2xl overflow-hidden shadow-md h-72">
            <iframe
              title="Ubicación de la barbería"
              src={mapa}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl shadow-sm p-8 h-fit">
          <h2 className="font-display text-3xl font-bold text-stone-900 mb-2">Escríbenos</h2>
          <p className="text-stone-500 text-sm mb-6">Tu mensaje se enviará por WhatsApp.</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Nombre</label>
              <input
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
                className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Mensaje</label>
              <textarea
                name="mensaje"
                value={form.mensaje}
                onChange={handleChange}
                required
                rows={5}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Enviar por WhatsApp
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
