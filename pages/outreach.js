import { useMemo, useState } from 'react'
import Head from 'next/head'
import Layout from '../components/Layout'
import Navbar from '../components/Navbar'
import { formatDateTime } from '../lib/customerFormatting'
import { getOutreachConfig } from '../lib/outreachConfig'
import { calculateLeadDeliveryStatus, listLeads } from '../lib/outreachStore'

const initialFormState = {
  email: '',
  companyName: ''
}

function getMetrics(leads) {
  return {
    total: leads.length,
    newLeads: leads.filter(lead => lead.status === 'new').length,
    contacted: leads.filter(lead => lead.status === 'contacted').length,
    replied: leads.filter(lead => lead.status === 'replied').length,
    opened: leads.filter(lead => calculateLeadDeliveryStatus(lead) === 'opened').length
  }
}

function getStatusBadgeClasses(status) {
  if (status === 'replied') {
    return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100'
  }

  if (status === 'opened') {
    return 'border-sky-500/30 bg-sky-500/10 text-sky-100'
  }

  if (status === 'sent') {
    return 'border-accent/30 bg-accent/10 text-white'
  }

  if (status === 'failed') {
    return 'border-red-500/30 bg-red-500/10 text-red-100'
  }

  return 'border-white/10 bg-white/5 text-white/75'
}

