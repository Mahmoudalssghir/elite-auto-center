/** @type {import('next').NextConfig} */
const supportedLocales = ['en', 'sv', 'ar', 'de']
const defaultLocale = 'en'

const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: supportedLocales,
    defaultLocale,
    localeDetection: false
  }
}

module.exports = nextConfig
