// Merge three arrays and place a new element between the second and third.

let arr1=[1,2];
let arr2=[3,4];
let arr3=[8,5,6,7,8,99,100,101];
let arr4=[...arr1,...arr2,111,...arr3];
console.log(arr4);