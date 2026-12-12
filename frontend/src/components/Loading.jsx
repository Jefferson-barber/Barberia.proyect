import { useEffect, useState } from 'react'

// El servidor gratuito de Render se apaga cuando no se usa y tarda en despertar.
// Después de unos segundos se explica la espera al usuario.
export default function Loading({ texto = 'Cargando...' }) {
  const [lento, setLento] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLento(true), 4000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center py-16 text-stone-500">
      <div className="h-10 w-10 rounded-full border-4 border-brand-200 border-t-brand-500 animate-spin mb-4" />
      <p>{texto}</p>
      {lento && (
        <p className="text-sm text-stone-400 mt-2 max-w-sm text-center">
          El servidor se está activando. La primera carga del día puede tardar hasta un minuto.
        </p>
      )}
    </div>
  )
}
