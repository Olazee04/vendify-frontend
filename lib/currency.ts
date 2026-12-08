export const RATES: Record<string, number> = { NGN: 1 };
export const SYMBOLS: Record<string, string> = { NGN: '₦' };

export function formatMoney(ngn: number, _currency = 'NGN') {
  return `₦${ngn.toLocaleString()}`;
}

export function formatCompact(ngn: number, _currency = 'NGN') {
  return `₦${ngn.toLocaleString(undefined, {
    notation: 'compact',
    maximumFractionDigits: 1,
  })}`;
}