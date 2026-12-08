// =====================================================
// اليوم 1: أساسيات JavaScript
// اكتب الحل جوا كل دالة مكتوب فيها TODO
// بعدها شغّل: node check.js
// =====================================================

/**
 * 1) FizzBuzz
 * بترجّع:
 *   "FizzBuzz" إذا الرقم من مضاعفات 3 و 5 مع بعض
 *   "Fizz"     إذا من مضاعفات 3 بس
 *   "Buzz"     إذا من مضاعفات 5 بس
 *   والرقم نفسه (number) غير هيك
 *
 * مثال: fizzBuzz(9) => "Fizz" ، fizzBuzz(7) => 7
 */
function fizzBuzz(n) {
  if (n % 3 === 0 && n % 5 === 0) {
    return "FizzBuzz";
  }else if (n % 3 === 0) {
      return "Fizz";
    } else if (n % 5 === 0) {
      return "Buzz";
    } else {
      return n;
    } 
  }

/**
 * 2) printFizzBuzz
 * بتطبع نتيجة fizzBuzz لكل الأرقام من 1 لـ 100 (استخدم console.log)
 * استخدم دالة fizzBuzz اللي فوق
 */
function printFizzBuzz() {
  for (let i = 1; i <= 100; i++) {
    console.log(fizzBuzz(i));
  }
}

/**
 * 3) isPrime
 * بترجّع true إذا الرقم أولي، و false غير هيك
 * ملاحظة: الأرقام أقل من 2 مش أولية
 *
 * مثال: isPrime(7) => true ، isPrime(9) => false
 */
function isPrime(n) {
  if (n <= 1) {
    return false;
  }
  for(let i = 2;i<n;i++){
    if(n%i === 0){
      return false;
    }

  }
  return true;
}

/**
 * 4) reverseString
 * بتعكس النص. ممنوع تستخدم reverse()، استخدم حلقة
 *
 * مثال: reverseString("hello") => "olleh"
 */
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;

  // TODO 
}

/**
 * 5) countVowels
 * بتعد الأحرف الصوتية (a, e, i, o, u) بالنص، الكبيرة والصغيرة
 *
 * مثال: countVowels("Hello World") => 3
 */
function countVowels(str) {
  let voels=["a","e","i","o","u","A","E","I","O","U"];
  if(!str){
    return 0;
  } 
  let count=0;
  for(let i=0;i<str.length;i++){
    if(voels.includes(str[i])){
      count++;
    }
  // TODO
}

/**
 * 6) findLargest
 * بترجّع أكبر رقم بالمصفوفة. ممنوع تستخدم Math.max، استخدم حلقة
 * إذا المصفوفة فاضية بترجّع null
 *
 * مثال: findLargest([3, 9, 2]) => 9
 */
function findLargest(numbers) {
  findLargest=[4, 7, 1, 9, 3];
  if (numbers.length === 0) {
    return null;
  }
  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }
  return largest;

}
console.log(findLargest([4, 7, 1, 9, 3])); 
/**
 * 7) isPalindrome
 * بترجّع true إذا النص بينقرأ نفسه من الجهتين
 * تجاهل الأحرف الكبيرة والصغيرة والمسافات
 *
 * مثال: isPalindrome("Race car") => true ، isPalindrome("hello") => false
 */
function isPalindrome(str) {
  let original="";
 let reversed="";
 for(const i of str.toLowerCase()){
  if(i !== " "){
    reversed +=i;
  }
 
}
 reversed ===reverseString(original);
 return original === reversed;

}

/**
 * 8) gradeLetter
 * بتحوّل العلامة (0 - 100) لتقدير:
 *   90 وفوق => "A"
 *   80 - 89 => "B"
 *   70 - 79 => "C"
 *   60 - 69 => "D"
 *   أقل من 60 => "F"
 * إذا العلامة أقل من 0 أو أكبر من 100 بترجّع "Invalid"
 */
function gradeLetter(score) {
  if(score > 90 && score <= 100){
    return "A";
  }else if(score >= 80 && score <= 89){
    return "B";
  }else if(score >= 70 && score <= 79){
    return "C";
  }else if(score >= 60 && score <= 69){
    return "D";
  }else if(score < 60 && score >=0){
    return "F";
  }else{
    return "Invalid";
  }
}

// لا تعدّل على هاد الجزء
module.exports = {
  fizzBuzz,
  printFizzBuzz,
  isPrime,
  reverseString,
  countVowels,
  findLargest,
  isPalindrome,
  gradeLetter,
};
