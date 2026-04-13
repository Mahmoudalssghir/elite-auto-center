import Link from 'next/link'
import { businessDetails } from '../lib/businessDetails'
import { useLocale } from '../lib/useLocale'

export default function Footer() {
  const { copy } = useLocale()

  return (
    <footer className="mt-20 border-t border-charcoal-2 pt-8">
      <div className="mx-auto grid max-w-[1400px] gap-6 px-6 text-gray-400 md:grid-cols-3 md:px-10 lg:px-16">
        <div>
          <h5 className="text-white font-semibold">{businessDetails.name}</h5>
          <p className="mt-2">{businessDetails.address}</p>
          <a
            href={businessDetails.phoneHref}
            className="mt-1 inline-flex text-accent transition-opacity hover:opacity-80"
          >
            {copy.common.phoneLabel}: {businessDetails.phoneDisplay}
          </a>
          <a
            href={businessDetails.emailHref}
            className="mt-1 block break-all text-accent transition-opacity hover:opacity-80"
          >
            {copy.common.email}: {businessDetails.email}
          </a>
        </div>

        <div>
          <h6 className="text-white font-semibold">{copy.footer.openingHours}</h6>
          <p className="mt-2">{copy.footer.weekdays}</p>
          <p>{copy.footer.saturday}</p>
        </div>

        <div>
          <h6 className="text-white font-semibold">{copy.footer.quickLinks}</h6>
          <div className="mt-2 grid gap-2 text-sm">
            <Link className="text-gray-400 transition-colors hover:text-accent" href="/">
              {copy.navbar.home}
            </Link>
            <Link className="text-gray-400 transition-colors hover:text-accent" href="/services">
              {copy.navbar.services}
            </Link>
            <Link className="text-gray-400 transition-colors hover:text-accent" href="/about">
              {copy.navbar.about}
            </Link>
            <Link className="text-gray-400 transition-colors hover:text-accent" href="/contact">
              {copy.navbar.contact}
            </Link>
            <Link className="text-gray-400 transition-colors hover:text-accent" href="/booking">
              {copy.common.bookService}
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} {businessDetails.name} — {copy.footer.rights}
      </div>
    </footer>
  )
}
