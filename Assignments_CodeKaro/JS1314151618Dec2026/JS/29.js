// 10. Write a function that takes an object parameter and 
// destructures it right in the parameter list, e.g. function greet({ name, age }).

function greet({ name, age }) {
  console.log(`Hii!! ${name}, you are ${age} years old.`);
}

// Pass a valid object with key-value pairs
greet({ name: "Madhura", age: 25 }); // Output: Hii!! Madhura, you are 25 years old.
