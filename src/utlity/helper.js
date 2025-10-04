import { format, parseISO } from 'date-fns';
import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString) {
  if (!dateString) return;
  return format(parseISO(dateString), 'MMM d, yyyy');
}

export function formatCurrency(amount, country = 'Nigeria') {
  const isNigerian = country.toLowerCase() === 'nigeria';
  const currency = isNigerian ? 'NGN' : 'USD';
  const locale = isNigerian ? 'en-NG' : 'en-US';

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(amount);
}
