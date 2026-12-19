// 9. Given a nested object { id: 1, address: { city: "Pune", pin: 411001 } }, extract city directly in one destructuring statement.

const obj1= { id: 1, address: { city: "Pune", pin: 411001 } };
let {address:{city}}=obj1;
console.log(city);