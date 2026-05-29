import { createContext, useContext, useEffect, useState } from 'react'
import { CURRENCIES, detectUserCurrency, fetchRates, formatPrice } from '../lib/currency'

const CurrencyContext = createContext(null)

export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState('INR')
  const [rates, setRates] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function init() {
      const [detected, fetchedRates] = await Promise.all([
        detectUserCurrency(),
        fetchRates(),
      ])
      const saved = localStorage.getItem('fg_currency')
      setCurrencyState(saved || detected)
      setRates(fetchedRates)
      setLoading(false)
    }
    init()
  }, [])

  function setCurrency(code) {
    if (!CURRENCIES[code]) return
    setCurrencyState(code)
    localStorage.setItem('fg_currency', code)
  }

  function format(amountINR) {
    return formatPrice(amountINR, currency, rates)
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, rates, loading, format, CURRENCIES }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider')
  return ctx
}
