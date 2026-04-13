import { getCustomerSummaries, saveBookingRequest } from '../../../lib/customerStore'

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const customers = await getCustomerSummaries()
    return res.status(200).json({ customers })
  }

  if (req.method === 'POST') {
    try {
      const { customer, booking } = await saveBookingRequest(req.body)

      return res.status(201).json({
        bookingId: booking.id,
        customerId: customer.id,
        message: 'Customer request saved successfully.'
      })
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        code: error.code || null,
        message: error.statusCode
          ? error.message
          : 'Unable to save the customer request right now.'
      })
    }
  }

  res.setHeader('Allow', ['GET', 'POST'])
  return res.status(405).json({ message: `Method ${req.method} is not allowed.` })
}
