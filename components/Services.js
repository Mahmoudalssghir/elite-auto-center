import { serviceKeys } from '../lib/i18n'
import { useLocale } from '../lib/useLocale'

export default function Services() {
  const { copy } = useLocale()

  return (
    <section id="services" className="mt-20 section-pad">
      <h2 className="text-2xl font-semibold">{copy.services.title}</h2>
      <p className="mt-2 text-gray-400 max-w-2xl">{copy.services.description}</p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
        {serviceKeys.map(serviceKey => (
          <article key={serviceKey} className="rounded-lg border border-transparent bg-charcoal-2 p-6 shadow-sm hover:-translate-y-1 hover:shadow-soft-metal hover:border-accent md:p-8 transition duration-300 ease-out">
            <div className="h-12 w-12 rounded-md bg-black/40 border border-white/6 mb-4 flex items-center justify-center text-accent font-bold">
              {copy.services.items[serviceKey].title[0]}
            </div>
            <h3 className="text-lg font-medium mb-2">{copy.services.items[serviceKey].title}</h3>
            <p className="text-gray-400">{copy.services.items[serviceKey].desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
