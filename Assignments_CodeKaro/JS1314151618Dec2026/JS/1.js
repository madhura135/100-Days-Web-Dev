// Given a queue ["Ravi", "Sneha", "Amit"], remove the first person and print who was served and who is still waiting.

let queue = ["Ravi", "Sneha", "Amit"];

// Remove the first person and store their name
let servedPerson = queue.shift();

console.log(`Served: ${servedPerson}`);
console.log(`Still waiting: ${queue.join(", ")}`);

