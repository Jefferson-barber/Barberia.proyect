import { Link } from 'react-router-dom'

const servicios = [
  {
    img: '/img/corte-2.jpg',
    title: 'Corte de cabello',
    desc: 'Cortes clásicos y modernos hechos a tu medida: degradados, tijera, texturizados y acabado con navaja.',
  },
  {
    img: '/img/barba-bn.jpg',
    title: 'Barba y perfilado',
    desc: 'Diseño y mantenimiento de barba con toalla caliente, aceites y un perfilado limpio que resalta tus rasgos.',
  },
  {
    img: '/img/silla.jpg',
    title: 'Afeitado clásico',
    desc: 'El ritual tradicional con espuma, navaja y loción para una piel suave y un acabado impecable.',
  },
]

const pasos = [
  { n: '01', title: 'Agenda tu cita', desc: 'Elige el servicio, la fecha y la hora que mejor te funcionen.' },
  { n: '02', title: 'Te recibimos', desc: 'Llegas a un espacio cómodo, con café y buena música mientras esperas.' },
  { n: '03', title: 'Sales renovado', desc: 'Te asesoramos sobre el corte ideal y cómo mantenerlo en casa.' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative bg-stone-900 bg-cover bg-center"
        style={{ backgroundImage: 'url(/img/local-espejo.jpg)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/70 to-stone-950/40" />
        <div className="relative max-w-6xl mx-auto px-4 py-28 sm:py-36 text-white">
          <p className="text-brand-400 text-sm font-semibold uppercase tracking-[0.3em] mb-4">
            Bienvenido a
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold mb-6 max-w-2xl leading-tight">
            Barbería Clásica
          </h1>
          <p className="text-stone-200 text-lg max-w-xl mb-10">
            Tradición, estilo y precisión en cada corte. Un lugar donde el oficio del barbero
            se vive con calma, buena conversación y atención a cada detalle.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/citas"
              className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-8 py-3 rounded-full transition-colors"
            >
              Agendar cita
            </Link>
            <Link
              to="/galeria"
              className="border border-white/60 hover:bg-white/10 text-white font-semibold px-8 py-3 rounded-full transition-colors"
            >
              Ver nuestro trabajo
            </Link>
          </div>
        </div>
      </section>

      {/* Presentación */}
      <section className="max-w-6xl mx-auto px-4 py-20 grid gap-12 md:grid-cols-2 items-center">
        <img
          src="/img/local-ladrillo.jpg"
          alt="Interior de la barbería con pared de ladrillo"
          className="rounded-2xl shadow-xl w-full h-96 object-cover"
          loading="lazy"
        />
        <div>
          <p className="text-brand-600 font-semibold uppercase tracking-widest text-sm mb-3">Nuestra esencia</p>
          <h2 className="font-display text-4xl font-bold text-stone-900 mb-5">
            Más que un corte, una experiencia
          </h2>
          <p className="text-stone-600 leading-relaxed mb-4">
            En Barbería Clásica combinamos las técnicas tradicionales del oficio con las tendencias
            actuales. Cada servicio empieza con una conversación: queremos entender tu estilo, tu
            rutina y lo que esperas ver en el espejo.
          </p>
          <p className="text-stone-600 leading-relaxed mb-6">
            Usamos herramientas desinfectadas en cada servicio, productos de calidad y un ambiente
            pensado para que te relajes desde que cruzas la puerta.
          </p>
          <Link to="/nosotros" className="text-brand-600 font-semibold hover:text-brand-700">
            Conoce nuestra historia →
          </Link>
        </div>
      </section>

      {/* Servicios */}
      <section className="bg-stone-100 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-display text-center text-4xl font-bold text-stone-900 mb-3">
            Nuestros servicios
          </h2>
          <p className="text-center text-stone-500 max-w-xl mx-auto mb-12">
            Cada servicio incluye lavado, asesoría de estilo y acabado con productos profesionales.
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            {servicios.map(({ img, title, desc }) => (
              <article key={title} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <img src={img} alt={title} className="h-56 w-full object-cover" loading="lazy" />
                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold text-stone-900 mb-2">{title}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/servicios" className="text-brand-600 font-semibold hover:text-brand-700">
              Ver precios y duración de cada servicio →
            </Link>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="font-display text-center text-4xl font-bold text-stone-900 mb-12">Así de fácil</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {pasos.map(({ n, title, desc }) => (
            <div key={n} className="text-center">
              <p className="font-display text-5xl text-brand-400 font-bold mb-3">{n}</p>
              <h3 className="text-lg font-semibold text-stone-900 mb-2">{title}</h3>
              <p className="text-stone-600 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Llamado a la acción */}
      <section
        className="relative bg-stone-900 bg-cover bg-center"
        style={{ backgroundImage: 'url(/img/corte-tunel.jpg)' }}
      >
        <div className="absolute inset-0 bg-stone-950/75" />
        <div className="relative max-w-3xl mx-auto px-4 py-20 text-center text-white">
          <h2 className="font-display text-4xl font-bold mb-4">¿Listo para tu próximo corte?</h2>
          <p className="text-stone-300 mb-8">Reserva en menos de un minuto y evita esperas.</p>
          <Link
            to="/citas"
            className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Agendar ahora
          </Link>
        </div>
      </section>
    </div>
  )
}
