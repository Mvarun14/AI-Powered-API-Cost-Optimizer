/**
 * Storage layer — persists data to localStorage with JSON helpers.
 * Acts as our "database" for customer profiles, sessions, and tracked calls.
 */

const PREFIX = 'tl:'

export const Storage = {
  get(key) {
    try {
      return localStorage.getItem(PREFIX + key)
    } catch {
      return null
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, typeof value === 'string' ? value : JSON.stringify(value))
      return true
    } catch {
      return false
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(PREFIX + key)
      return true
    } catch {
      return false
    }
  },

  getJSON(key, fallback = null) {
    const raw = Storage.get(key)
    if (!raw) return fallback
    try {
      return JSON.parse(raw)
    } catch {
      return fallback
    }
  },

  setJSON(key, value) {
    return Storage.set(key, JSON.stringify(value))
  },
}

/* ============================================================
   Database-style accessors
   ============================================================ */

export const db = {
  // Session
  loadSession: () => Storage.getJSON('session', null),
  saveSession: (s) => Storage.setJSON('session', s),
  clearSession: () => Storage.remove('session'),

  // Users (auth records)
  loadUsers: () => Storage.getJSON('users', {}),
  saveUsers: (u) => Storage.setJSON('users', u),

  // Per-user profile
  loadProfile: (email) => Storage.getJSON('profile:' + email, null),
  saveProfile: (email, p) => Storage.setJSON('profile:' + email, p),

  // Per-user tracked API calls (synthetic data for demo)
  loadCalls: (email) => Storage.getJSON('calls:' + email, null),
  saveCalls: (email, c) => Storage.setJSON('calls:' + email, c),

  // Workspace settings
  loadSettings: (email) => Storage.getJSON('settings:' + email, null),
  saveSettings: (email, s) => Storage.setJSON('settings:' + email, s),
}
