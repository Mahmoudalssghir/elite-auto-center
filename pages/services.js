import Head from 'next/head'
import Layout from '../components/Layout'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ServicesSection from '../components/Services'
import BookingCTA from '../components/BookingCTA'
import PageIntro from '../components/PageIntro'
import { useLocale } from '../lib/useLocale'

export default function Services() {
  const { copy } = useLocale()

  return (
    <>
      <Head>
        <title>{`${copy.navbar.services} | Elite Auto Center`}</title>
        <meta name="description" content={copy.services.description} />
        <meta property="og:title" content={`${copy.navbar.services} | Elite Auto Center`} />
        <meta property="og:description" content={copy.services.description} />
        <meta property="og:url" content="https://eliteautocenter.se/services" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://eliteautocenter.se/services" />
      </Head>

      <Layout>
        <Navbar />

        <main className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
          <PageIntro
            eyebrow={copy.navbar.services}
            title={copy.services.title}
            description={copy.services.description}
            actions={[
              { href: '/booking', label: copy.common.bookService, variant: 'accent' },
              { href: '/contact', label: copy.navbar.contact, variant: 'ghost' }
            ]}
          />
          <ServicesSection />
          <BookingCTA />
        </main>

        <Footer />
      </Layout>
    </>
  )
}
