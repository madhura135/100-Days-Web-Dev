// Use ... to copy [1, 2, 3] into a new array. Then modify the copy and confirm the original is untouched.

let arr1=[1,2,3];
let copyArr=[...arr1];
console.log(`Copy of array is: ${copyArr} and OG array is ${arr1}`);
copyArr[0]=77;
console.log(`AFTER : Copy of array is: ${copyArr} and OG array is ${arr1}`);