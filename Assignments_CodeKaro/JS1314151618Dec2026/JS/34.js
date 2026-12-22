// Combine rest and spread: write a function that takes the first argument separately and collects 
// the remaining ones into an array, then returns a new array with a value inserted in the middle.


function insertInMiddle(first, ...others) {
  
 
  const mid = Math.floor(others.length / 2);
  
  // Split the remaining items into two halves
  const firstHalf = others.slice(0, mid);
  const secondHalf = others.slice(mid);

  // 2. Use spread (...) to build and return a new array with 'NEW' in the middle
  return [first, ...firstHalf, 'NEW', ...secondHalf];
}

const result = insertInMiddle('n1', 'n2', 'n3', 'n4');
console.log(result); 
// Output: ['n1', 'n2', 'NEW', 'n3', 'n4']


