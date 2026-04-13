import { useRouter } from 'next/router'
import { getDirection, getTranslations, isRtlLocale, normalizeLocale } from './i18n'

export function useLocale() {
  const router = useRouter()
  const locale = normalizeLocale(router.locale || router.defaultLocale)

  return {
    locale,
    direction: getDirection(locale),
    isRtl: isRtlLocale(locale),
    copy: getTranslations(locale),
    router
  }
}
