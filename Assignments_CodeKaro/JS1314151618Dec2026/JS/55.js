// 1. Shallow Copy
// Create an object with only primitive values (name, age, city). Make a copy using the spread operator and another using Object.assign.
// Change a value in each copy and check whether the original changes.

let obj1 = {
  name: "Madhu",
  age: 25,
  city: "Pune",
};

let obj1Copy = { ...obj1, city: "Mumbai" };

console.log(obj1Copy);

// Put the override object LAST so it overwrites obj1.age
let newCopy = Object.assign({}, obj1, { age: 30 });

console.log(newCopy);

console.log(obj1);
