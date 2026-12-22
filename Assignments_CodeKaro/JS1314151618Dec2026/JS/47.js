// Update only one property of an object without mutating the original, 
// e.g. change age in { name: "Asha", age: 25 } to 26, using spread

let user={ name: "Asha", age: 25 };
let userAge={...user,age:26};
console.log(userAge);
console.log(user);