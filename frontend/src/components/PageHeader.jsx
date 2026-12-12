export default function PageHeader({ title, subtitle, image }) {
  return (
    <header
      className="relative bg-stone-900 bg-cover bg-center"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="absolute inset-0 bg-stone-950/70" />
      <div className="relative max-w-5xl mx-auto px-4 py-16 sm:py-20 text-center text-white">
        <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">{title}</h1>
        {subtitle && (
          <p className="text-stone-200 text-base sm:text-lg max-w-2xl mx-auto">{subtitle}</p>
        )}
      </div>
    </header>
  )
}
