import { saveContactMessage } from '../../../lib/contactMessages'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).json({ message: `Method ${req.method} is not allowed.` })
  }

  try {
    const message = await saveContactMessage(req.body)

    return res.status(201).json({
      message: 'Your question was sent successfully.',
      createdAt: message.created_at || null
    })
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      code: error.code || null,
      message: error.statusCode ? error.message : 'Unable to send your question right now.'
    })
  }
}
