const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const usdFine = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 4 });

export function money(amount: number): string {
  return amount !== 0 && Math.abs(amount) < 0.01 ? usdFine.format(amount) : usd.format(amount);
}

export function moneyAxis(amount: number): string {
  if (amount >= 10) return `$${Math.round(amount)}`;
  return `$${amount.toFixed(amount >= 1 ? 1 : 2)}`;
}

export function dateTime(iso: string): string {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}
