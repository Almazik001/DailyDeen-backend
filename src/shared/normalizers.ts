export function normalizeName(value: string) {
  return value.trim()
}

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase()
}

export function normalizeOptionalText(value?: string | null) {
  if (typeof value !== 'string') {
    return null
  }

  const normalized = value.trim()
  return normalized.length > 0 ? normalized : null
}

export function normalizeBirthDate(value: string) {
  const normalized = value.trim()

  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    throw new Error('Birth date must be in YYYY-MM-DD format')
  }

  const [year, month, day] = normalized.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day, 12))

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error('Birth date is invalid')
  }

  return date
}
