// Add an element to the start and another to the end of an existing array without using push or unshift.

let arr1 =[1,2];
arr1 = [0, ...arr1, 100];

console.log(arr1); 
// Output: [0, 1, 2, 100]
