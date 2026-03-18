export function formatCurrency(value: number | null): string {
    if (value === null || !Number.isFinite(value)) return "—";
  
    if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(2)}B`;
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
    if (value >= 1_000) return `$${(value / 1_000).toFixed(2)}K`;
  
    return `$${value.toFixed(2)}`;
  }
  
  export function formatPercent(value: number | null): string {
    if (value === null || !Number.isFinite(value)) return "—";
    return `${value.toFixed(2)}%`;
  }
  
  export function round1(value: number | null): number | null {
    if (value === null || !Number.isFinite(value)) return null;
    return Number(value.toFixed(1));
  }