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

// Copy both levels
const copyObj = {
  ...obj1,
  Address: { ...obj1.Address },
};

// Change nested values in the copy
copyObj.Address.city = "Delhi";
copyObj.Address.Pincode = 444908;

// Verify
console.log(obj1.Address.city, obj1.Address.Pincode);       // Pune 444907
console.log(copyObj.Address.city, copyObj.Address.Pincode); // Delhi 444908
console.log(obj1.Address === copyObj.Address);              // false