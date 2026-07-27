import { calculateAge, formatDisplayDate, todayAsIsoDate } from './date.util';

describe('date.util', () => {
  describe('formatDisplayDate', () => {
    it('should format an ISO date as dd/mm/yyyy', () => {
      expect(formatDisplayDate('1996-06-15')).toBe('15/06/1996');
    });

    it('should return an empty string for an invalid value', () => {
      expect(formatDisplayDate('')).toBe('');
      expect(formatDisplayDate('15/06/1996')).toBe('');
    });
  });

  describe('calculateAge', () => {
    it('should use current year minus birth year', () => {
      expect(calculateAge('1996-06-15', new Date(2026, 0, 1))).toBe(30);
      expect(calculateAge('1996-12-31', new Date(2026, 11, 31))).toBe(30);
    });

    it('should return null for an invalid date', () => {
      expect(calculateAge('')).toBeNull();
      expect(calculateAge('1996-6-15')).toBeNull();
    });

    it('should return null when the birth year is in the future', () => {
      expect(calculateAge('2030-01-01', new Date(2026, 0, 1))).toBeNull();
    });
  });

  describe('todayAsIsoDate', () => {
    it('should format the given date as yyyy-MM-dd', () => {
      expect(todayAsIsoDate(new Date(2026, 6, 5))).toBe('2026-07-05');
    });
  });
});
