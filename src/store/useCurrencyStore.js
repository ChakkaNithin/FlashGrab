import { create } from 'zustand';
import axios from 'axios';

// Comprehensive currency symbols mapping for display
const CURRENCY_SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
  AED: 'AED ',
  AUD: 'A$',
  JPY: '¥',
  CAD: 'C$',
  CNY: '¥',
  SGD: 'S$',
  NZD: 'NZ$',
  CHF: 'CHF ',
  HKD: 'HK$',
  KRW: '₩',
  ZAR: 'R',
  BRL: 'R$',
  MXN: 'Mex$',
  RUB: '₽',
  SAR: 'SR ',
  TRY: '₺',
  MYR: 'RM ',
  IDR: 'Rp ',
  PHP: '₱',
  THB: '฿',
  VND: '₫',
  ILS: '₪',
  PLN: 'zł',
  SEK: 'kr ',
  NOK: 'kr ',
  DKK: 'kr ',
  CZK: 'Kč ',
  HUF: 'Ft ',
  RON: 'lei ',
  BGN: 'лв ',
  ISK: 'kr ',
  HRK: 'kn ',
  TWD: 'NT$',
  CLP: 'CLP$',
  COP: 'COP$',
  PEN: 'S/',
  ARS: 'AR$',
  EGP: 'E£',
  NGN: '₦',
  KES: 'KSh ',
  GHS: 'GH₵',
  MAD: 'MAD ',
  TND: 'TND ',
  PKR: 'Rs ',
  BDT: '৳',
  LKR: 'Rs ',
  MMK: 'K ',
  KHR: '៛',
  LAK: '₭',
};

// Popular currencies shown at top of dropdown
const POPULAR_CURRENCIES = ['INR', 'USD', 'EUR', 'GBP', 'AED', 'AUD', 'JPY', 'CAD', 'SGD', 'CNY'];

export const useCurrencyStore = create((set, get) => ({
  currency: 'INR',
  symbol: '₹',
  rates: {},
  lastFetched: null,
  isLoading: false,
  error: null,

  setCurrency: (newCurrency) => {
    const symbol = CURRENCY_SYMBOLS[newCurrency] || newCurrency + ' ';
    set({ currency: newCurrency, symbol });
  },

  // Get sorted list of all available currencies for dropdown
  getAvailableCurrencies: () => {
    const state = get();
    const allCurrencies = Object.keys(state.rates);
    if (allCurrencies.length === 0) return POPULAR_CURRENCIES;

    // Put popular currencies first, then alphabetical rest
    const popular = POPULAR_CURRENCIES.filter(c => allCurrencies.includes(c));
    const rest = allCurrencies.filter(c => !POPULAR_CURRENCIES.includes(c)).sort();
    return [...popular, ...rest];
  },

  getSymbol: (currencyCode) => {
    return CURRENCY_SYMBOLS[currencyCode] || currencyCode + ' ';
  },

  fetchCurrencyAndRates: async () => {
    // Check if rates were fetched in the last 24 hours
    const now = Date.now();
    const state = get();
    if (state.lastFetched && now - state.lastFetched < 24 * 60 * 60 * 1000 && Object.keys(state.rates).length > 0) {
      console.log('Using cached currency exchange rates.');
      return;
    }

    set({ isLoading: true, error: null });

    let visitorCurrency = 'INR';
    
    // Step 1 & 2: Detect visitor IP & Currency
    try {
      const ipResponse = await axios.get('https://ipapi.co/json/', { timeout: 4000 });
      if (ipResponse.data && ipResponse.data.currency) {
        visitorCurrency = ipResponse.data.currency;
        console.log(`Detected visitor currency from IP: ${visitorCurrency}`);
      }
    } catch (e) {
      console.warn('IP detection failed, falling back to INR:', e.message);
    }

    // Step 3 & 4: Fetch live rates relative to INR from Frankfurter API
    try {
      const ratesResponse = await axios.get('https://api.frankfurter.dev/v1/latest?base=INR', { timeout: 5000 });
      if (ratesResponse.data && ratesResponse.data.rates) {
        const liveRates = {
          ...ratesResponse.data.rates,
          INR: 1 // Base is INR
        };
        
        // Check if the detected currency is supported in rates. If not, fallback to INR
        if (visitorCurrency !== 'INR' && !liveRates[visitorCurrency]) {
          console.warn(`Detected currency ${visitorCurrency} not supported by Frankfurter. Defaulting to INR.`);
          visitorCurrency = 'INR';
        }

        const symbol = CURRENCY_SYMBOLS[visitorCurrency] || visitorCurrency + ' ';

        set({
          currency: visitorCurrency,
          symbol,
          rates: liveRates,
          lastFetched: now,
          isLoading: false
        });
      }
    } catch (e) {
      console.error('Frankfurter API failed. Falling back to default exchange rates.', e.message);
      
      // Robust offline fallback rates (base: INR) if Frankfurter API fails
      const fallbackRates = {
        INR: 1,
        USD: 0.012,
        EUR: 0.011,
        GBP: 0.0094,
        AED: 0.044,
        AUD: 0.018,
        JPY: 1.88,
        CAD: 0.016,
        SGD: 0.016,
        CNY: 0.087
      };

      const finalCurrency = fallbackRates[visitorCurrency] ? visitorCurrency : 'INR';
      const symbol = CURRENCY_SYMBOLS[finalCurrency] || finalCurrency + ' ';

      set({
        currency: finalCurrency,
        symbol,
        rates: fallbackRates,
        lastFetched: now,
        isLoading: false,
        error: 'Using fallback exchange rates'
      });
    }
  }
}));
