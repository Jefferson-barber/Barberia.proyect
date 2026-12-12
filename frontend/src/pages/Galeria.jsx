import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { FOTOS } from '../data/negocio'

const VIDEO_ID = 'vJVSRISghkE'

export default function Galeria() {
  const [abierta, setAbierta] = useState(null)

  useEffect(() => {
    if (!abierta) return
    const onKey = e => e.key === 'Escape' && setAbierta(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [abierta])

  return (
    <div>
      <PageHeader
        title="Galería"
        subtitle="Nuestro espacio, nuestras herramientas y el trabajo que hacemos cada día."
        image="/img/corte-tunel.jpg"
      />

      <section className="max-w-6xl mx-auto px-4 py-16">
        <p className="text-center text-stone-500 mb-10">Haz clic en una foto para verla en grande.</p>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {FOTOS.map(foto => (
            <button
              key={foto.src}
              onClick={() => setAbierta(foto)}
              className="block w-full overflow-hidden rounded-xl shadow-sm group break-inside-avoid"
            >
              <img
                src={foto.src}
                alt={foto.alt}
                loading="lazy"
                className="w-full group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      </section>

      <section className="bg-stone-900 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-3">El oficio en acción</h2>
          <p className="text-stone-400 mb-10">
            Así se trabaja un corte paso a paso: división del cabello, degradado y acabado.
          </p>
          <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
              title="Tutorial de corte de cabello paso a paso"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <p className="text-stone-500 text-xs mt-3">Video: Revista Digital Saloon en YouTube.</p>
        </div>
      </section>

      <p className="text-center text-stone-400 text-xs py-6 px-4">
        Fotografías de Unsplash por {[...new Set(FOTOS.map(f => f.autor))].join(', ')}.
      </p>

      {abierta && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setAbierta(null)}
        >
          <figure className="max-w-5xl" onClick={e => e.stopPropagation()}>
            <img src={abierta.src} alt={abierta.alt} className="max-h-[80vh] w-auto mx-auto rounded-lg" />
            <figcaption className="text-stone-300 text-center mt-3 text-sm">{abierta.alt}</figcaption>
          </figure>
          <button
            onClick={() => setAbierta(null)}
            className="absolute top-4 right-6 text-white text-4xl leading-none"
            aria-label="Cerrar"
          >
            &times;
          </button>
        </div>
      )}
    </div>
  )
}
