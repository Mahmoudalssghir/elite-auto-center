import { useLocale } from '../lib/useLocale'

export default function Stats() {
  const { copy } = useLocale()

  return (
    <section className="mt-12">
      <div className="mx-auto max-w-[1100px] grid grid-cols-1 gap-6 md:grid-cols-3">
        {copy.stats.items.map(item => (
          <div key={item.label} className="rounded-xl border border-charcoal-2 bg-charcoal-2/60 p-6 text-center">
            <div className="text-3xl md:text-4xl font-extrabold text-accent tracking-tight">{item.value}</div>
            <div className="mt-2 text-sm md:text-base text-gray-300">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
