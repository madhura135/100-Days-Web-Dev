// Use array destructuring with the 
// rest syntax: from [1, 2, 3, 4, 5], capture first and put the rest into others.

let numbers=[1,2,3,4,5];
[firstNum,...OtherNumbers]=numbers;
console.log(OtherNumbers);