import { useMemo, useState } from 'react';

export const LOG_SORT_OPTIONS = [
  { key: 'date', label: 'Fecha' },
  { key: 'userName', label: 'Nombre' },
  { key: 'apartment', label: 'Vivienda' },
];

const compareText = (a, b) =>
  (a || '').localeCompare(b || '', 'es', { numeric: true, sensitivity: 'base' });

// Dates are YYYY-MM-DD and times HH:MM, so text order is chronological
const compareDate = (a, b) => compareText(a.date, b.date) || compareText(a.startTime, b.startTime);

// Ascending comparators; the direction is applied in sortReservations
const COMPARATORS = {
  date: compareDate,
  userName: (a, b) => compareText(a.userName, b.userName),
  apartment: (a, b) => compareText(a.apartment, b.apartment),
};

// First tap on a sort option: most recent date first, A→Z for the rest
export const DEFAULT_LOG_SORT_DIRECTION = { date: 'desc', userName: 'asc', apartment: 'asc' };

/** Pure helper (testable). Ties always show the most recent reservation first. */
export function sortReservations(reservations, sortBy, direction = DEFAULT_LOG_SORT_DIRECTION[sortBy] ?? 'asc') {
  const compare = COMPARATORS[sortBy] ?? compareDate;
  const sign = direction === 'desc' ? -1 : 1;
  return [...reservations].sort((a, b) => sign * compare(a, b) || compareDate(b, a));
}

/**
 * Sort state for Admin → Registros.
 * Tapping the active sort option again reverses the order.
 */
export function useReservationLogSort(reservations) {
  const [sortBy, setSortByState] = useState('date');
  const [sortDirection, setSortDirection] = useState(DEFAULT_LOG_SORT_DIRECTION.date);

  const setSortBy = (key) => {
    if (key === sortBy) {
      setSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortByState(key);
      setSortDirection(DEFAULT_LOG_SORT_DIRECTION[key] ?? 'asc');
    }
  };

  const sortedReservations = useMemo(
    () => sortReservations(reservations, sortBy, sortDirection),
    [reservations, sortBy, sortDirection],
  );

  return { sortBy, sortDirection, setSortBy, sortedReservations };
}
