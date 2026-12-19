export function formatCount(count: number): string {
  if (count < 1000) {
    return String(count);
  }
  // Switch units when rounding to whole thousands would display 1000k.
  if (count >= 999_500) {
    const fractionDigits = count < 9_950_000 ? 1 : 0;
    return `${(count / 1_000_000).toFixed(fractionDigits)}m`;
  }
  return `${(count / 1000).toFixed(count < 10000 ? 1 : 0)}k`;
}

export function formatDate(value: string | null | undefined): string {
  if (!value?.trim()) {
    return 'Not available';
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Not available'
    : date.toLocaleDateString();
}
