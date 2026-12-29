// Assign an object to a new variable with = (no copying) and compare it with a spread copy.
// Use === on both to see the difference between copying a reference and creating a new object.

const obj1 = {
  name: "Madhu",
  DOB: 13,
  Month: "May",
  Year: 2000,
  Address: {
    city: "Pune",
    Pincode: 444907,
  },
};
let var1 = obj1;

let var2 = { ...obj1 };

if (var1 == var2) {
  console.log("Same");
} else {
  console.log("not same");
}

// both pointing towards different locations
//var1===obj1--->true	Both point to the original object's memory address.
//var2===obj1 false	var2 is a new object in a different memory location, as it is created by sprad operator and it is a shallow copy
//var1.Address === var2.Address	true	Spread creates a shallow copy, so nested objects still share the same reference.
