import { sortReservations } from '../src/presentation/hooks/useReservationLogSort';

const log = [
  { id: '1', userName: 'José', apartment: '2-10-A', date: '2026-10-01', startTime: '09:00' },
  { id: '2', userName: 'Ana', apartment: '2-9-B', date: '2026-10-03', startTime: '18:30' },
  { id: '3', userName: 'bruno', apartment: '1-1-A', date: '2026-10-03', startTime: '08:00' },
  { id: '4', userName: 'Ana', apartment: '2-9-B', date: '2026-10-05', startTime: '10:00' },
];
const ids = (list) => list.map((r) => r.id);

describe('sortReservations', () => {
  test('date: most recent first by default, start time breaks ties', () => {
    expect(ids(sortReservations(log, 'date'))).toEqual(['4', '2', '3', '1']);
    expect(ids(sortReservations(log, 'date', 'asc'))).toEqual(['1', '3', '2', '4']);
  });
  test('name: case-insensitive, most recent first within the same person', () => {
    expect(ids(sortReservations(log, 'userName'))).toEqual(['4', '2', '3', '1']);
    expect(ids(sortReservations(log, 'userName', 'desc'))).toEqual(['1', '3', '4', '2']);
  });
  test('apartment: numeric order (2-9 before 2-10)', () => {
    expect(ids(sortReservations(log, 'apartment'))).toEqual(['3', '4', '2', '1']);
  });
  test('missing values do not break it and the input is not mutated', () => {
    const withGaps = [{ id: 'a' }, ...log];
    const copy = [...withGaps];
    expect(sortReservations(withGaps, 'userName')).toHaveLength(5);
    expect(withGaps).toEqual(copy);
  });
});
