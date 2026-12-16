// Confirm that slice() does not mutate the original array

let arrNum=[1,2,3,4,5];

let slicedArr=arrNum.slice(2,4);
console.log(slicedArr);
console.log("OG array: "+arrNum);