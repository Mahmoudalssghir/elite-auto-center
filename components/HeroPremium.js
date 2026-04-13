import Link from 'next/link'
import { motion } from 'framer-motion'
import { useLocale } from '../lib/useLocale'

export default function HeroPremium() {
  const { copy, locale } = useLocale()

  const questionCtaLabels = {
    en: 'Have a Question?',
    sv: 'Har du en fråga?',
    ar: 'هل لديك سؤال؟',
    de: 'Haben Sie eine Frage?'
  }

  return (
    <section className="relative flex h-screen w-full items-center justify-center overflow-hidden text-center">
      <img
        src="/hero.jpg"
        alt="Elite Auto Center"
        className="absolute inset-0 h-full w-full scale-105 object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.45)_100%)]" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative z-10 max-w-4xl px-6"
      >
        <h1 className="text-[clamp(40px,8vw,100px)] font-bold leading-[1.05] tracking-tight text-white">
          Elite Auto Center
        </h1>

        <p className="mt-6 text-lg md:text-xl text-white/80">
          {copy.heroPremium.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link
            href="/booking"
            className="btn btn-accent px-8 py-3 rounded-md font-semibold focus-ring"
          >
            {copy.common.bookService}
          </Link>

          <Link
            href={{ pathname: '/', hash: 'contact' }}
            className="btn rounded-md border border-accent/35 bg-accent/10 px-7 py-3 font-semibold text-white transition duration-300 ease-out hover:border-accent hover:bg-accent/15 focus-ring"
          >
            {questionCtaLabels[locale] || questionCtaLabels.en}
          </Link>

          <Link
            href={{ pathname: '/', hash: 'services' }}
            className="btn btn-ghost rounded-md border border-white/20 px-7 py-3 text-white transition duration-300 ease-out hover:border-accent focus-ring"
          >
            {copy.common.viewServices}
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
