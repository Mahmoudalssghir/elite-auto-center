import { applyResendWebhookEvent } from '../../../../lib/outreachAutomation'
import { getOutreachConfig } from '../../../../lib/outreachConfig'
import { verifyResendWebhook } from '../../../../lib/outreachEmail'

export const config = {
  api: {
    bodyParser: false
  }
}

function getHeaderValue(header) {
  if (Array.isArray(header)) {
    return header[0] || ''
  }

  return header || ''
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []

    req.on('data', chunk => {
      chunks.push(Buffer.from(chunk))
    })

    req.on('end', () => {
      resolve(Buffer.concat(chunks).toString('utf8'))
    })

    req.on('error', reject)
  })
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).json({ message: `Method ${req.method} is not allowed.` })
  }

  const { resendWebhookSecret } = getOutreachConfig()

  if (!resendWebhookSecret) {
    return res.status(500).json({
      code: 'resendWebhookSecretMissing',
      message: 'Resend webhook secret is not configured.'
    })
  }

  try {
    const payload = await readRawBody(req)

    const event = verifyResendWebhook(
      payload,
      {
        id: getHeaderValue(req.headers['svix-id']),
        timestamp: getHeaderValue(req.headers['svix-timestamp']),
        signature: getHeaderValue(req.headers['svix-signature'])
      },
      resendWebhookSecret
    )

    const result = await applyResendWebhookEvent(event)

    return res.status(200).json({
      received: true,
      type: event.type,
      ...result
    })
  } catch (error) {
    return res.status(error.statusCode || 400).json({
      code: error.code || null,
      message: error.message || 'Unable to verify or process webhook payload.'
    })
  }
}
