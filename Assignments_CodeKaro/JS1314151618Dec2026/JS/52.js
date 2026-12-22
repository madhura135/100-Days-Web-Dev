// Profile merge: 
// Given a basicInfo object and a contactInfo object, 
// merge them with spread, then destructure name, email and rename phone to mobile.

const basicInfo={
    name:'Madhura',
    age:26,
    ed:'graduate',
}

const contactInfo={
    name:'Madhura',
    email:'madhurabelsare62@gmail.com',
    phone:726287279979,
}

let mergeInfo={...basicInfo,...contactInfo};
console.log(mergeInfo);

let {name,email,phone:mobile}=mergeInfo;

console.log(mobile);