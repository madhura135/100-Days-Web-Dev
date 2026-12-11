// Write a function isPalindrome(arr) that uses pop() to compare elements from the end with elements from the start.

let givenArr =[1,2,1];

function isPalindrome(arr) {
  let copyArr = [...arr]; // Copy the array so we don't destroy the original
  let reversedArr = [];

  // Run while copyArr still has elements
  while (copyArr.length > 0) {
    let lastItem = copyArr.pop();
    reversedArr.push(lastItem);
  }

  // Compare original array with reversed array
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== reversedArr[i]) {
      return false; // Stop immediately if any pair doesn't match
    }
  }

  return true; // All elements matched
}

console.log(isPalindrome(givenArr)); // Output: true


