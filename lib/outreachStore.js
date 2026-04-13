import { getOutreachConfig } from './outreachConfig'
import { supabaseTableRequest } from './supabaseAdmin'

export const leadStatuses = ['new', 'contacted', 'replied']
export const deliveryStatuses = ['pending', 'sent', 'opened', 'replied', 'failed']
export const outreachEmailTypes = ['initial', 'follow_up_1', 'follow_up_2']

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function normalizeEmail(value) {
  return cleanString(value).toLowerCase()
}

function normalizeLeadId(value) {
  const parsed = Number.parseInt(String(value), 10)

  return Number.isFinite(parsed) && parsed > 0 ? parsed : null
}

function createValidationError(code, message) {
  const error = new Error(message)
  error.statusCode = 400
  error.code = code

  return error
}

function cleanPatch(patch = {}) {
  return Object.fromEntries(
    Object.entries(patch).filter(([, value]) => value !== undefined)
  )
}

function normalizeLeadInput(payload = {}) {
  return {
    email: normalizeEmail(payload.email),
    companyName: cleanString(payload.companyName || payload.company_name)
  }
}

function validateLeadInput(input) {
  if (!input.email) {
    throw createValidationError('emailRequired', 'Email is required.')
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    throw createValidationError('invalidEmail', 'Please enter a valid email address.')
  }
}

function ensureLeadId(leadId) {
  const normalizedLeadId = normalizeLeadId(leadId)

  if (!normalizedLeadId) {
    throw createValidationError('invalidLeadId', 'Lead ID is invalid.')
  }

  return normalizedLeadId
}

function ensureLeadStatus(status) {
  if (!leadStatuses.includes(status)) {
    throw createValidationError('invalidLeadStatus', 'Lead status is invalid.')
  }

  return status
}

function ensureDeliveryStatus(status) {
  if (!deliveryStatuses.includes(status)) {
    throw createValidationError('invalidDeliveryStatus', 'Delivery status is invalid.')
  }

  return status
}

function ensureEmailType(emailType) {
  if (!outreachEmailTypes.includes(emailType)) {
    throw createValidationError('invalidEmailType', 'Email type is invalid.')
  }

  return emailType
}

function getTables() {
  const { leadsTable, logsTable } = getOutreachConfig()

  return {
    leadsTable,
    logsTable
  }
}

function normalizeLeadRow(row = {}) {
  return {
    ...row,
    company_name: row.company_name || '',
    email_delivery_status: row.email_delivery_status || 'pending',
    follow_up_count: Number.isFinite(row.follow_up_count) ? row.follow_up_count : 0
  }
}

function createLeadConflictError(error) {
  const conflictError = new Error('This email already exists as a lead.')
  conflictError.statusCode = 409
  conflictError.code = 'leadExists'
  conflictError.details = error?.details || null

  return conflictError
}

export function calculateLeadDeliveryStatus(lead = {}) {
  if (lead.last_replied_at || lead.status === 'replied') {
    return 'replied'
  }

  if (lead.last_opened_at) {
    return 'opened'
  }

  if (lead.last_contacted_at) {
    return lead.email_delivery_status === 'failed' ? 'failed' : 'sent'
  }

  return lead.email_delivery_status || 'pending'
}

export async function createLead(payload) {
  const input = normalizeLeadInput(payload)
  validateLeadInput(input)

  const { leadsTable } = getTables()

  try {
    const [lead] = await supabaseTableRequest(leadsTable, {
      method: 'POST',
      headers: {
        Prefer: 'return=representation'
      },
      body: [
        {
          email: input.email,
          company_name: input.companyName || null,
          status: 'new',
          email_delivery_status: 'pending',
          follow_up_count: 0
        }
      ],
      fallbackErrorMessage: 'Unable to create the lead right now.'
    })

    return normalizeLeadRow(lead)
  } catch (error) {
    if (error.code === '23505' || /duplicate key/i.test(error.message || '')) {
      throw createLeadConflictError(error)
    }

    throw error
  }
}

export async function listLeads(options = {}) {
  const { leadsTable } = getTables()
  const { limit } = options

  const leads = await supabaseTableRequest(leadsTable, {
    method: 'GET',
    query: {
      select: '*',
      order: 'created_at.desc',
      limit: limit || undefined
    },
    fallbackErrorMessage: 'Unable to load leads right now.'
  })

  return Array.isArray(leads) ? leads.map(normalizeLeadRow) : []
}

