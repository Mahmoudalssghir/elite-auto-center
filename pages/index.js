import Head from 'next/head'
import Layout from '../components/Layout'
import Navbar from '../components/Navbar'
import HeroPremium from '../components/HeroPremium'
import Stats from '../components/Stats'
import Services from '../components/Services'
import WhyChoose from '../components/WhyChoose'
import BookingCTA from '../components/BookingCTA'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>Elite Auto Center | Car Service in Helsingborg</title>
        <meta
          name="description"
          content="Professional car service, repair, and diagnostics in Helsingborg. Trusted auto experts for all vehicle needs."
        />
        <meta property="og:title" content="Elite Auto Center | Car Service in Helsingborg" />
        <meta
          property="og:description"
          content="Professional car service, repair, and diagnostics in Helsingborg. Trusted auto experts for all vehicle needs."
        />
        <meta property="og:url" content="https://eliteautocenter.se/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://eliteautocenter.se/" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Layout>
        <Navbar />
        <HeroPremium />

        <main className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
          <Stats />
          <WhyChoose />
          <Services />
          <BookingCTA />
          <ContactSection />
        </main>
        <Footer />
      </Layout>
    </>
  )
}
