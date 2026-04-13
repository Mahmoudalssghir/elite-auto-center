import Document, { Html, Head, Main, NextScript } from 'next/document'
import { getDirection, normalizeLocale } from '../lib/i18n'

class MyDocument extends Document {
  render() {
    const locale = normalizeLocale(this.props.__NEXT_DATA__.locale)

    return (
      <Html lang={locale} dir={getDirection(locale)}>
        <Head>
          {/* Clash Display CDN - lightweight CDN font */}
          <link href="https://fonts.cdnfonts.com/css/clash-display" rel="stylesheet" />
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
