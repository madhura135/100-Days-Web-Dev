// Swap the order of the two objects in the merge and 
// observe whether the result changes. State the rule you discover about which key wins.

let st1={ name: "Ravi", age: 20 };
let st2={ age: 25, city: "Pune" ,name:'Madhu'};
//last object age and name will appear bcz last object is at end while merge
//here is the proof
let st1st2={...st1,...st2};
console.log(st1st2);
let st3={...st2,...st1};
console.log(st3);