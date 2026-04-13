import { useEffect } from 'react'
import { useRouter } from 'next/router'
import '../styles/globals.css'
import { getDirection, normalizeLocale } from '../lib/i18n'

export default function App({ Component, pageProps }) {
  const router = useRouter()

  useEffect(() => {
    const locale = normalizeLocale(router.locale || router.defaultLocale)
    const direction = getDirection(locale)

    document.documentElement.lang = locale
    document.documentElement.dir = direction
    document.body.dir = direction
  }, [router.defaultLocale, router.locale])

  return <Component {...pageProps} />
}
