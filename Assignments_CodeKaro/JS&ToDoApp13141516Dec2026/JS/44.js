// Merge { name: "Ravi", age: 20 } and { age: 25, city: "Pune" }. Predict which age appears in the result, then verify.

let st1={ name: "Ravi", age: 20 };
let st2={ age: 25, city: "Pune" };
//last object age will appear
//here is the proof
let st1st2={...st1,...st2};
console.log(st1st2);