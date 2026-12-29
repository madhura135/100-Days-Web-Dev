// 1. Create an array of objects
const originalArr = [
  { name: "Madhu", city: "Pune" },
  { name: "Sarika", city: "Mumbai" }
];

// 2. Make a shallow copy of the array
const shallowCopy = [...originalArr];

// 3. Change one object's property through the copy
shallowCopy[0].city = "Delhi";
console.log("Original after modifying property:", originalArr);
// Output: [{ name: "Madhu", city: "Delhi" }, { name: "Sarika", city: "Mumbai" }]

// 4. Push a new item into the copy
shallowCopy.push({ name: "Sara", city: "Nagpur" });
console.log("Original after push:", originalArr);
// Output: Still has only 2 items!
console.log("Copy after push:", shallowCopy);
// Output: Has 3 items.
