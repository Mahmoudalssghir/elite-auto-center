import Link from 'next/link'
import { motion } from 'framer-motion'

function getActionClasses(variant = 'accent') {
  if (variant === 'ghost') {
    return 'btn btn-ghost border border-white/15 text-white focus-ring'
  }

  return 'btn btn-accent focus-ring'
}

export default function PageIntro({ eyebrow, title, description, actions = [] }) {
  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-black/50">
      <img
        src="/hero.jpg"
        alt="Elite Auto Center"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_0%,rgba(0,0,0,0.72)_72%)]" />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative z-10 px-6 py-20 md:px-10 lg:px-14 lg:py-24"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.34em] text-accent/80">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-[clamp(38px,7vw,80px)] font-bold leading-[1.04] tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">{description}</p>

          {actions.length > 0 ? (
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              {actions.map(action =>
                action.external ? (
                  <a
                    key={action.href}
                    href={action.href}
                    target={action.target}
                    rel={action.rel}
                    className={getActionClasses(action.variant)}
                  >
                    {action.label}
                  </a>
                ) : (
                  <Link
                    key={action.href}
                    href={action.href}
                    className={getActionClasses(action.variant)}
                  >
                    {action.label}
                  </Link>
                )
              )}
            </div>
          ) : null}
        </div>
      </motion.div>
    </section>
  )
}
