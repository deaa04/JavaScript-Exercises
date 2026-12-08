// =====================================================
// ملف فحص الحلول - لا تعدّل على هاد الملف
// التشغيل: node check.js
// =====================================================

const solutions = require("./basics");

const tests = [
  ["fizzBuzz(3)", () => solutions.fizzBuzz(3), "Fizz"],
  ["fizzBuzz(5)", () => solutions.fizzBuzz(5), "Buzz"],
  ["fizzBuzz(15)", () => solutions.fizzBuzz(15), "FizzBuzz"],
  ["fizzBuzz(7)", () => solutions.fizzBuzz(7), 7],

  ["isPrime(2)", () => solutions.isPrime(2), true],
  ["isPrime(7)", () => solutions.isPrime(7), true],
  ["isPrime(9)", () => solutions.isPrime(9), false],
  ["isPrime(1)", () => solutions.isPrime(1), false],
  ["isPrime(97)", () => solutions.isPrime(97), true],

  ['reverseString("hello")', () => solutions.reverseString("hello"), "olleh"],
  ['reverseString("")', () => solutions.reverseString(""), ""],

  ['countVowels("Hello World")', () => solutions.countVowels("Hello World"), 3],
  ['countVowels("AEIOU")', () => solutions.countVowels("AEIOU"), 5],
  ['countVowels("xyz")', () => solutions.countVowels("xyz"), 0],

  ["findLargest([3, 9, 2])", () => solutions.findLargest([3, 9, 2]), 9],
  ["findLargest([-5, -2, -9])", () => solutions.findLargest([-5, -2, -9]), -2],
  ["findLargest([])", () => solutions.findLargest([]), null],

  ['isPalindrome("Race car")', () => solutions.isPalindrome("Race car"), true],
  ['isPalindrome("hello")', () => solutions.isPalindrome("hello"), false],
  ['isPalindrome("madam")', () => solutions.isPalindrome("madam"), true],

  ["gradeLetter(95)", () => solutions.gradeLetter(95), "A"],
  ["gradeLetter(80)", () => solutions.gradeLetter(80), "B"],
  ["gradeLetter(79)", () => solutions.gradeLetter(79), "C"],
  ["gradeLetter(60)", () => solutions.gradeLetter(60), "D"],
  ["gradeLetter(30)", () => solutions.gradeLetter(30), "F"],
  ["gradeLetter(120)", () => solutions.gradeLetter(120), "Invalid"],
  ["gradeLetter(-1)", () => solutions.gradeLetter(-1), "Invalid"],
];

let passed = 0;

for (const [name, run, expected] of tests) {
  try {
    const actual = run();
    if (actual === expected) {
      passed++;
      console.log(`✅ ${name}`);
    } else {
      console.log(
        `❌ ${name}  -> expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`
      );
    }
  } catch (err) {
    console.log(`❌ ${name}  -> error: ${err.message}`);
  }
}

console.log("\n-----------------------------");
console.log(`النتيجة: ${passed} / ${tests.length}`);
if (passed === tests.length) {
  console.log("🎉 ممتاز! كل الاختبارات نجحت. لا تنسى تشغّل printFizzBuzz وتتأكد من الطباعة.");
}
