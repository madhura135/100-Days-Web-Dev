// Create an updated copy of a list with one item appended, 
// without mutating the original. This is a common pattern in React state updates.

let arr1=[1,2,3,4,5];
let copyArr=[1,...arr1];
console.log(`OG array: ${arr1}`);
console.log(`CopyArray is : ${copyArr}`);