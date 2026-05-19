import { sortContentByDate } from './normalize';

export function sortByDate<T extends { data: { date?: Date; startDate?: Date } }>(items: T[]) {
  return [...items].sort((a, b) => {
    const ad = a.data.date ?? a.data.startDate ?? new Date(0);
    const bd = b.data.date ?? b.data.startDate ?? new Date(0);
    return bd.getTime() - ad.getTime();
  });
}

export { sortContentByDate };
