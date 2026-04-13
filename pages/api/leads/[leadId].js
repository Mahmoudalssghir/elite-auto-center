import { markLeadAsReplied } from '../../../lib/outreachAutomation'
import { deleteLeadById, getLeadById, updateLeadById } from '../../../lib/outreachStore'

export default async function handler(req, res) {
  const { leadId } = req.query

  if (req.method === 'DELETE') {
    try {
      const deletedLead = await deleteLeadById(leadId)

      if (!deletedLead) {
        return res.status(404).json({
          code: 'leadNotFound',
          message: 'Lead not found.'
        })
      }

      return res.status(200).json({
        lead: deletedLead,
        message: 'Lead deleted successfully.'
      })
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        code: error.code || null,
        message: error.message || 'Unable to delete lead right now.'
      })
    }
  }

  if (req.method === 'PATCH') {
    try {
      const existingLead = await getLeadById(leadId)

      if (!existingLead) {
        return res.status(404).json({
          code: 'leadNotFound',
          message: 'Lead not found.'
        })
      }

      if (req.body?.status === 'replied') {
        const repliedLead = await markLeadAsReplied(leadId)

        return res.status(200).json({
          lead: repliedLead,
          message: 'Lead marked as replied.'
        })
      }

      const updatedLead = await updateLeadById(leadId, {
        status: req.body?.status,
        company_name: req.body?.companyName,
        email_delivery_status:
          req.body?.status === 'new'
            ? existingLead.last_contacted_at
              ? existingLead.email_delivery_status
              : 'pending'
            : req.body?.status === 'contacted'
              ? existingLead.last_opened_at
                ? 'opened'
                : existingLead.last_contacted_at
                  ? existingLead.email_delivery_status || 'sent'
                  : 'sent'
              : undefined,
        last_contacted_at:
          req.body?.status === 'contacted' && !existingLead.last_contacted_at
            ? new Date().toISOString()
            : undefined
      })

      return res.status(200).json({
        lead: updatedLead,
        message: 'Lead updated successfully.'
      })
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        code: error.code || null,
        message: error.message || 'Unable to update lead right now.'
      })
    }
  }

  res.setHeader('Allow', ['PATCH', 'DELETE'])
  return res.status(405).json({ message: `Method ${req.method} is not allowed.` })
}
