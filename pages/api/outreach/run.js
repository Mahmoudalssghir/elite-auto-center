import { runOutreachAutomation, shouldRunScheduledAutomation } from '../../../lib/outreachAutomation'

function hasValidCronSecret(req) {
  const expectedSecret = process.env.CRON_SECRET

  if (!expectedSecret) {
    return true
  }

  const authorizationHeader = req.headers.authorization || ''
  const bearerToken = authorizationHeader.startsWith('Bearer ')
    ? authorizationHeader.slice('Bearer '.length).trim()
    : ''
  const headerSecret = req.headers['x-cron-secret']

  return bearerToken === expectedSecret || headerSecret === expectedSecret
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    if (!hasValidCronSecret(req)) {
      return res.status(401).json({
        code: 'invalidCronSecret',
        message: 'Unauthorized cron request.'
      })
    }

    if (!shouldRunScheduledAutomation()) {
      return res.status(200).json({
        ran: false,
        reason: 'outsideScheduledWindow',
        message: 'Automation skipped outside the configured local-time window.'
      })
    }

    try {
      const result = await runOutreachAutomation({
        includeNewLeads: true
      })

      return res.status(200).json({
        ran: true,
        mode: 'scheduled',
        ...result
      })
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        code: error.code || null,
        message: error.message || 'Unable to run outreach automation right now.'
      })
    }
  }

  if (req.method === 'POST') {
    try {
      const result = await runOutreachAutomation({
        includeNewLeads: req.body?.includeNewLeads !== false
      })

      return res.status(200).json({
        ran: true,
        mode: 'manual',
        ...result
      })
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        code: error.code || null,
        message: error.message || 'Unable to run outreach automation right now.'
      })
    }
  }

  res.setHeader('Allow', ['GET', 'POST'])
  return res.status(405).json({ message: `Method ${req.method} is not allowed.` })
}
