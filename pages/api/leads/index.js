import { sendLeadOutreach } from '../../../lib/outreachAutomation'
import { getOutreachConfig } from '../../../lib/outreachConfig'
import { createLead, listLeads } from '../../../lib/outreachStore'

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const leads = await listLeads()

      return res.status(200).json({
        leads,
        automationMode: getOutreachConfig().automationMode
      })
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        code: error.code || null,
        message: error.message || 'Unable to load leads right now.'
      })
    }
  }

  if (req.method === 'POST') {
    try {
      const lead = await createLead(req.body)
      const { automationMode } = getOutreachConfig()
      let automationResult = null

      if (automationMode === 'immediate') {
        automationResult = await sendLeadOutreach(lead, 'initial')
      }

      return res.status(201).json({
        lead,
        automationMode,
        automationResult,
        message:
          automationMode === 'immediate'
            ? automationResult?.success
              ? 'Lead created and outreach processed.'
              : 'Lead created, but the first outreach email failed.'
            : 'Lead created successfully and queued for scheduled outreach.'
      })
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        code: error.code || null,
        message: error.message || 'Unable to create lead right now.'
      })
    }
  }

  res.setHeader('Allow', ['GET', 'POST'])
  return res.status(405).json({ message: `Method ${req.method} is not allowed.` })
}
