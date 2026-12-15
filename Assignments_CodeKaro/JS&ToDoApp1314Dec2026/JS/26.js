// 8. Give country a default value of "India" when it doesn't exist on the object.

const user = { name: "Asha", age: 25, city: "Pune" };
let { name, country = "INDIA" } = user;
console.log(country, name);
