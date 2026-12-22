// Task queue: Implement a to-do queue using push, shift, unshift and slice to show only the next 3 tasks

const queueTask=['Learn JS','Learn React','Learn DSA'];

queueTask.push('Complete time and space complexity');

console.log(`new to do list: `+queueTask);

queueTask.shift('Check insurance documents');
console.log(`After shifting ${queueTask}`);

queueTask.unshift('Dish wash');
console.log(`After unshifting ${queueTask}`);

console.log(queueTask.slice(1,4));


