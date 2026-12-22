
// Question: What happens if you spread an object with a nested object inside it and then modify the nested value in the copy?
// Does the original change? (This is the shallow vs. deep copy question.)

// Answer: YES, the original DOES change! 
// The spread operator (...) only creates a SHALLOW copy. Top-level properties are duplicated, 
// but nested objects (like 'address') are still shared by reference. 
// To prevent the original from changing, you would need a DEEP copy (e.g., structuredClone(obj1)).

let obj1 = {
    name: 'Madhu',
    age: 25,
    address: {
        city: 'Pune',
        pincode: 411001,
    },
};

// 1. Create a shallow copy using the spread operator
let copyObj = { ...obj1 };

// 2. Modify the nested property inside the copy
copyObj.address.city = 'Mumbai';

// 3. Check both objects
console.log(obj1.address.city);    // Output: 'Mumbai' (Original changed!)
console.log(copyObj.address.city); // Output: 'Mumbai'
