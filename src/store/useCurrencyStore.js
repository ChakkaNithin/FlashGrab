import { create } from 'zustand';
import axios from 'axios';

// Comprehensive currency symbols mapping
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
  CHF: 'CHF',
  HKD: 'HK$',
  KRW: '₩',
  ZAR: 'R',
  BRL: 'R$',
  MXN: 'Mex$',
  RUB: '₽',
  SAR: 'SR ',
  TRY: '₺',
  MYR: 'RM',
  IDR: 'Rp',
  PHP: '₱',
  THB: '฿',
  VND: '₫',
  ILS: '₪',
  PLN: 'zł',
  SEK: 'kr',
  NOK: 'kr',
  DKK: 'kr'
};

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

    // Step 3 & 4: Fetch live rates relative to INR
    try {
      const ratesResponse = await axios.get('https://api.frankfurter.dev/v2/rates?base=INR');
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
      
      // Highly robust offline fallback rates (base: INR) if Frankfurter API fails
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
