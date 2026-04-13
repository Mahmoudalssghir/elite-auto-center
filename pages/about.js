import Head from 'next/head'
import Layout from '../components/Layout'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhyChoose from '../components/WhyChoose'
import BookingCTA from '../components/BookingCTA'
import ContactSection from '../components/ContactSection'
import PageIntro from '../components/PageIntro'
import { useLocale } from '../lib/useLocale'

export default function About() {
  const { copy } = useLocale()

  return (
    <>
      <Head>
        <title>{`${copy.navbar.about} | Elite Auto Center`}</title>
        <meta name="description" content={copy.whyChoose.description} />
        <meta property="og:title" content={`${copy.navbar.about} | Elite Auto Center`} />
        <meta property="og:description" content={copy.whyChoose.description} />
        <meta property="og:url" content="https://eliteautocenter.se/about" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://eliteautocenter.se/about" />
      </Head>

      <Layout>
        <Navbar />

        <main className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
          <PageIntro
            eyebrow={copy.navbar.about}
            title={copy.whyChoose.title}
            description={copy.whyChoose.description}
            actions={[
              { href: '/booking', label: copy.common.bookService, variant: 'accent' },
              { href: '/contact', label: copy.navbar.contact, variant: 'ghost' }
            ]}
          />
          <WhyChoose />
          <BookingCTA />
          <ContactSection />
        </main>

        <Footer />
      </Layout>
    </>
  )
}
