// Given let a = [1, 2], push the whole array [3, 4] into it as one element.
// What does the result look like, and why is it not [1, 2, 3, 4]?

let a = [1, 2];
let b = [3, 4];
let newArr = a.push([3, 4]);
console.log(a); //bcz while pushing it is assuming it as one single element
