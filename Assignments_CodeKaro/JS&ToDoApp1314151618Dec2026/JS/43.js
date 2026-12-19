
// Merge { a: 1, b: 2 } and { c: 3, d: 4 } into one object.

let m1={ a: 1, b: 2 };
let m2={ c: 3, d: 4 };
let m1m2={...m1,...m2};
console.log(m1m2);