import { formatCount } from '../src/shared/utils/format';

test('switches to millions before rounding would display 1000k', () => {
  expect(formatCount(999_499)).toBe('999k');
  expect(formatCount(999_500)).toBe('1.0m');
  expect(formatCount(1_000_000)).toBe('1.0m');
  expect(formatCount(9_949_999)).toBe('9.9m');
  expect(formatCount(9_950_000)).toBe('10m');
  expect(formatCount(10_000_000)).toBe('10m');
});
