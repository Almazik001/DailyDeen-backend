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
