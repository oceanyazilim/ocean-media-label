import { FORM_ENDPOINTS } from '../config/site.js'

const TIMEOUT_MS = 15000

/**
 * Send a form to its configured endpoint (see FORM_ENDPOINTS in config/site.js).
 *
 * Resolves { delivered: true } once the endpoint accepted the data, and
 * rejects on a network error, a timeout or a non-2xx response — callers show
 * the error and keep the visitor's input so they can retry.
 *
 * While no endpoint is configured it resolves { delivered: false }: nothing
 * was sent anywhere. The forms currently still show their success message in
 * that case — set the endpoints before relying on these forms in production.
 */
export async function submitForm(kind, data) {
  const endpoint = FORM_ENDPOINTS[kind]
  if (!endpoint) {
    if (import.meta.env.DEV) console.warn(`[forms] No endpoint configured for "${kind}" — nothing was sent.`)
    return { delivered: false }
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ form: kind, ...data }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`Form endpoint responded ${res.status}`)
    return { delivered: true }
  } finally {
    clearTimeout(timer)
  }
}
