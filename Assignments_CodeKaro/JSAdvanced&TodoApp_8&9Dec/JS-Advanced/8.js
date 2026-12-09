// Write a function that removes the last 3 elements of any array using a loop and pop().

let arr=[2,5,1,44,22,60];
function pop3Arr(arr){

    for(let i=0;i<3;i++){
    arr.pop(i);
}
console.log(arr);

}

pop3Arr(arr);
