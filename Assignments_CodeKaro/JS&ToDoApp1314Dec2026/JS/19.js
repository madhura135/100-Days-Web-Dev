// Does concat() change the original arrays? Prove it.


let a =[1,2,3,4];
let b =[5,6,7,8];
let c =[9,10,11,12];

let mixed = a.concat(b, c);
console.log(mixed); // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
console.log(a);// concate does not mutate original array