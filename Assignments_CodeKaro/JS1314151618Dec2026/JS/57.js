// Assign an object to a new variable with = (no copying) and compare it with a spread copy. 
// Use === on both to see the difference between copying a reference and creating a new object.



let obj1={
    name:'Madhu',
    DOB:13,
    Month:'May',
    Year:2000,
    Address:{
        city:'Pune',
        Pincode:444907,
    }
}
let var1=obj1;

let var2=...obj1;

