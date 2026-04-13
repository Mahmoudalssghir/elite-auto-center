import Head from 'next/head'
import Layout from '../components/Layout'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContactSection from '../components/ContactSection'
import PageIntro from '../components/PageIntro'
import { businessDetails } from '../lib/businessDetails'
import { useLocale } from '../lib/useLocale'

export default function Contact() {
  const { copy } = useLocale()

  return (
    <>
      <Head>
        <title>{`${copy.navbar.contact} | Elite Auto Center`}</title>
        <meta name="description" content={copy.contactSection.description} />
        <meta property="og:title" content={`${copy.navbar.contact} | Elite Auto Center`} />
        <meta property="og:description" content={copy.contactSection.description} />
        <meta property="og:url" content="https://eliteautocenter.se/contact" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://eliteautocenter.se/contact" />
      </Head>

      <Layout>
        <Navbar />

        <main className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
          <PageIntro
            eyebrow={copy.navbar.contact}
            title={copy.contactSection.title}
            description={copy.contactSection.description}
            actions={[
              { href: businessDetails.phoneHref, label: `${copy.common.call} ${businessDetails.phoneDisplay}`, variant: 'accent', external: true },
              { href: businessDetails.emailHref, label: businessDetails.email, variant: 'ghost', external: true }
            ]}
          />
          <ContactSection />
        </main>

        <Footer />
      </Layout>
    </>
  )
}
