// Simulate a stack: push 5 items, then pop them one by one, printing each as it comes out. In what order do they appear?
// -->it appeared in reverse order

let emptyStack = [1];
let newLength=emptyStack.push(2, 3, 4, 5, 6);
console.log("Stack after Push: ",emptyStack); 
console.log("New length of stack after push: "+newLength);

function pop1FrmStack() {
  for (let i =1; i <= newLength; i++) {
    console.log(emptyStack.pop());
  }
}
pop1FrmStack();
