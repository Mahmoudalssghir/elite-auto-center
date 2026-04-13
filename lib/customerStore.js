import { randomUUID } from 'crypto'
import { access, mkdir, readFile, writeFile } from 'fs/promises'
import path from 'path'
import { getServiceKey } from './i18n'

const dataDirectory = path.join(process.cwd(), 'data')
const dataFilePath = path.join(dataDirectory, 'customers.json')
const emptyStore = { customers: [] }

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function normalizeEmail(value) {
  return cleanString(value).toLowerCase()
}

function normalizeBookingInput(payload = {}) {
  return {
    fullName: cleanString(payload.fullName),
    phone: cleanString(payload.phone),
    email: normalizeEmail(payload.email),
    service: getServiceKey(cleanString(payload.service)),
    preferredDate: cleanString(payload.preferredDate),
    notes: cleanString(payload.notes)
  }
}

function validateBookingInput(input) {
  if (!input.fullName) {
    return {
      code: 'fullNameRequired',
      message: 'Full name is required.'
    }
  }

  if (!input.phone) {
    return {
      code: 'phoneRequired',
      message: 'Phone number is required.'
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

  if (!input.service) {
    return {
      code: 'serviceRequired',
      message: 'Service is required.'
    }
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.preferredDate)) {
    return {
      code: 'invalidPreferredDate',
      message: 'Preferred date must use the YYYY-MM-DD format.'
    }
  }

  return null
}

async function ensureStoreFile() {
  await mkdir(dataDirectory, { recursive: true })

  try {
    await access(dataFilePath)
  } catch {
    await writeFile(dataFilePath, JSON.stringify(emptyStore, null, 2))
  }
}

async function readStore() {
  await ensureStoreFile()

  const raw = await readFile(dataFilePath, 'utf8')

  try {
    const parsed = JSON.parse(raw)

    if (!Array.isArray(parsed.customers)) {
      return { ...emptyStore }
    }

    return parsed
  } catch {
    return { ...emptyStore }
  }
}

async function writeStore(store) {
  await ensureStoreFile()
  await writeFile(dataFilePath, JSON.stringify(store, null, 2))
}

function sortBookings(bookings = []) {
  return [...bookings].sort((first, second) => {
    return new Date(second.createdAt || 0).getTime() - new Date(first.createdAt || 0).getTime()
  })
}

function sortCustomers(customers = []) {
  return [...customers].sort((first, second) => {
    const firstDate = first.updatedAt || first.createdAt || 0
    const secondDate = second.updatedAt || second.createdAt || 0

    return new Date(secondDate).getTime() - new Date(firstDate).getTime()
  })
}

export async function saveBookingRequest(payload) {
  const input = normalizeBookingInput(payload)
  const validationError = validateBookingInput(input)

  if (validationError) {
    const error = new Error(validationError.message)
    error.statusCode = 400
    error.code = validationError.code
    throw error
  }

  const store = await readStore()
  const now = new Date().toISOString()
  const emailKey = normalizeEmail(input.email)

  const booking = {
    id: `req_${randomUUID()}`,
    service: input.service,
    preferredDate: input.preferredDate,
    notes: input.notes,
    status: 'pendingPhoneConfirmation',
    createdAt: now
  }

  let customer = store.customers.find(item => normalizeEmail(item.email) === emailKey)

  if (customer) {
    customer.fullName = input.fullName
    customer.phone = input.phone
    customer.email = input.email
    customer.updatedAt = now
    customer.bookings = sortBookings([booking, ...(customer.bookings || [])])
  } else {
    customer = {
      id: `cus_${randomUUID()}`,
      fullName: input.fullName,
      phone: input.phone,
      email: input.email,
      createdAt: now,
      updatedAt: now,
      bookings: [booking]
    }

    store.customers.push(customer)
  }

  store.customers = sortCustomers(store.customers)

  await writeStore(store)

  return { customer, booking }
}

export async function listCustomers() {
  const store = await readStore()

  return sortCustomers(store.customers).map(customer => ({
    ...customer,
    bookings: sortBookings(customer.bookings)
  }))
}

export async function getCustomerById(customerId) {
  const customers = await listCustomers()

  return customers.find(customer => customer.id === customerId) || null
}

export async function getCustomerSummaries() {
  const customers = await listCustomers()

  return customers.map(customer => ({
    id: customer.id,
    fullName: customer.fullName,
    phone: customer.phone,
    email: customer.email,
    createdAt: customer.createdAt,
    updatedAt: customer.updatedAt,
    bookingCount: customer.bookings.length,
    latestBooking: customer.bookings[0] || null
  }))
}
