// Swap the values of two variables a and b using only destructuring (no temp variable).

let arr1=[1,2];
let [a,b]=arr1;
console.log(`BEFORE:  Value of a ${a} and Value of b ${b}`);
[b,a]=arr1;
console.log(`AFTER:  Value of a ${a} and Value of b ${b}`);