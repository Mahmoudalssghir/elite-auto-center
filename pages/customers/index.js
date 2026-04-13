import Head from 'next/head'
import Link from 'next/link'
import Layout from '../../components/Layout'
import Navbar from '../../components/Navbar'
import { formatDateTime, formatPreferredDate } from '../../lib/customerFormatting'
import { getCustomerSummaries } from '../../lib/customerStore'
import { getRequestLabel, localizeService, localizeStatus } from '../../lib/i18n'
import { useLocale } from '../../lib/useLocale'

export default function CustomersPage({ customers }) {
  const { copy, locale } = useLocale()
  const totalBookings = customers.reduce((sum, customer) => sum + customer.bookingCount, 0)

  return (
    <>
      <Head>
        <title>{copy.meta.customersTitle}</title>
        <meta name="description" content={copy.meta.customersDescription} />
      </Head>

      <Layout>
        <Navbar />

        <main className="px-6 py-10 md:px-10 lg:px-16">
          <section className="mx-auto max-w-[1400px]">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft-metal backdrop-blur md:p-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent/80">
                    {copy.customerList.eyebrow}
                  </p>
                  <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
                    {copy.customerList.title}
                  </h1>
                  <p className="mt-4 text-base leading-7 text-white/70 md:text-lg">
                    {copy.customerList.description}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                      {copy.customerList.totalCustomers}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-white">{customers.length}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                      {copy.customerList.totalRequests}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-white">{totalBookings}</p>
                  </div>
                </div>
              </div>
            </div>

            {customers.length === 0 ? (
              <div className="mt-8 rounded-[28px] border border-dashed border-white/15 bg-black/30 p-8 text-center">
                <h2 className="text-2xl font-bold text-white">{copy.customerList.emptyTitle}</h2>
                <p className="mt-3 text-white/65">{copy.customerList.emptyDescription}</p>
                <Link href="/booking" className="btn btn-accent mt-6 focus-ring">
                  {copy.common.bookService}
                </Link>
              </div>
            ) : (
              <div className="mt-8 grid gap-5 lg:grid-cols-2">
                {customers.map(customer => (
                  <Link
                    key={customer.id}
                    href={`/customers/${customer.id}`}
                    className="rounded-[28px] border border-white/10 bg-black/40 p-6 transition hover:border-white/20 hover:bg-black/55"
                  >
                    <div className="flex flex-col gap-5">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.24em] text-accent/75">
                            {copy.common.customer}
                          </p>
                          <h2 className="mt-3 text-2xl font-bold text-white">
                            {customer.fullName}
                          </h2>
                        </div>
                        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/65">
                          {customer.bookingCount} {getRequestLabel(customer.bookingCount, locale)}
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                            {copy.common.email}
                          </p>
                          <p className="mt-2 break-all text-white">{customer.email}</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                            {copy.common.phone}
                          </p>
                          <p className="mt-2 text-white">{customer.phone}</p>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                          {copy.common.latestRequest}
                        </p>
                        <div className="mt-3 flex flex-col gap-2 text-white/80">
                          <p>
                            {localizeService(
                              customer.latestBooking?.service || copy.common.noServiceSelected,
                              locale
                            )}{' '}
                            · {formatPreferredDate(customer.latestBooking?.preferredDate, locale)}
                          </p>
                          <p className="text-sm text-white/55">
                            {copy.common.savedPrefix}{' '}
                            {formatDateTime(customer.latestBooking?.createdAt, locale)}
                          </p>
                          <p className="text-sm text-accent">
                            {localizeStatus(customer.latestBooking?.status, locale)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </main>
      </Layout>
    </>
  )
}

export async function getServerSideProps() {
  const customers = await getCustomerSummaries()

  return {
    props: {
      customers
    }
  }
}
