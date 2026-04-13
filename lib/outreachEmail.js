import { Resend } from 'resend'
import { getOutreachConfig } from './outreachConfig'

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function getResendConfig() {
  const resendApiKey = cleanString(process.env.RESEND_API_KEY)
  const config = getOutreachConfig()

  if (!resendApiKey) {
    const error = new Error('Resend is not configured for outreach emails.')
    error.statusCode = 500
    error.code = 'resendConfigMissing'
    throw error
  }

  return {
    resendApiKey,
    ...config
  }
}

function getReplyToAddress(leadId, config) {
  if (!config.resendReplyDomain) {
    return undefined
  }

  return `lead-${leadId}@${config.resendReplyDomain}`
}

function getSubject(config, emailType) {
  const baseSubject = `${config.offerDiscount}% off your first service with ${config.brandName}`

  if (emailType === 'follow_up_1') {
    return `Quick follow-up: ${baseSubject}`
  }

  if (emailType === 'follow_up_2') {
    return `Last reminder: ${baseSubject}`
  }

  return baseSubject
}

function getOpeningLine(lead, emailType) {
  if (lead.company_name) {
    if (emailType === 'follow_up_1') {
      return `I wanted to quickly follow up with ${lead.company_name} about our 50% service offer.`
    }

    if (emailType === 'follow_up_2') {
      return `This is my final quick follow-up for ${lead.company_name} before I close the loop.`
    }

    return `We would love to welcome ${lead.company_name} to Auto Elite Sweden with a 50% discount on the first service booking.`
  }

  if (emailType === 'follow_up_1') {
    return 'I wanted to quickly follow up on the 50% service offer I sent a few days ago.'
  }

  if (emailType === 'follow_up_2') {
    return 'This is my final quick reminder before I close the loop on the 50% service offer.'
  }

  return 'We would love to welcome you to Auto Elite Sweden with a 50% discount on your first service booking.'
}

function getCallToAction(emailType) {
  if (emailType === 'follow_up_2') {
    return 'If you would like us to hold the offer for you, simply reply to this email and we will take care of the rest.'
  }

  return 'If this sounds interesting, just reply to this email and we can help you choose the right service and the best time to visit.'
}

export function buildOutreachEmailTemplate(lead, emailType) {
  const config = getOutreachConfig()
  const subject = getSubject(config, emailType)
  const openingLine = getOpeningLine(lead, emailType)
  const callToAction = getCallToAction(emailType)

  const companyLine = lead.company_name
    ? `<p style="margin:0 0 16px;color:#d5d8de;font-size:16px;line-height:1.7;">Company: <strong>${escapeHtml(
        lead.company_name
      )}</strong></p>`
    : ''

  const html = `
    <div style="background:#09090b;padding:32px 16px;font-family:Inter,Arial,sans-serif;color:#ffffff;">
      <div style="max-width:620px;margin:0 auto;border:1px solid rgba(255,255,255,0.08);border-radius:24px;overflow:hidden;background:linear-gradient(145deg,#121215 0%,#0a0a0c 100%);">
        <div style="padding:28px 28px 18px;border-bottom:1px solid rgba(255,255,255,0.08);">
          <p style="margin:0;color:#ff6a00;font-size:12px;letter-spacing:0.28em;text-transform:uppercase;">Auto Elite Sweden</p>
          <h1 style="margin:16px 0 0;font-size:34px;line-height:1.1;">Save ${config.offerDiscount}% on your first visit</h1>
        </div>
        <div style="padding:28px;">
          <p style="margin:0 0 16px;color:#d5d8de;font-size:16px;line-height:1.7;">Hi,</p>
          <p style="margin:0 0 16px;color:#d5d8de;font-size:16px;line-height:1.7;">${escapeHtml(
            openingLine
          )}</p>
          ${companyLine}
          <div style="margin:22px 0;padding:20px;border:1px solid rgba(255,106,0,0.2);border-radius:20px;background:rgba(255,106,0,0.08);">
            <p style="margin:0;color:#ffffff;font-size:22px;font-weight:700;">Limited offer</p>
            <p style="margin:10px 0 0;color:#f0f2f5;font-size:16px;line-height:1.7;">Get ${config.offerDiscount}% off your first service booking when you reply and reserve your slot with our team.</p>
          </div>
          <p style="margin:0 0 16px;color:#d5d8de;font-size:16px;line-height:1.7;">Our team can help with diagnostics, maintenance, brakes, oil service, and general workshop support for private vehicles or company cars.</p>
          <p style="margin:0 0 16px;color:#d5d8de;font-size:16px;line-height:1.7;">${escapeHtml(
            callToAction
          )}</p>
          <p style="margin:24px 0 0;color:#ffffff;font-size:16px;line-height:1.7;font-weight:600;">${escapeHtml(
            config.brandName
          )}</p>
          <p style="margin:6px 0 0;color:#9ca3af;font-size:14px;line-height:1.6;">${escapeHtml(
            config.contactPhone
          )}</p>
          <p style="margin:2px 0 0;color:#9ca3af;font-size:14px;line-height:1.6;">${escapeHtml(
            config.contactAddress
          )}</p>
        </div>
      </div>
    </div>
  `

  const text = [
    `Hi,`,
    '',
    openingLine,
    lead.company_name ? `Company: ${lead.company_name}` : '',
    '',
    `Limited offer: Get ${config.offerDiscount}% off your first service booking with ${config.brandName}.`,
    '',
    'We can help with diagnostics, maintenance, brakes, oil service, and general workshop support.',
    '',
    callToAction,
    '',
    `${config.brandName}`,
    config.contactPhone,
    config.contactAddress
  ]
    .filter(Boolean)
    .join('\n')

  return {
    subject,
    html,
    text,
    replyTo: getReplyToAddress(lead.id, config)
  }
}

export async function sendOutreachEmail(lead, emailType) {
  const config = getResendConfig()
  const resend = new Resend(config.resendApiKey)
  const template = buildOutreachEmailTemplate(lead, emailType)
  const emailPayload = {
    from: config.resendFromEmail,
    to: lead.email,
    subject: template.subject,
    html: template.html,
    text: template.text,
    tags: [
      { name: 'campaign', value: 'auto_elite_sweden_50_discount' },
      { name: 'lead_id', value: String(lead.id) },
      { name: 'email_type', value: emailType }
    ]
  }

  if (template.replyTo) {
    emailPayload.replyTo = template.replyTo
  }

  const { data, error } = await resend.emails.send(
    emailPayload,
    {
      idempotencyKey: `lead-${lead.id}-${emailType}`
    }
  )

  if (error) {
    const resendError = new Error(error.message || 'Unable to send outreach email right now.')
    resendError.statusCode = 502
    resendError.code = error.name || 'resendSendFailed'
    throw resendError
  }

  return {
    providerMessageId: data?.id || null,
    subject: template.subject,
    replyTo: template.replyTo || null
  }
}

export function verifyResendWebhook(payload, headers, webhookSecret) {
  const resend = new Resend()

  return resend.webhooks.verify({
    payload,
    headers,
    webhookSecret
  })
}
