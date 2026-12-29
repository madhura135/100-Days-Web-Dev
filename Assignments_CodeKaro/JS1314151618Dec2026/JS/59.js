// Fix the shallow copy problem manually, without JSON or structuredClone: 
// copy a two-level object by spreading the outer object and the nested object separately. 
// Verify that changing the nested value no longer affects the original.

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

