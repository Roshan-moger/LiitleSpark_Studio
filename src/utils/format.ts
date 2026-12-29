export type Currency = 'INR' | 'USD';

export function formatPrice(priceInr: number, priceUsd: number, currency: Currency): string {
  if (priceInr === 0 && priceUsd === 0) return 'FREE';
  if (currency === 'INR') return `₹${priceInr.toLocaleString('en-IN')}`;
  return `$${priceUsd.toFixed(2)}`;
}
