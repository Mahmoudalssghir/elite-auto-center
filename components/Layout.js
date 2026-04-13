import { businessDetails } from '../lib/businessDetails'
import { useLocale } from '../lib/useLocale'

export default function Layout({ children }) {
  const { copy } = useLocale()

  return (
    <div className="min-h-screen bg-charcoal text-white antialiased">
      <div className="pt-20 pb-28 md:pb-10">{children}</div>
      <a
        href={businessDetails.phoneHref}
        aria-label={`${copy.common.call} ${businessDetails.name} ${businessDetails.phoneDisplay}`}
        className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-center rounded-full bg-accent px-6 py-4 font-semibold text-black shadow-soft-metal md:hidden"
      >
        {copy.common.call} {businessDetails.phoneDisplay}
      </a>
    </div>
  )
}
