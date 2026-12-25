/**
 * Frontend defense-in-depth helpers for input sanitization and safe external URLs.
 * Note: Client-side validation complements (never replaces) server-side validation
 * and HTTP security headers (configured in vercel.json, public/_headers, public/.htaccess).
 */

const ALLOWED_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:'])

export function isSafeExternalUrl(rawUrl: string): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false
  const trimmed = rawUrl.trim()
  if (trimmed.startsWith('./') || trimmed.startsWith('/') || trimmed.startsWith('#')) {
    return !trimmed.startsWith('//')
  }
  try {
    const parsed = new URL(trimmed)
    return ALLOWED_PROTOCOLS.has(parsed.protocol)
  } catch {
    return false
  }
}

export function sanitizeText(value: string, maxLength = 300): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength)
}

export function sanitizePhoneDigits(value: string): string {
  return value.replace(/[^0-9]/g, '').slice(0, 15)
}

export function buildSafeWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanPhone = sanitizePhoneDigits(phoneDigits)
  const cleanMsg = sanitizeText(message, 600)
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(cleanMsg)}`
}

export function buildSafeMailtoUrl(to: string, subject: string, body: string): string {
  const safeTo = to.trim().replace(/[^a-zA-Z0-9@._+-]/g, '')
  const safeSubject = sanitizeText(subject, 160)
  const safeBody = sanitizeText(body, 1500)
  return `mailto:${safeTo}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(safeBody)}`
}
