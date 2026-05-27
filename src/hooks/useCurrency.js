import { useCurrencyStore } from '../store/useCurrencyStore';

export const useCurrency = () => {
  const { currency, symbol, rates, isLoading } = useCurrencyStore();

  const convertPrice = (priceInINR) => {
    if (!priceInINR) return 0;
    if (currency === 'INR') return priceInINR;
    
    const rate = rates[currency];
    if (!rate) return priceInINR; // Fallback to INR if rate is missing
    
    return priceInINR * rate;
  };

  const formatPrice = (priceInINR) => {
    const converted = convertPrice(priceInINR);
    
    // Japanese Yen has no decimal places
    if (currency === 'JPY') {
      return `${symbol}${Math.round(converted).toLocaleString()}`;
    }

    // Format all other currencies to 2 decimal places
    return `${symbol}${converted.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  };

  return {
    currency,
    symbol,
    convertPrice,
    formatPrice,
    isLoading
  };
};
