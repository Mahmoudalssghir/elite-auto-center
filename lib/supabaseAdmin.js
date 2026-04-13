function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

export function getSupabaseAdminConfig() {
  const url =
    cleanString(process.env.SUPABASE_URL) || cleanString(process.env.NEXT_PUBLIC_SUPABASE_URL)
  const serviceRoleKey = cleanString(process.env.SUPABASE_SERVICE_ROLE_KEY)

  if (!url || !serviceRoleKey) {
    const error = new Error('Supabase admin access is not configured.')
    error.statusCode = 500
    error.code = 'supabaseConfigMissing'
    throw error
  }

  return {
    url: url.replace(/\/$/, ''),
    serviceRoleKey
  }
}

function buildQueryString(query = {}) {
  const params = new URLSearchParams()

  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') {
      return
    }

    if (Array.isArray(value)) {
      value.forEach(item => {
        if (item !== undefined && item !== null && item !== '') {
          params.append(key, String(item))
        }
      })

      return
    }

    params.set(key, String(value))
  })

  const queryString = params.toString()

  return queryString ? `?${queryString}` : ''
}

function createSupabaseError(payload, statusCode, fallbackMessage) {
  const error = new Error(payload?.message || fallbackMessage)
  error.statusCode = statusCode
  error.code = payload?.code || null
  error.details = payload?.details || null
  error.hint = payload?.hint || null

  return error
}

export async function supabaseAdminRequest(path, options = {}) {
  const { url, serviceRoleKey } = getSupabaseAdminConfig()
  const {
    method = 'GET',
    query,
    body,
    headers = {},
    fallbackErrorMessage = 'Supabase request failed.',
    allowEmpty = false
  } = options

  const requestHeaders = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    ...headers
  }

  if (body !== undefined) {
    requestHeaders['Content-Type'] = requestHeaders['Content-Type'] || 'application/json'
  }

  const response = await fetch(`${url}${path}${buildQueryString(query)}`, {
    method,
    headers: requestHeaders,
    body: body === undefined ? undefined : JSON.stringify(body)
  })

  if (!response.ok) {
    const payload = await response.json().catch(() => null)
    throw createSupabaseError(payload, response.status, fallbackErrorMessage)
  }

  if (response.status === 204) {
    return allowEmpty ? null : []
  }

  const contentType = response.headers.get('content-type') || ''

  if (contentType.includes('application/json')) {
    return response.json()
  }

  return response.text()
}

export async function supabaseTableRequest(table, options = {}) {
  return supabaseAdminRequest(`/rest/v1/${table}`, options)
}
