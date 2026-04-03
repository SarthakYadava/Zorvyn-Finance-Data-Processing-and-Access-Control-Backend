export function formatCurrency(value: number, options?: { signed?: boolean }) {
  const abs = Math.abs(value);
  const prefix = options?.signed ? (value >= 0 ? '+Rs. ' : '-Rs. ') : 'Rs. ';
  return `${prefix}${abs.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
  })}`;
}

export function formatCompactCurrency(value: number) {
  const abs = Math.abs(value);

  if (abs >= 100000) {
    return `Rs. ${(abs / 100000).toFixed(1)}L`;
  }

  if (abs >= 1000) {
    return `Rs. ${(abs / 1000).toFixed(0)}K`;
  }

  return `Rs. ${abs}`;
}

export function formatDate(value: string | Date) {
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
