export function formatPrice(priceInr: number): string {
  return priceInr === 0 ? 'FREE' : `₹${priceInr.toLocaleString('en-IN')}`;
}
