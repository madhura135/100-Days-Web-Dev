//Combine all four methods: starting from [2, 3, 4], 
// use unshift, push, shift and pop in some order to end up with [1, 2, 3, 4, 5], then remove the 
//first and last again. Print the array after each step.

let arr=[2,3,4];
console.log(`OGArray: ${arr}`);
arr.push(5);
console.log(`Array after using push: ${arr}`);
arr.unshift(1);
console.log(`Array after unshift() ${arr}`);
arr.pop();
console.log(`Array after pop ${arr}`);
arr.shift();
console.log(`Array after shift ${arr}`);
