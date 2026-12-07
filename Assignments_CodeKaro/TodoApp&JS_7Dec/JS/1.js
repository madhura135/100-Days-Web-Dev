// 1. Reverse Number
// Write a JavaScript function that reverses a number.
// Example x = 32243;
// Expected Output : 34223


function reverseNum(num) {
  let result = 0;

  while (num > 0) {
    const digit = num % 10;
    result = result * 10 + digit;
    num = (num - digit) / 10;
  }

  return result;
}

console.log(reverseNum(443));   // 344
console.log(reverseNum(5569));  // 9655
console.log(reverseNum(9823));  // 3289
console.log(reverseNum(4561));  // 1654
