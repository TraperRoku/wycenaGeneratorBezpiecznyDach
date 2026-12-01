const parseLocaleNumber = (value) => {
  let normalized = String(value ?? '').replace(/\s/g, '')
  if (normalized.includes(',') && normalized.includes('.')) {
    normalized = normalized.lastIndexOf(',') > normalized.lastIndexOf('.')
      ? normalized.replace(/\./g, '').replace(',', '.')
      : normalized.replace(/,/g, '')
  } else {
    normalized = normalized.replace(',', '.')
  }
  const parsed = Number(normalized)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null
}

export const parseLaborMaterialBreakdown = (notes) => {
  const text = String(notes ?? '')
  const readPrice = (label) => {
    const match = text.match(new RegExp(`(?:^|[^a-z0-9])${label}\\s*:\\s*([+-]?\\d(?:[\\d\\s.,]*\\d)?)`, 'i'))
    return match ? parseLocaleNumber(match[1]) : null
  }
  const laborPrice = readPrice('R')
  const materialPrice = readPrice('M')

  return laborPrice === null || materialPrice === null
    ? null
    : { laborPrice, materialPrice }
}
