import Link from 'next/link'
import LanguageSwitcher from './LanguageSwitcher'
import { useLocale } from '../lib/useLocale'

export default function Navbar() {
  const { copy, isRtl } = useLocale()

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-black/30 backdrop-blur-sm border-b border-transparent hover:border-charcoal-2 transition-all">
      <div
        className={`mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10 lg:px-16 ${
          isRtl ? 'flex-row-reverse' : ''
        }`}
      >
        <Link
          href="/"
          className="text-lg font-bold tracking-wide text-white transition-opacity hover:opacity-80"
        >
          Elite Auto Center
        </Link>

        <div className={`flex items-center gap-4 ${isRtl ? 'md:flex-row-reverse' : ''}`}>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link
              href="/"
              className="text-gray-300 hover:text-accent transition duration-300 ease-out focus-ring"
            >
              {copy.navbar.home}
            </Link>
            <Link
              href={{ pathname: '/', hash: 'services' }}
              className="text-gray-300 hover:text-accent transition duration-300 ease-out focus-ring"
            >
              {copy.navbar.services}
            </Link>
            <Link
              href={{ pathname: '/', hash: 'about' }}
              className="text-gray-300 hover:text-accent transition duration-300 ease-out focus-ring"
            >
              {copy.navbar.about}
            </Link>
            <Link
              href={{ pathname: '/', hash: 'contact' }}
              className="text-gray-300 hover:text-accent transition duration-300 ease-out focus-ring"
            >
              {copy.navbar.contact}
            </Link>
          </nav>

          <LanguageSwitcher />
        </div>
      </div>
    </header>
  )
}
