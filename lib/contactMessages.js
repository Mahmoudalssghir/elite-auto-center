import { supabaseTableRequest } from './supabaseAdmin'

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function normalizeEmail(value) {
  return cleanString(value).toLowerCase()
}

function getSupabaseConfig() {
  const table = process.env.SUPABASE_CONTACT_MESSAGES_TABLE || 'contact_messages'

  return {
    table
  }
}

function normalizeContactMessage(payload = {}) {
  return {
    name: cleanString(payload.name),
    email: normalizeEmail(payload.email),
    message: cleanString(payload.message)
  }
}

function validateContactMessage(input) {
  if (!input.name) {
    return {
      code: 'nameRequired',
      message: 'Name is required.'
    }
  }

  if (!input.email) {
    return {
      code: 'emailRequired',
      message: 'Email is required.'
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    return {
      code: 'invalidEmail',
      message: 'Please enter a valid email address.'
    }
  }

  if (!input.message) {
    return {
      code: 'messageRequired',
      message: 'Message is required.'
    }
  }

  return null
}

export async function saveContactMessage(payload) {
  const input = normalizeContactMessage(payload)
  const validationError = validateContactMessage(input)

  if (validationError) {
    const error = new Error(validationError.message)
    error.statusCode = 400
    error.code = validationError.code
    throw error
  }

  const { table } = getSupabaseConfig()
  const createdAt = new Date().toISOString()

  const [record] = await supabaseTableRequest(table, {
    method: 'POST',
    headers: {
      Prefer: 'return=representation'
    },
    body: [
      {
        name: input.name,
        email: input.email,
        message: input.message,
        created_at: createdAt
      }
    ],
    fallbackErrorMessage: 'Unable to save the message right now.'
  })

  return record || {
    ...input,
    created_at: createdAt
  }
}
