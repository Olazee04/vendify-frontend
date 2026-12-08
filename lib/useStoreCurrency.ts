export function useStoreCurrency() {
  return {
    currency: 'NGN',
    fmt: (n: number) => `₦${n.toLocaleString()}`,
    fmtCompact: (n: number) =>
      n >= 1_000_000
        ? `₦${(n / 1_000_000).toFixed(1)}M`
        : n >= 1_000
          ? `₦${(n / 1_000).toFixed(1)}k`
          : `₦${n.toLocaleString()}`,
  };
}