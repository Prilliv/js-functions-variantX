# js-functions-variant1

Набір утилітних функцій для роботи з рядками на JavaScript.

## Функції

### 1. isPalindrome(str)
Перевіряє, чи є рядок паліндромом.
Ігнорує:
- пробіли
- регістр
- розділові знаки

#### Приклад:
```js
isPalindrome('A man, a plan, a canal: Panama!'); // true
isPalindrome('JavaScript'); // false

##### 2. countWords(str)

Повертає:

загальну кількість слів

кількість унікальних слів

найчастіше слово

частоту кожного слова

Приклад:
countWords('Hello hello world world world');
/*
{
  totalWords: 5,
  uniqueWords: 2,
  mostFrequentWord: 'world',
  frequency: {
    hello: 2,
    world: 3
  }
}
*/
3. truncate(str, max, suffix = '...')

Обрізає рядок до заданої довжини та додає суфікс.

Приклад:
truncate('Hello world', 8); // 'Hello...'
truncate('JavaScript', 8, '..'); // 'JavaSc..'
4. reverseWords(str)

Перевертає порядок слів у реченні.

Приклад:
reverseWords('I love JavaScript'); // 'JavaScript love I'
reverseWords('  Hello   world  '); // 'world Hello'
5. memoize(fn)

Кешує результати виклику функції за її аргументами.

Приклад:
const slowSum = (a, b) => {
  console.log('Обчислення...');
  return a + b;
};

const memoizedSum = memoize(slowSum);

memoizedSum(2, 3); // Обчислення... 5
memoizedSum(2, 3); // 5 (з кешу)
Встановлення
npm install
Запуск тестів
npm test
Edge cases

isPalindrome('') -> true

countWords('') -> порожня статистика

truncate(str, 0) -> ''

truncate(str, -1) -> помилка

reverseWords() коректно працює з зайвими пробілами

memoize() викидає помилку, якщо передано не функцію

Технології

JavaScript (Node.js)

Jest


---

## 6. Як створити репозиторій

Назва репозиторію:
```bash
js-functions-variant1