/**
 * Auth utilities — input validation, light hashing, ID generation.
 * In production, these would call a real backend with bcrypt + JWT.
 */

export function genId(prefix = 'id') {
  return prefix + '_' + Math.random().toString(36).slice(2, 10)
}

export function genApiKey() {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  let k = 'tlk_live_'
  for (let i = 0; i < 32; i++) k += chars[Math.floor(Math.random() * chars.length)]
  return k
}

export function validateEmail(s) {
  if (!s || typeof s !== 'string') return false
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(s.trim())
}

export function validatePassword(s) {
  // Minimum 8 chars, at least one letter and one number
  return !!s && s.length >= 8 && /[a-zA-Z]/.test(s) && /[0-9]/.test(s)
}

export function passwordStrength(s) {
  if (!s) return { score: 0, label: 'Empty' }
  let score = 0
  if (s.length >= 8) score++
  if (s.length >= 12) score++
  if (/[a-z]/.test(s) && /[A-Z]/.test(s)) score++
  if (/[0-9]/.test(s)) score++
  if (/[^a-zA-Z0-9]/.test(s)) score++
  const labels = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent']
  return { score, label: labels[score] }
}

/**
 * Light non-cryptographic hash. Adequate for a demo so passwords aren't
 * stored as plaintext in localStorage. In production: bcrypt server-side.
 */
export function lightHash(s) {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h) ^ s.charCodeAt(i)
  h = h ^ 0x9e3779b9
  return 'h_' + (h >>> 0).toString(36)
}

export function sanitize(s) {
  if (typeof s !== 'string') return ''
  // strip control chars, trim, limit length
  return s.replace(/[\x00-\x1f\x7f]/g, '').trim().slice(0, 200)
}