export async function listActiveLeads(limit) {
  const { leadsTable } = getTables()

  const leads = await supabaseTableRequest(leadsTable, {
    method: 'GET',
    query: {
      select: '*',
      status: 'neq.replied',
      order: 'created_at.asc',
      limit: limit || undefined
    },
    fallbackErrorMessage: 'Unable to load active leads right now.'
  })

  return Array.isArray(leads) ? leads.map(normalizeLeadRow) : []
}

export async function getLeadById(leadId) {
  const { leadsTable } = getTables()
  const normalizedLeadId = ensureLeadId(leadId)

  const leads = await supabaseTableRequest(leadsTable, {
    method: 'GET',
    query: {
      select: '*',
      id: `eq.${normalizedLeadId}`,
      limit: 1
    },
    fallbackErrorMessage: 'Unable to load this lead right now.'
  })

  return leads[0] ? normalizeLeadRow(leads[0]) : null
}

export async function deleteLeadById(leadId) {
  const { leadsTable } = getTables()
  const normalizedLeadId = ensureLeadId(leadId)

  const deleted = await supabaseTableRequest(leadsTable, {
    method: 'DELETE',
    headers: {
      Prefer: 'return=representation'
    },
    query: {
      id: `eq.${normalizedLeadId}`
    },
    fallbackErrorMessage: 'Unable to delete this lead right now.',
    allowEmpty: true
  })

  return Array.isArray(deleted) && deleted[0] ? normalizeLeadRow(deleted[0]) : null
}

export async function updateLeadById(leadId, patch = {}) {
  const { leadsTable } = getTables()
  const normalizedLeadId = ensureLeadId(leadId)
  const cleanedPatch = cleanPatch(patch)

  if (cleanedPatch.status !== undefined) {
    cleanedPatch.status = ensureLeadStatus(cleanedPatch.status)
  }

  if (cleanedPatch.email_delivery_status !== undefined) {
    cleanedPatch.email_delivery_status = ensureDeliveryStatus(cleanedPatch.email_delivery_status)
  }

  if (cleanedPatch.company_name !== undefined) {
    cleanedPatch.company_name = cleanString(cleanedPatch.company_name) || null
  }

  const updated = await supabaseTableRequest(leadsTable, {
    method: 'PATCH',
    headers: {
      Prefer: 'return=representation'
    },
    query: {
      id: `eq.${normalizedLeadId}`
    },
    body: cleanedPatch,
    fallbackErrorMessage: 'Unable to update this lead right now.'
  })

  return updated[0] ? normalizeLeadRow(updated[0]) : null
}

export async function createLeadEmailLog(payload = {}) {
  const { logsTable } = getTables()
  const normalizedLeadId = ensureLeadId(payload.leadId || payload.lead_id)
  const emailType = ensureEmailType(payload.emailType || payload.email_type)
  const subject = cleanString(payload.subject)

  if (!subject) {
    throw createValidationError('subjectRequired', 'Email subject is required.')
  }

  const status = ensureDeliveryStatus(payload.status || 'sent')

  const [log] = await supabaseTableRequest(logsTable, {
    method: 'POST',
    headers: {
      Prefer: 'return=representation'
    },
    body: [
      {
        lead_id: normalizedLeadId,
        email_type: emailType,
        provider: cleanString(payload.provider) || 'resend',
        provider_message_id: cleanString(payload.providerMessageId || payload.provider_message_id) || null,
        subject,
        status,
        error_message: cleanString(payload.errorMessage || payload.error_message) || null,
        sent_at: payload.sentAt || payload.sent_at || null,
        opened_at: payload.openedAt || payload.opened_at || null,
        replied_at: payload.repliedAt || payload.replied_at || null
      }
    ],
    fallbackErrorMessage: 'Unable to create outreach log right now.'
  })

  return log || null
}

