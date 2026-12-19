export function formatCount(count: number): string {
  if (count < 1000) {
    return String(count);
  }
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(count < 10_000_000 ? 1 : 0)}m`;
  }
  return `${(count / 1000).toFixed(count < 10000 ? 1 : 0)}k`;
}
