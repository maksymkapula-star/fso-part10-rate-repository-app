import formatCount from '../src/utils/formatCount';

describe('formatCount', () => {
  it('formats counts in thousands with one decimal', () => {
    expect(formatCount(8439)).toBe('8.4k');
    expect(formatCount(1000)).toBe('1k');
    expect(formatCount(999)).toBe('999');
    expect(formatCount(21553)).toBe('21.6k');
  });
});
