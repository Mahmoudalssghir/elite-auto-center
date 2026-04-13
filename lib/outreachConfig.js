import { businessDetails } from './businessDetails'

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function readInteger(value, fallback) {
  const parsed = Number.parseInt(value, 10)

  return Number.isFinite(parsed) ? parsed : fallback
}

export function getOutreachConfig() {
  return {
    leadsTable: cleanString(process.env.SUPABASE_LEADS_TABLE) || 'leads',
    logsTable: cleanString(process.env.SUPABASE_LEAD_EMAIL_LOGS_TABLE) || 'lead_email_logs',
    automationMode:
      cleanString(process.env.OUTREACH_AUTOMATION_MODE).toLowerCase() === 'scheduled'
        ? 'scheduled'
        : 'immediate',
    batchLimit: readInteger(process.env.OUTREACH_BATCH_LIMIT, 25),
    followUpDelayDays: Math.min(Math.max(readInteger(process.env.OUTREACH_FOLLOW_UP_DELAY_DAYS, 3), 2), 3),
    scheduleHour: Math.min(Math.max(readInteger(process.env.OUTREACH_SCHEDULE_HOUR, 10), 0), 23),
    timeZone: cleanString(process.env.OUTREACH_TIME_ZONE) || 'Europe/Stockholm',
    brandName: cleanString(process.env.OUTREACH_BRAND_NAME) || 'Auto Elite Sweden',
    resendFromEmail:
      cleanString(process.env.RESEND_FROM_EMAIL) ||
      `${cleanString(process.env.OUTREACH_BRAND_NAME) || businessDetails.name} <onboarding@resend.dev>`,
    resendReplyDomain: cleanString(process.env.RESEND_RECEIVING_DOMAIN),
    resendWebhookSecret: cleanString(process.env.RESEND_WEBHOOK_SECRET),
    contactPhone:
      cleanString(process.env.OUTREACH_CONTACT_PHONE) || businessDetails.phoneDisplay,
    contactAddress:
      cleanString(process.env.OUTREACH_CONTACT_ADDRESS) || businessDetails.address,
    offerDiscount: Math.min(Math.max(readInteger(process.env.OUTREACH_OFFER_DISCOUNT, 50), 1), 90)
  }
}
