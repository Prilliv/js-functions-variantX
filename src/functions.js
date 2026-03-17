function normalizeForPalindrome(str) {
  return String(str)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '');
}

function isPalindrome(str) {
  const normalized = normalizeForPalindrome(str);

  if (normalized.length === 0) {
    return true;
  }

  return normalized === normalized.split('').reverse().join('');
}

function countWords(str) {
  const words = String(str)
    .toLowerCase()
    .match(/\p{L}+(?:['’-]\p{L}+)*|\p{N}+/gu) || [];

  const frequency = {};

  for (const word of words) {
    frequency[word] = (frequency[word] || 0) + 1;
  }

  let mostFrequentWord = null;
  let maxCount = 0;

  for (const word in frequency) {
    if (frequency[word] > maxCount) {
      maxCount = frequency[word];
      mostFrequentWord = word;
    }
  }

  return {
    totalWords: words.length,
    uniqueWords: Object.keys(frequency).length,
    mostFrequentWord,
    frequency
  };
}

function truncate(str, max, suffix = '...') {
  const input = String(str);

  if (!Number.isInteger(max) || max < 0) {
    throw new Error('max must be a non-negative integer');
  }

  if (input.length <= max) {
    return input;
  }

  if (max === 0) {
    return '';
  }

  if (suffix.length >= max) {
    return suffix.slice(0, max);
  }

  return input.slice(0, max - suffix.length) + suffix;
}

function reverseWords(str) {
  return String(str)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .reverse()
    .join(' ');
}

function memoize(fn) {
  if (typeof fn !== 'function') {
    throw new Error('Argument must be a function');
  }

  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

module.exports = {
  isPalindrome,
  countWords,
  truncate,
  reverseWords,
  memoize
};