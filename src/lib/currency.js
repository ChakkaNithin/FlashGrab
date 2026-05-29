export const CURRENCIES = {
  INR: { symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳' },
  USD: { symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
  EUR: { symbol: '€', name: 'Euro', flag: '🇪🇺' },
  GBP: { symbol: '£', name: 'British Pound', flag: '🇬🇧' },
  AED: { symbol: 'د.إ', name: 'UAE Dirham', flag: '🇦🇪' },
  SGD: { symbol: 'S$', name: 'Singapore Dollar', flag: '🇸🇬' },
  CAD: { symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦' },
  AUD: { symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺' },
  JPY: { symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵' },
}

const COUNTRY_CURRENCY_MAP = {
  IN: 'INR', US: 'USD', GB: 'GBP', AU: 'AUD', CA: 'CAD',
  SG: 'SGD', JP: 'JPY', AE: 'AED', DE: 'EUR', FR: 'EUR',
  IT: 'EUR', ES: 'EUR', NL: 'EUR', BE: 'EUR', PT: 'EUR',
  AT: 'EUR', IE: 'EUR', FI: 'EUR', GR: 'EUR', LU: 'EUR',
}

let ratesCache = null
let ratesFetchedAt = 0
const RATES_TTL = 60 * 60 * 1000 // 1 hour

const isDev = import.meta.env.DEV
const FRANKFURTER_BASE = isDev ? '/api/frankfurter' : 'https://api.frankfurter.app'
const IPAPI_BASE = isDev ? '/api/ipapi' : 'https://ipapi.co'

export async function fetchRates() {
  if (ratesCache && Date.now() - ratesFetchedAt < RATES_TTL) {
    return ratesCache
  }

  try {
    const targets = Object.keys(CURRENCIES).filter(c => c !== 'INR').join(',')
    const res = await fetch(`${FRANKFURTER_BASE}/latest?from=INR&to=${targets}`)
    if (!res.ok) throw new Error('rates fetch failed')
    const json = await res.json()
    ratesCache = { INR: 1, ...json.rates }
    ratesFetchedAt = Date.now()
    return ratesCache
  } catch {
    return ratesCache || { INR: 1, USD: 0.012, EUR: 0.011, GBP: 0.0095, AED: 0.044, SGD: 0.016, CAD: 0.016, AUD: 0.018, JPY: 1.78 }
  }
}

export async function detectUserCurrency() {
  try {
    const res = await fetch(`${IPAPI_BASE}/json/`)
    if (!res.ok) throw new Error('geo failed')
    const json = await res.json()
    return COUNTRY_CURRENCY_MAP[json.country_code] || 'INR'
  } catch {
    return 'INR'
  }
}

export function formatPrice(amountINR, currency, rates) {
  if (!rates || !amountINR) return `₹${amountINR?.toFixed(2) || '0.00'}`

  const rate = rates[currency] || 1
  const converted = amountINR * rate
  const { symbol } = CURRENCIES[currency] || CURRENCIES.INR

  const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: currency === 'JPY' ? 0 : 2,
    maximumFractionDigits: currency === 'JPY' ? 0 : 2,
  })

  return `${symbol}${formatter.format(converted)}`
}
