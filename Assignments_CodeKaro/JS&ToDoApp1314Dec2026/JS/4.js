// Simulate a ticket counter: use push() to add customers and shift() to serve them. Process 5 customers in order.

let arr = [];

function addCust() {
  for (let i = 1; i <= 5; i++) {
    arr.push(i);
    console.log(`Added to line: Customer ${i}`);
  }
}

function serveCust() {
  while (arr.length > 0) {
    let servedPerson = arr.shift();
    console.log(`Served: Customer ${servedPerson}`);
  }
}

addCust();
serveCust();

