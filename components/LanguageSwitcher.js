import { languageOptions } from '../lib/i18n'
import { useLocale } from '../lib/useLocale'

export default function LanguageSwitcher() {
  const { locale, copy, router } = useLocale()

  function handleLocaleChange(event) {
    const nextLocale = event.target.value
    router.push(router.asPath, router.asPath, { locale: nextLocale, scroll: false })
  }

  return (
    <label className="flex items-center">
      <span className="sr-only">{copy.navbar.language}</span>
      <select
        value={locale}
        onChange={handleLocaleChange}
        aria-label={copy.navbar.language}
        className="locale-select rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none transition focus:border-accent"
      >
        {languageOptions.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