export default function OutreachPage({ initialLeads, automationMode, configError, scheduleHour, timeZone }) {
  const [leads, setLeads] = useState(initialLeads)
  const [formData, setFormData] = useState(initialFormState)
  const [submitState, setSubmitState] = useState({ type: 'idle', message: '' })
  const [activeLeadId, setActiveLeadId] = useState(null)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRunningAutomation, setIsRunningAutomation] = useState(false)
  const metrics = useMemo(() => getMetrics(leads), [leads])

  function handleFieldChange(event) {
    const { name, value } = event.target

    setFormData(previous => ({
      ...previous,
      [name]: value
    }))
  }

  async function refreshLeads() {
    setIsRefreshing(true)

    try {
      const response = await fetch('/api/leads')
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to refresh leads right now.')
      }

      setLeads(data.leads || [])
    } catch (error) {
      setSubmitState({
        type: 'error',
        message: error.message || 'Unable to refresh leads right now.'
      })
    } finally {
      setIsRefreshing(false)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitState({ type: 'idle', message: '' })

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to create lead right now.')
      }

      setFormData(initialFormState)
      await refreshLeads()
      setSubmitState({
        type: 'success',
        message: data.message || 'Lead created successfully.'
      })
    } catch (error) {
      setSubmitState({
        type: 'error',
        message: error.message || 'Unable to create lead right now.'
      })
    }
  }

  async function handleDeleteLead(leadId) {
    if (!window.confirm('Remove this lead from the outreach list?')) {
      return
    }

    setActiveLeadId(leadId)
    setSubmitState({ type: 'idle', message: '' })

    try {
      const response = await fetch(`/api/leads/${leadId}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete lead right now.')
      }

      await refreshLeads()
      setSubmitState({
        type: 'success',
        message: data.message || 'Lead deleted successfully.'
      })
    } catch (error) {
      setSubmitState({
        type: 'error',
        message: error.message || 'Unable to delete lead right now.'
      })
    } finally {
      setActiveLeadId(null)
    }
  }

  async function handleStatusChange(leadId, status) {
    setActiveLeadId(leadId)
    setSubmitState({ type: 'idle', message: '' })

    try {
      const response = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update lead right now.')
      }

      await refreshLeads()
      setSubmitState({
        type: 'success',
        message: data.message || 'Lead updated successfully.'
      })
    } catch (error) {
      setSubmitState({
        type: 'error',
        message: error.message || 'Unable to update lead right now.'
      })
    } finally {
      setActiveLeadId(null)
    }
  }

  async function handleRunAutomation() {
    setIsRunningAutomation(true)
    setSubmitState({ type: 'idle', message: '' })

    try {
      const response = await fetch('/api/outreach/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          includeNewLeads: true
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to run outreach automation right now.')
      }

      await refreshLeads()
      setSubmitState({
        type: 'success',
        message: `Automation finished. Processed ${data.processed}, sent ${data.sent}, failed ${data.failed}.`
      })
    } catch (error) {
      setSubmitState({
        type: 'error',
        message: error.message || 'Unable to run outreach automation right now.'
      })
    } finally {
      setIsRunningAutomation(false)
    }
  }

  return (
    <>
      <Head>
        <title>Outreach Dashboard | Auto Elite Sweden</title>
        <meta
          name="description"
          content="Internal outreach dashboard for managing cold email leads and follow-ups."
        />
      </Head>

      <Layout>
        <Navbar />

        <main className="px-6 py-10 md:px-10 lg:px-16">
          <section className="mx-auto max-w-[1400px] space-y-8">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft-metal backdrop-blur md:p-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent/80">
                    Cold Outreach
                  </p>
                  <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
                    Auto Elite Sweden email campaign dashboard
                  </h1>
                  <p className="mt-4 text-base leading-7 text-white/70 md:text-lg">
                    Add leads, trigger campaigns, track follow-ups, and monitor who was sent,
                    opened, or replied.
                  </p>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-black/35 p-5 text-sm text-white/70">
                  <p>
                    Automation mode: <span className="font-semibold text-white">{automationMode}</span>
                  </p>
                  <p className="mt-2">
                    Scheduled window: <span className="font-semibold text-white">{scheduleHour}:00</span>{' '}
                    ({timeZone})
                  </p>
                </div>
              </div>
            </div>

            {configError ? (
              <div className="rounded-[24px] border border-red-500/30 bg-red-500/10 p-5 text-red-100">
                {configError}
              </div>
            ) : null}

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              <div className="rounded-[24px] border border-white/10 bg-black/35 p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-white/45">Total Leads</p>
                <p className="mt-3 text-3xl font-bold text-white">{metrics.total}</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-black/35 p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-white/45">New</p>
                <p className="mt-3 text-3xl font-bold text-white">{metrics.newLeads}</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-black/35 p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-white/45">Contacted</p>
                <p className="mt-3 text-3xl font-bold text-white">{metrics.contacted}</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-black/35 p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-white/45">Opened</p>
                <p className="mt-3 text-3xl font-bold text-white">{metrics.opened}</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-black/35 p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-white/45">Replied</p>
                <p className="mt-3 text-3xl font-bold text-white">{metrics.replied}</p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[28px] border border-white/10 bg-black/40 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-white/40">
                      Manual Add
                    </p>
                    <h2 className="mt-3 text-2xl font-bold text-white">Add a new lead</h2>
                  </div>
                </div>

                <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                  <label className="block">
                    <span className="mb-2 block text-sm text-white/68">Email</span>
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleFieldChange}
                      placeholder="contact@company.com"
                      className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-accent"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/68">Company Name</span>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleFieldChange}
                      placeholder="Optional"
                      className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-accent"
                    />
                  </label>

                  <button type="submit" className="btn btn-accent w-full focus-ring">
                    Add Lead
                  </button>
                </form>

                <div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4 text-sm text-white/65">
                  New leads are sent immediately when automation mode is <strong className="text-white">immediate</strong>.
                  In <strong className="text-white">scheduled</strong> mode, the cron route picks them up at the daily send window.
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-black/40 p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-white/40">Automation</p>
                    <h2 className="mt-3 text-2xl font-bold text-white">Campaign controls</h2>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={refreshLeads}
                      disabled={isRefreshing}
                      className="btn btn-ghost border border-white/15 text-white focus-ring"
                    >
                      {isRefreshing ? 'Refreshing...' : 'Refresh'}
                    </button>
                    <button
                      type="button"
                      onClick={handleRunAutomation}
                      disabled={isRunningAutomation}
                      className="btn btn-accent focus-ring disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isRunningAutomation ? 'Running...' : 'Run Automation Now'}
                    </button>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/45">Initial Send</p>
                    <p className="mt-3 text-sm leading-6 text-white/75">
                      Sends the 50% discount offer when a lead is ready.
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/45">Follow-ups</p>
                    <p className="mt-3 text-sm leading-6 text-white/75">
                      Automatic reminders after 2 to 3 days, with a maximum of 2 follow-ups.
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/45">Tracking</p>
                    <p className="mt-3 text-sm leading-6 text-white/75">
                      Resend webhooks update sent, opened, and replied states.
                    </p>
                  </div>
                </div>

                {submitState.type !== 'idle' ? (
                  <div
                    className={`mt-6 rounded-[24px] border px-4 py-3 text-sm ${
                      submitState.type === 'success'
                        ? 'border-[rgba(255,90,0,0.35)] bg-[rgba(255,90,0,0.12)] text-white/88'
                        : 'border-[rgba(239,68,68,0.35)] bg-[rgba(239,68,68,0.12)] text-red-100'
                    }`}
                  >
                    {submitState.message}
                  </div>
                ) : null}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-black/40 p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-white/40">Lead List</p>
                  <h2 className="mt-3 text-2xl font-bold text-white">Current outreach leads</h2>
                </div>
                <p className="text-sm text-white/50">
                  Status can be updated manually if a reply comes in outside webhook tracking.
                </p>
              </div>

              {leads.length === 0 ? (
                <div className="mt-6 rounded-[24px] border border-dashed border-white/15 bg-white/5 p-8 text-center text-white/65">
                  No leads yet. Add your first email above to start the campaign.
                </div>
              ) : (
                <div className="mt-6 grid gap-4">
                  {leads.map(lead => {
                    const deliveryStatus = calculateLeadDeliveryStatus(lead)

                    return (
                      <article
                        key={lead.id}
                        className="rounded-[24px] border border-white/10 bg-white/5 p-5"
                      >
                        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                          <div className="space-y-4">
                            <div>
                              <div className="flex flex-wrap gap-2">
                                <span className="rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs uppercase tracking-[0.22em] text-white/65">
                                  Lead #{lead.id}
                                </span>
                                <span
                                  className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.22em] ${getStatusBadgeClasses(
                                    deliveryStatus
                                  )}`}
                                >
                                  {deliveryStatus}
                                </span>
                              </div>
                              <h3 className="mt-4 text-2xl font-bold text-white">{lead.email}</h3>
                              <p className="mt-2 text-white/60">
                                {lead.company_name || 'No company name added'}
                              </p>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                                  Lead Status
                                </p>
                                <p className="mt-2 text-white/80">{lead.status}</p>
                              </div>
                              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                                  Follow-ups
                                </p>
                                <p className="mt-2 text-white/80">{lead.follow_up_count} / 2</p>
                              </div>
                              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                                  Created
                                </p>
                                <p className="mt-2 text-white/80">{formatDateTime(lead.created_at, 'en')}</p>
                              </div>
                              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                                  Last Contacted
                                </p>
                                <p className="mt-2 text-white/80">
                                  {lead.last_contacted_at
                                    ? formatDateTime(lead.last_contacted_at, 'en')
                                    : 'Not sent yet'}
                                </p>
                              </div>
                              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                                  Last Reply
                                </p>
                                <p className="mt-2 text-white/80">
                                  {lead.last_replied_at
                                    ? formatDateTime(lead.last_replied_at, 'en')
                                    : 'No reply yet'}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex w-full flex-col gap-3 lg:w-[220px]">
                            <label className="block">
                              <span className="mb-2 block text-sm text-white/60">Update status</span>
                              <select
                                value={lead.status}
                                onChange={event => handleStatusChange(lead.id, event.target.value)}
                                disabled={activeLeadId === lead.id}
                                className="w-full rounded-2xl border border-white/10 bg-[#111214] px-4 py-3 text-white outline-none transition focus:border-accent"
                              >
                                <option value="new">new</option>
                                <option value="contacted">contacted</option>
                                <option value="replied">replied</option>
                              </select>
                            </label>

                            <button
                              type="button"
                              onClick={() => handleDeleteLead(lead.id)}
                              disabled={activeLeadId === lead.id}
                              className="btn btn-ghost border border-red-500/20 text-red-100 focus-ring disabled:cursor-not-allowed disabled:opacity-70"
                            >
                              {activeLeadId === lead.id ? 'Working...' : 'Delete Lead'}
                            </button>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          </section>
        </main>
      </Layout>
    </>
  )
}

export async function getServerSideProps() {
  try {
    const leads = await listLeads()
    const config = getOutreachConfig()

    return {
      props: {
        initialLeads: leads,
        automationMode: config.automationMode,
        scheduleHour: config.scheduleHour,
        timeZone: config.timeZone,
        configError: null
      }
    }
  } catch (error) {
    const config = getOutreachConfig()

    return {
      props: {
        initialLeads: [],
        automationMode: config.automationMode,
        scheduleHour: config.scheduleHour,
        timeZone: config.timeZone,
        configError: error.message || 'Outreach is not configured yet.'
      }
    }
  }
}
