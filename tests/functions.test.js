const {
  isPalindrome,
  countWords,
  truncate,
  reverseWords,
  memoize
} = require('../src/functions');

describe('isPalindrome', () => {
  test('returns true for palindrome phrase', () => {
    expect(isPalindrome('A man, a plan, a canal: Panama!')).toBe(true);
  });

  test('returns true ignoring case and spaces', () => {
    expect(isPalindrome('Race car')).toBe(true);
  });

  test('returns false for non-palindrome', () => {
    expect(isPalindrome('JavaScript')).toBe(false);
  });

  test('returns true for empty string', () => {
    expect(isPalindrome('')).toBe(true);
  });
});

describe('countWords', () => {
  test('counts total, unique, and most frequent word', () => {
    const result = countWords('Hello hello world world world');

    expect(result.totalWords).toBe(5);
    expect(result.uniqueWords).toBe(2);
    expect(result.mostFrequentWord).toBe('world');
    expect(result.frequency.world).toBe(3);
  });

  test('returns zeros for empty string', () => {
    const result = countWords('');

    expect(result.totalWords).toBe(0);
    expect(result.uniqueWords).toBe(0);
    expect(result.mostFrequentWord).toBe(null);
    expect(result.frequency).toEqual({});
  });
});

describe('truncate', () => {
  test('truncates long string with default suffix', () => {
    expect(truncate('Hello world', 8)).toBe('Hello...');
  });

  test('returns original string if shorter than max', () => {
    expect(truncate('Hello', 10)).toBe('Hello');
  });

  test('works with custom suffix', () => {
    expect(truncate('JavaScript', 8, '..')).toBe('JavaSc..');
  });

  test('returns empty string for max = 0', () => {
    expect(truncate('Hello', 0)).toBe('');
  });

  test('throws error for invalid max', () => {
    expect(() => truncate('Hello', -1)).toThrow();
  });
});

describe('reverseWords', () => {
  test('reverses words in sentence', () => {
    expect(reverseWords('I love JavaScript')).toBe('JavaScript love I');
  });

  test('handles extra spaces', () => {
    expect(reverseWords('  Hello   world  ')).toBe('world Hello');
  });

  test('returns single word unchanged', () => {
    expect(reverseWords('Hello')).toBe('Hello');
  });
});

describe('memoize', () => {
  test('caches function results', () => {
    let calls = 0;

    const sum = memoize((a, b) => {
      calls++;
      return a + b;
    });

    expect(sum(2, 3)).toBe(5);
    expect(sum(2, 3)).toBe(5);
    expect(sum(2, 3)).toBe(5);
    expect(calls).toBe(1);
  });

  test('separates cache by arguments', () => {
    let calls = 0;

    const multiply = memoize((a, b) => {
      calls++;
      return a * b;
    });

    expect(multiply(2, 3)).toBe(6);
    expect(multiply(3, 2)).toBe(6);
    expect(calls).toBe(2);
  });

  test('throws if argument is not a function', () => {
    expect(() => memoize(123)).toThrow();
  });
});