const {
  isPalindrome,
  countWords,
  truncate,
  reverseWords,
  memoize
} = require('./src/functions');

console.log('isPalindrome:', isPalindrome('A man, a plan, a canal: Panama!'));
console.log('countWords:', countWords('Hello hello world world world'));
console.log('truncate:', truncate('Hello world', 8));
console.log('reverseWords:', reverseWords('I love JavaScript'));

const memoizedSum = memoize((a, b) => {
  console.log('Calculating...');
  return a + b;
});

console.log(memoizedSum(2, 3));
console.log(memoizedSum(2, 3));