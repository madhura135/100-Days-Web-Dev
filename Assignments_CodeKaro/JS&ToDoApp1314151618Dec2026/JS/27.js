// 7. Extract age but rename the variable to userAge.

const user = { name: "Asha", age: 25, city: "Pune" };

let{name,age,userAge=age}=user;
console.log(userAge);
