import { useState } from 'react'
import Link from 'next/link'
import Head from 'next/head'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import Navbar from '../components/Navbar'
import { businessDetails } from '../lib/businessDetails'
import { localizeService, serviceKeys } from '../lib/i18n'
import { useLocale } from '../lib/useLocale'

const initialFormState = {
  fullName: '',
  phone: '',
  email: '',
  service: serviceKeys[0],
  preferredDate: '',
  notes: ''
}

export default function BookingPage() {
  const { copy, locale } = useLocale()
  const [formData, setFormData] = useState(initialFormState)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitState, setSubmitState] = useState({ type: 'idle', message: '' })
  const [savedCustomerId, setSavedCustomerId] = useState('')

  function handleFieldChange(event) {
    const { name, value } = event.target

    setFormData(previous => ({
      ...previous,
      [name]: value
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitState({ type: 'idle', message: '' })
    setSavedCustomerId('')

    try {
      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          copy.booking.form.errors[data.code] || data.message || copy.booking.form.genericError
        )
      }

      setFormData(initialFormState)
      setSavedCustomerId(data.customerId)
      setSubmitState({
        type: 'success',
        message: copy.booking.form.successMessage
      })
    } catch (error) {
      setSubmitState({
        type: 'error',
        message: error.message || copy.booking.form.genericError
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Head>
        <title>{copy.meta.bookingTitle}</title>
        <meta name="description" content={copy.meta.bookingDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Layout>
        <Navbar />

        <main className="relative min-h-screen overflow-hidden">
          <img
            src="/hero.jpg"
            alt="Elite Auto Center booking background"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/75" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,rgba(0,0,0,0.72)_72%)]" />

          <section className="relative z-10 flex min-h-[calc(100vh-5rem)] items-center px-6 py-10 md:px-10 lg:px-16">
            <div className="mx-auto grid w-full max-w-[1400px] gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="max-w-3xl"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent/80">
                  {copy.booking.eyebrow}
                </p>
                <h1 className="mt-5 text-[clamp(42px,8vw,96px)] font-bold leading-[1.02] tracking-tight text-white">
                  {copy.booking.title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75 md:text-xl">
                  {copy.booking.description}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {copy.booking.highlights.map(item => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-black/35 p-4 text-sm text-white/80 backdrop-blur"
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <a href={businessDetails.phoneHref} className="btn btn-accent focus-ring">
                    {copy.common.call} {businessDetails.phoneDisplay}
                  </a>
                  <Link
                    href={{ pathname: '/', hash: 'services' }}
                    className="btn btn-ghost border border-white/15 text-white focus-ring"
                  >
                    {copy.common.viewServices}
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05, ease: 'easeOut' }}
                className="rounded-[30px] border border-white/10 bg-black/55 p-6 shadow-soft-metal backdrop-blur-md md:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-white/45">
                      {copy.booking.form.eyebrow}
                    </p>
                    <h2 className="mt-3 text-3xl font-bold text-white">{copy.booking.form.title}</h2>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-accent">
                    {copy.booking.form.badge}
                  </div>
                </div>

                <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <label className="block">
                      <span className="mb-2 block text-sm text-white/70">{copy.booking.form.fullName}</span>
                      <input
                        type="text"
                        name="fullName"
                        placeholder={copy.booking.form.fullNamePlaceholder}
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={handleFieldChange}
                        required
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm text-white/70">{copy.booking.form.phoneNumber}</span>
                      <input
                        type="tel"
                        name="phone"
                        placeholder={copy.booking.form.phonePlaceholder}
                        autoComplete="tel"
                        dir="ltr"
                        value={formData.phone}
                        onChange={handleFieldChange}
                        required
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm text-white/70">{copy.booking.form.emailAddress}</span>
                      <input
                        type="email"
                        name="email"
                        placeholder={copy.booking.form.emailPlaceholder}
                        autoComplete="email"
                        dir="ltr"
                        value={formData.email}
                        onChange={handleFieldChange}
                        required
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm text-white/70">{copy.booking.form.service}</span>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleFieldChange}
                        className="w-full rounded-2xl border border-white/10 bg-[#111214] px-4 py-3 text-white outline-none transition focus:border-accent"
                      >
                        {serviceKeys.map(serviceKey => (
                          <option key={serviceKey} value={serviceKey}>
                            {localizeService(serviceKey, locale)}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm text-white/70">{copy.booking.form.preferredDate}</span>
                      <input
                        type="text"
                        name="preferredDate"
                        inputMode="numeric"
                        autoComplete="off"
                        placeholder={copy.booking.form.preferredDatePlaceholder}
                        pattern="[0-9]{4}-[0-9]{2}-[0-9]{2}"
                        maxLength={10}
                        lang="en"
                        dir="ltr"
                        aria-describedby="preferred-date-hint"
                        value={formData.preferredDate}
                        onChange={handleFieldChange}
                        required
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent"
                      />
                      <span
                        id="preferred-date-hint"
                        className="mt-2 block text-xs leading-5 text-white/45"
                      >
                        {copy.booking.form.preferredDateHint}
                      </span>
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/70">{copy.booking.form.notes}</span>
                    <textarea
                      name="notes"
                      rows="4"
                      placeholder={copy.booking.form.notesPlaceholder}
                      value={formData.notes}
                      onChange={handleFieldChange}
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent"
                    />
                  </label>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-accent flex-1 focus-ring disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting
                        ? copy.booking.form.savingCustomer
                        : copy.booking.form.saveCustomerRequest}
                    </button>
                    <a
                      href={businessDetails.phoneHref}
                      className="btn btn-ghost flex-1 border border-white/15 text-white focus-ring"
                    >
                      {copy.common.confirmByPhone}
                    </a>
                  </div>

                  {submitState.type !== 'idle' ? (
                    <div
                      className={`rounded-2xl border p-4 text-sm ${
                        submitState.type === 'success'
                          ? 'border-[rgba(255,90,0,0.35)] bg-[rgba(255,90,0,0.12)] text-white/85'
                          : 'border-[rgba(239,68,68,0.35)] bg-[rgba(239,68,68,0.12)] text-red-100'
                      }`}
                    >
                      <p>{submitState.message}</p>

                      {savedCustomerId ? (
                        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                          <Link
                            href={`/customers/${savedCustomerId}`}
                            className="btn btn-ghost flex-1 border border-white/15 text-white focus-ring"
                          >
                            {copy.common.openCustomerPage}
                          </Link>
                          <Link
                            href="/customers"
                            className="btn btn-ghost flex-1 border border-white/15 text-white focus-ring"
                          >
                            {copy.common.allCustomers}
                          </Link>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </form>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/75">
                  <p className="font-medium text-white">{businessDetails.name}</p>
                  <p className="mt-2">{businessDetails.address}</p>
                  <p className="mt-2">{copy.booking.form.infoMessage}</p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/"
                    className="btn btn-ghost w-full border border-white/15 text-white focus-ring"
                  >
                    {copy.common.backHome}
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
      </Layout>
    </>
  )
}
