const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function formatDisplayDate(isoDate: string): string {
  if (!ISO_DATE_PATTERN.test(isoDate)) {
    return '';
  }

  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

export function calculateAge(isoDate: string, today: Date = new Date()): number | null {
  if (!ISO_DATE_PATTERN.test(isoDate)) {
    return null;
  }

  const birthYear = Number(isoDate.slice(0, 4));
  const age = today.getFullYear() - birthYear;

  return age < 0 ? null : age;
}

export function todayAsIsoDate(today: Date = new Date()): string {
  const year = `${today.getFullYear()}`.padStart(4, '0');
  const month = `${today.getMonth() + 1}`.padStart(2, '0');
  const day = `${today.getDate()}`.padStart(2, '0');

  return `${year}-${month}-${day}`;
}
