import Link from 'next/link'
import { motion } from 'framer-motion'
import { businessDetails } from '../lib/businessDetails'
import { useLocale } from '../lib/useLocale'

export default function BookingCTA() {
  const { copy } = useLocale()

  return (
    <section id="book" className="mt-20 section-pad rounded-lg border border-charcoal-2 bg-gradient-to-r from-[#0c0c0d] via-[#0f1112] to-[#0b0b0c] p-6 md:p-8 lg:p-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="max-w-2xl">
          <h3 className="text-3xl md:text-2xl lg:text-3xl font-extrabold">
            {copy.bookingCta.title}
          </h3>
          <p className="text-gray-400 mt-2 text-lg">{copy.bookingCta.description}</p>
          <div className="mt-4 space-y-1 text-sm text-gray-300">
            <p className="font-medium text-white">{businessDetails.name}</p>
            <p>{businessDetails.address}</p>
            <a
              href={businessDetails.phoneHref}
              className="inline-flex text-accent transition-opacity hover:opacity-80"
            >
              {businessDetails.phoneDisplay}
            </a>
            <a
              href={businessDetails.emailHref}
              className="block break-all text-accent transition-opacity hover:opacity-80"
            >
              {businessDetails.email}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
            <Link href="/booking" className="btn btn-accent focus-ring">
              {copy.common.bookNow}
            </Link>
          </motion.div>
          <a
            href={businessDetails.phoneHref}
            className="text-gray-300 border border-gray-700 px-5 py-3 rounded-md text-center hover:text-accent transition-colors"
          >
            {copy.bookingCta.callCta} {businessDetails.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}
