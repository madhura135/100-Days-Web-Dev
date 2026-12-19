// Do the same with an object: pull out name from { name, age, city } and collect the remaining properties into rest.

let studentInfo = {
  name: "Aman",
  age: 25,
  email: "aman@gmail.com",
  location: { city: "Mumbai", pincode: 444009 },
};
let {name,...otherDetails}=studentInfo;
console.log(`Name: ${name}, OtherDetails are:`, otherDetails);
