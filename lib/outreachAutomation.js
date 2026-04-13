import { buildOutreachEmailTemplate, sendOutreachEmail } from './outreachEmail'
import { getOutreachConfig } from './outreachConfig'
import {
  createLeadEmailLog,
  getDueOutreachActions,
  getLeadById,
  getLeadEmailLogByProviderMessageId,
  getLatestLeadEmailLog,
  listActiveLeads,
  updateLeadById,
  updateLeadEmailLogById,
  updateLeadEmailLogByProviderMessageId
} from './outreachStore'

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function getNow() {
  return new Date().toISOString()
}

function getNextFollowUpAt(sentAt) {
  const { followUpDelayDays } = getOutreachConfig()
  const date = new Date(sentAt)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  date.setUTCDate(date.getUTCDate() + followUpDelayDays)
  date.setUTCHours(0, 0, 0, 0)

  return date.toISOString()
}

function getFollowUpCount(emailType, lead) {
  if (emailType === 'follow_up_1') {
    return 1
  }

  if (emailType === 'follow_up_2') {
    return 2
  }

  return lead.follow_up_count || 0
}

function getLeadIdFromTags(tags = {}) {
  const leadId = Number.parseInt(tags.lead_id, 10)

  return Number.isFinite(leadId) && leadId > 0 ? leadId : null
}

function getEmailTypeFromTags(tags = {}) {
  return cleanString(tags.email_type) || 'initial'
}

function getLeadIdFromReplyRecipients(recipients = []) {
  for (const recipient of recipients) {
    const match = /lead-(\d+)@/i.exec(recipient || '')

    if (match) {
      const leadId = Number.parseInt(match[1], 10)

      if (Number.isFinite(leadId) && leadId > 0) {
        return leadId
      }
    }
  }

  return null
}

async function recordSendSuccess(lead, emailType, sendResult) {
  const sentAt = getNow()
  const followUpCount = getFollowUpCount(emailType, lead)

  await createLeadEmailLog({
    leadId: lead.id,
    emailType,
    providerMessageId: sendResult.providerMessageId,
    subject: sendResult.subject,
    status: 'sent',
    sentAt
  })

  return updateLeadById(lead.id, {
    status: 'contacted',
    email_delivery_status: 'sent',
    initial_email_sent_at:
      emailType === 'initial' ? lead.initial_email_sent_at || sentAt : lead.initial_email_sent_at,
    last_contacted_at: sentAt,
    follow_up_count: followUpCount,
    next_follow_up_at: followUpCount < 2 ? getNextFollowUpAt(sentAt) : null,
    last_email_provider_id: sendResult.providerMessageId
  })
}

async function recordSendFailure(lead, emailType, error) {
  const template = buildOutreachEmailTemplate(lead, emailType)

  await createLeadEmailLog({
    leadId: lead.id,
    emailType,
    subject: template.subject,
    status: 'failed',
    errorMessage: error.message || 'Unable to send outreach email.'
  })

  return updateLeadById(lead.id, {
    email_delivery_status: 'failed'
  })
}

export async function sendLeadOutreach(lead, emailType) {
  try {
    const sendResult = await sendOutreachEmail(lead, emailType)
    await recordSendSuccess(lead, emailType, sendResult)

    return {
      leadId: lead.id,
      email: lead.email,
      emailType,
      success: true,
      providerMessageId: sendResult.providerMessageId
    }
  } catch (error) {
    await recordSendFailure(lead, emailType, error)

    return {
      leadId: lead.id,
      email: lead.email,
      emailType,
      success: false,
      error: error.message || 'Unable to send outreach email.'
    }
  }
}

export async function runOutreachAutomation(options = {}) {
  const { batchLimit } = getOutreachConfig()
  const {
    includeNewLeads = true,
    leadIds,
    now = new Date()
  } = options

  const activeLeads = await listActiveLeads(batchLimit * 4)
  const dueActions = getDueOutreachActions(activeLeads, {
    includeNewLeads,
    leadIds,
    now
  }).slice(0, batchLimit)

  const results = []

  for (const action of dueActions) {
    const result = await sendLeadOutreach(action.lead, action.emailType)
    results.push(result)
  }

  return {
    processed: dueActions.length,
    sent: results.filter(result => result.success).length,
    failed: results.filter(result => !result.success).length,
    results
  }
}

