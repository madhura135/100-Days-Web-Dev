// Create an object with a nested object (e.g. address). Make a shallow copy, change a nested property in the copy, and observe the original. 
// Explain in your own words why it changed.

let obj1={
    name:'Madhu',
    age:25,
    address:{
        city:'Pune',
        pincode:876554,
    }
}

let newObjCopy={...obj1}

