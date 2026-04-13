import Head from 'next/head'
import Link from 'next/link'
import Layout from '../../components/Layout'
import Navbar from '../../components/Navbar'
import { formatDateTime, formatPreferredDate } from '../../lib/customerFormatting'
import { getCustomerById } from '../../lib/customerStore'
import { getRequestLabel, localizeService, localizeStatus } from '../../lib/i18n'
import { useLocale } from '../../lib/useLocale'

export default function CustomerDetailsPage({ customer }) {
  const { copy, locale } = useLocale()

  return (
    <>
      <Head>
        <title>
          {customer.fullName} | {copy.meta.customerProfileSuffix}
        </title>
        <meta name="description" content={copy.meta.customerProfileDescription} />
      </Head>

      <Layout>
        <Navbar />

        <main className="px-6 py-10 md:px-10 lg:px-16">
          <section className="mx-auto max-w-[1400px]">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft-metal backdrop-blur md:p-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent/80">
                    {copy.customerDetail.eyebrow}
                  </p>
                  <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
                    {customer.fullName}
                  </h1>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
                    {copy.customerDetail.description}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/customers"
                    className="btn btn-ghost border border-white/15 text-white focus-ring"
                  >
                    {copy.common.allCustomers}
                  </Link>
                  <Link href="/booking" className="btn btn-accent focus-ring">
                    {copy.common.newBooking}
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
              <aside className="rounded-[28px] border border-white/10 bg-black/40 p-6">
                <h2 className="text-2xl font-bold text-white">{copy.customerDetail.contactDetails}</h2>

                <div className="mt-5 grid gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45">{copy.common.email}</p>
                    <p className="mt-2 break-all text-white">{customer.email}</p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45">{copy.common.phone}</p>
                    <p className="mt-2 text-white">{customer.phone}</p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45">{copy.common.customerId}</p>
                    <p className="mt-2 break-all text-white/80">{customer.id}</p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45">{copy.common.customerSince}</p>
                    <p className="mt-2 text-white/80">{formatDateTime(customer.createdAt, locale)}</p>
                  </div>
                </div>
              </aside>

              <div className="rounded-[28px] border border-white/10 bg-black/40 p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white">{copy.customerDetail.savedRequests}</h2>
                    <p className="mt-2 text-white/60">
                      {customer.bookings.length} {getRequestLabel(customer.bookings.length, locale)}{' '}
                      {copy.customerDetail.savedRequestsDescription}
                    </p>
                  </div>
                  <p className="text-sm text-white/45">
                    {copy.common.updatedPrefix} {formatDateTime(customer.updatedAt, locale)}
                  </p>
                </div>

                <div className="mt-6 grid gap-4">
                  {customer.bookings.map(booking => (
                    <article
                      key={booking.id}
                      className="rounded-2xl border border-white/10 bg-white/5 p-5"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.22em] text-accent/75">
                            {localizeStatus(booking.status, locale)}
                          </p>
                          <h3 className="mt-2 text-2xl font-bold text-white">
                            {localizeService(booking.service, locale)}
                          </h3>
                        </div>
                        <div className="rounded-full border border-white/10 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/60">
                          {formatPreferredDate(booking.preferredDate, locale)}
                        </div>
                      </div>

                      <div className="mt-4 grid gap-3 md:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                          <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                            {copy.common.requestedOn}
                          </p>
                          <p className="mt-2 text-white/80">{formatDateTime(booking.createdAt, locale)}</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                          <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                            {copy.common.bookingId}
                          </p>
                          <p className="mt-2 break-all text-white/70">{booking.id}</p>
                        </div>
                      </div>

                      <div className="mt-4 rounded-2xl border border-white/10 bg-black/25 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-white/45">{copy.common.notes}</p>
                        <p className="mt-2 leading-7 text-white/80">
                          {booking.notes || copy.common.noNotesAdded}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>
      </Layout>
    </>
  )
}

export async function getServerSideProps({ params }) {
  const customer = await getCustomerById(params.customerId)

  if (!customer) {
    return {
      notFound: true
    }
  }

  return {
    props: {
      customer
    }
  }
}