export function shouldRunScheduledAutomation(now = new Date()) {
  const { scheduleHour, timeZone } = getOutreachConfig()
  const formattedHour = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    hour12: false
  }).format(now)

  return Number.parseInt(formattedHour, 10) === scheduleHour
}

async function patchLogFromEvent(event, patch = {}) {
  const providerMessageId = cleanString(event?.data?.email_id)

  if (!providerMessageId) {
    return null
  }

  const updated = await updateLeadEmailLogByProviderMessageId(providerMessageId, patch)

  return updated || null
}

async function ensureLogFromEvent(event, status) {
  const existingLog = await getLeadEmailLogByProviderMessageId(event?.data?.email_id)

  if (existingLog) {
    return updateLeadEmailLogById(existingLog.id, {
      status,
      sent_at: event.created_at
    })
  }

  const leadId = getLeadIdFromTags(event?.data?.tags)

  if (!leadId) {
    return null
  }

  return createLeadEmailLog({
    leadId,
    emailType: getEmailTypeFromTags(event?.data?.tags),
    providerMessageId: event?.data?.email_id,
    subject: cleanString(event?.data?.subject) || 'Outreach email',
    status,
    sentAt: event.created_at
  })
}

export async function applyResendWebhookEvent(event) {
  if (!event?.type) {
    return {
      handled: false,
      reason: 'missingType'
    }
  }

  if (event.type === 'email.sent' || event.type === 'email.delivered') {
    const leadId = getLeadIdFromTags(event.data?.tags)

    await ensureLogFromEvent(event, 'sent')

    if (leadId) {
      await updateLeadById(leadId, {
        status: 'contacted',
        email_delivery_status: 'sent',
        last_contacted_at: event.created_at
      })
    }

    return {
      handled: true,
      leadId: leadId || null
    }
  }

  if (event.type === 'email.opened') {
    const leadId = getLeadIdFromTags(event.data?.tags)

    await patchLogFromEvent(event, {
      status: 'opened',
      opened_at: event.created_at
    })

    if (leadId) {
      await updateLeadById(leadId, {
        status: 'contacted',
        email_delivery_status: 'opened',
        last_opened_at: event.created_at
      })
    }

    return {
      handled: true,
      leadId: leadId || null
    }
  }

  if (
    event.type === 'email.failed' ||
    event.type === 'email.bounced' ||
    event.type === 'email.complained' ||
    event.type === 'email.suppressed'
  ) {
    const leadId = getLeadIdFromTags(event.data?.tags)
    const errorMessage =
      cleanString(event.data?.failed?.reason) ||
      cleanString(event.data?.bounce?.message) ||
      cleanString(event.data?.suppressed?.message) ||
      'Email delivery failed.'

    await patchLogFromEvent(event, {
      status: 'failed',
      error_message: errorMessage
    })

    if (leadId) {
      await updateLeadById(leadId, {
        status: 'contacted',
        email_delivery_status: 'failed'
      })
    }

    return {
      handled: true,
      leadId: leadId || null
    }
  }

  if (event.type === 'email.received') {
    const leadId = getLeadIdFromReplyRecipients(event.data?.to || [])

    if (!leadId) {
      return {
        handled: false,
        reason: 'leadNotFoundFromReply'
      }
    }

    const latestLog = await getLatestLeadEmailLog(leadId)

    if (latestLog) {
      await updateLeadEmailLogById(latestLog.id, {
        status: 'replied',
        replied_at: event.created_at
      })
    }

    await updateLeadById(leadId, {
      status: 'replied',
      email_delivery_status: 'replied',
      last_replied_at: event.created_at,
      next_follow_up_at: null
    })

    return {
      handled: true,
      leadId
    }
  }

  return {
    handled: false,
    reason: 'unsupportedEventType'
  }
}

export async function markLeadAsReplied(leadId) {
  const lead = await getLeadById(leadId)

  if (!lead) {
    const error = new Error('Lead not found.')
    error.statusCode = 404
    error.code = 'leadNotFound'
    throw error
  }

  const repliedAt = getNow()
  const latestLog = await getLatestLeadEmailLog(lead.id)

  if (latestLog) {
    await updateLeadEmailLogById(latestLog.id, {
      status: 'replied',
      replied_at: repliedAt
    })
  }

  return updateLeadById(lead.id, {
    status: 'replied',
    email_delivery_status: 'replied',
    last_replied_at: repliedAt,
    next_follow_up_at: null
  })
}
