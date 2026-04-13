import { useLocale } from '../lib/useLocale'

export default function WhyChoose() {
  const { copy } = useLocale()

  return (
    <section id="about" className="mt-20 section-pad">
      <h2 className="text-2xl font-semibold">{copy.whyChoose.title}</h2>
      <p className="mt-2 text-gray-400 max-w-2xl">{copy.whyChoose.description}</p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-4">
        {copy.whyChoose.points.map(point => (
          <div key={point.title} className="rounded-lg border border-transparent bg-charcoal-2 p-6 hover:-translate-y-1 hover:border-accent md:p-8 transition duration-300 ease-out">
            <div className="text-accent font-extrabold text-2xl mb-3">•</div>
            <h4 className="font-semibold mb-2">{point.title}</h4>
            <p className="text-gray-400 text-sm">{point.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