export async function getLeadEmailLogByProviderMessageId(providerMessageId) {
  const { logsTable } = getTables()
  const normalizedProviderMessageId = cleanString(providerMessageId)

  if (!normalizedProviderMessageId) {
    return null
  }

  const logs = await supabaseTableRequest(logsTable, {
    method: 'GET',
    query: {
      select: '*',
      provider_message_id: `eq.${normalizedProviderMessageId}`,
      limit: 1
    },
    fallbackErrorMessage: 'Unable to load outreach log right now.'
  })

  return logs[0] || null
}

export async function getLatestLeadEmailLog(leadId) {
  const { logsTable } = getTables()
  const normalizedLeadId = ensureLeadId(leadId)

  const logs = await supabaseTableRequest(logsTable, {
    method: 'GET',
    query: {
      select: '*',
      lead_id: `eq.${normalizedLeadId}`,
      order: 'created_at.desc',
      limit: 1
    },
    fallbackErrorMessage: 'Unable to load the latest outreach log right now.'
  })

  return logs[0] || null
}

export async function updateLeadEmailLogByProviderMessageId(providerMessageId, patch = {}) {
  const { logsTable } = getTables()
  const normalizedProviderMessageId = cleanString(providerMessageId)

  if (!normalizedProviderMessageId) {
    return null
  }

  const cleanedPatch = cleanPatch(patch)

  if (cleanedPatch.status !== undefined) {
    cleanedPatch.status = ensureDeliveryStatus(cleanedPatch.status)
  }

  const updated = await supabaseTableRequest(logsTable, {
    method: 'PATCH',
    headers: {
      Prefer: 'return=representation'
    },
    query: {
      provider_message_id: `eq.${normalizedProviderMessageId}`
    },
    body: cleanedPatch,
    fallbackErrorMessage: 'Unable to update this outreach log right now.'
  })

  return updated[0] || null
}

export async function updateLeadEmailLogById(logId, patch = {}) {
  const { logsTable } = getTables()
  const normalizedLogId = ensureLeadId(logId)
  const cleanedPatch = cleanPatch(patch)

  if (cleanedPatch.status !== undefined) {
    cleanedPatch.status = ensureDeliveryStatus(cleanedPatch.status)
  }

  const updated = await supabaseTableRequest(logsTable, {
    method: 'PATCH',
    headers: {
      Prefer: 'return=representation'
    },
    query: {
      id: `eq.${normalizedLogId}`
    },
    body: cleanedPatch,
    fallbackErrorMessage: 'Unable to update this outreach log right now.'
  })

  return updated[0] || null
}

function getFallbackFollowUpDate(lead) {
  const { followUpDelayDays } = getOutreachConfig()

  if (!lead.last_contacted_at) {
    return null
  }

  const date = new Date(lead.last_contacted_at)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  date.setUTCDate(date.getUTCDate() + followUpDelayDays)
  date.setUTCHours(0, 0, 0, 0)

  return date
}

function getDueDate(lead) {
  if (lead.next_follow_up_at) {
    const nextFollowUpDate = new Date(lead.next_follow_up_at)

    if (!Number.isNaN(nextFollowUpDate.getTime())) {
      return nextFollowUpDate
    }
  }

  return getFallbackFollowUpDate(lead)
}

export function getNextEmailTypeForLead(lead) {
  if (!lead.last_contacted_at) {
    return 'initial'
  }

  if (lead.follow_up_count === 0) {
    return 'follow_up_1'
  }

  if (lead.follow_up_count === 1) {
    return 'follow_up_2'
  }

  return null
}

export function getDueOutreachActions(leads = [], options = {}) {
  const { includeNewLeads = true, now = new Date(), leadIds } = options
  const normalizedLeadIds = Array.isArray(leadIds)
    ? leadIds.map(normalizeLeadId).filter(Boolean)
    : null

  return leads
    .filter(lead => {
      if (normalizedLeadIds && !normalizedLeadIds.includes(lead.id)) {
        return false
      }

      if (lead.status === 'replied' || lead.last_replied_at) {
        return false
      }

      if (!lead.last_contacted_at) {
        return includeNewLeads
      }

      if (lead.follow_up_count >= 2) {
        return false
      }

      const dueDate = getDueDate(lead)

      return dueDate ? dueDate.getTime() <= now.getTime() : false
    })
    .map(lead => ({
      lead,
      emailType: getNextEmailTypeForLead(lead)
    }))
    .filter(action => Boolean(action.emailType))
}
