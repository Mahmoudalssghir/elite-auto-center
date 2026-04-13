import { normalizeLocale } from './i18n'

function getIntlLocale(locale) {
  const normalizedLocale = normalizeLocale(locale)

  if (normalizedLocale === 'sv') {
    return 'sv-SE'
  }

  if (normalizedLocale === 'de') {
    return 'de-DE'
  }

  if (normalizedLocale === 'ar') {
    return 'ar-u-nu-latn'
  }

  return 'en-GB'
}

export function formatPreferredDate(value, locale = 'en') {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '')

  if (!match) {
    return value || 'Not provided'
  }

  const [, year, month, day] = match
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)))

  return new Intl.DateTimeFormat(getIntlLocale(locale), {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(date)
}

export function formatDateTime(value, locale = 'en') {
  if (!value) {
    return 'Unknown'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat(getIntlLocale(locale), {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}
