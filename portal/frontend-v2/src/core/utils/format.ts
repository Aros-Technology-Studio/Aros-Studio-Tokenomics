const dateTime = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'UTC',
});

export const formatDateTime = (iso: string) => `${dateTime.format(new Date(iso))} UTC`;

export const formatValuation = (amount: number, currency: string) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(
    amount,
  );

export const shortHash = (hash: string) => `${hash.slice(0, 10)}…${hash.slice(-6)}`;
