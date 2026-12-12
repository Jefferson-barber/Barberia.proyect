import PageHeader from '../components/PageHeader'
import { NEGOCIO } from '../data/negocio'

const valores = [
  { icon: '✂', title: 'Precisión', desc: 'Cada línea y cada degradado se trabajan con paciencia hasta quedar perfectos.' },
  { icon: '🤝', title: 'Confianza', desc: 'Escuchamos lo que quieres y te recomendamos con honestidad lo que mejor te queda.' },
  { icon: '🧼', title: 'Higiene', desc: 'Herramientas desinfectadas y materiales desechables en cada servicio.' },
  { icon: '☕', title: 'Hospitalidad', desc: 'Un espacio cómodo para conversar, relajarte y salir con buena energía.' },
]

export default function Nosotros() {
  return (
    <div>
      <PageHeader
        title="Nosotros"
        subtitle="Una barbería de barrio con el oficio de siempre y la atención que mereces."
        image="/img/local-barra.jpg"
      />

      <section className="max-w-6xl mx-auto px-4 py-20 grid gap-12 md:grid-cols-2 items-center">
        <div>
          <h2 className="font-display text-4xl font-bold text-stone-900 mb-5">Nuestra historia</h2>
          <p className="text-stone-600 leading-relaxed mb-4">
            Barbería Clásica nació del gusto por el oficio tradicional: la toalla caliente, la navaja
            bien afilada y la conversación sin prisa. Quisimos crear un lugar donde cortarse el cabello
            volviera a ser un momento para uno mismo.
          </p>
          <p className="text-stone-600 leading-relaxed mb-4">
            Hoy atendemos a clientes de todas las edades que buscan un corte bien hecho, desde el
            clásico de caballero hasta los degradados más actuales.
          </p>
          <p className="text-stone-600 leading-relaxed">
            Para organizar mejor nuestra agenda creamos este sistema en línea, con el que
            gestionamos clientes, servicios y citas y evitamos las largas esperas.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="/img/corte-1.jpg" alt="Corte con tijera" className="rounded-2xl h-80 w-full object-cover shadow-lg" loading="lazy" />
          <img src="/img/silla-blanca.jpg" alt="Silla de barbero" className="rounded-2xl h-80 w-full object-cover shadow-lg mt-10" loading="lazy" />
        </div>
      </section>

      <section className="bg-stone-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-brand-400 uppercase tracking-widest text-sm font-semibold mb-2">Misión</p>
            <p className="font-display text-2xl leading-relaxed">
              Brindar cortes y cuidado de barba de alta calidad, con atención personalizada y un
              ambiente cálido que haga sentir a cada cliente como en casa.
            </p>
          </div>
          <div>
            <p className="text-brand-400 uppercase tracking-widest text-sm font-semibold mb-2">Visión</p>
            <p className="font-display text-2xl leading-relaxed">
              Ser la barbería de referencia del sector, reconocida por su técnica, su puntualidad y
              la confianza de sus clientes.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="font-display text-center text-4xl font-bold text-stone-900 mb-12">Nuestros valores</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valores.map(({ icon, title, desc }) => (
            <div key={title} className="bg-white border border-stone-200 rounded-2xl p-6 text-center shadow-sm">
              <p className="text-4xl mb-3">{icon}</p>
              <h3 className="font-display text-xl font-semibold text-stone-900 mb-2">{title}</h3>
              <p className="text-stone-600 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-stone-100 py-16">
        <div className="max-w-md mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-stone-900 mb-6">Horario de atención</h2>
          <ul className="bg-white rounded-2xl shadow-sm divide-y divide-stone-100">
            {NEGOCIO.horario.map(({ dias, horas }) => (
              <li key={dias} className="flex justify-between px-6 py-4 text-sm">
                <span className="font-medium text-stone-800">{dias}</span>
                <span className="text-stone-600">{horas}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
