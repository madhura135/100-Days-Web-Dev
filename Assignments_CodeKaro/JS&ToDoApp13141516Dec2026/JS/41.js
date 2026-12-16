// Compare concat() and spread. Write the same merge both ways and list one difference or advantage you notice.

let arr1=[1,2,3];
let arr2=[4,5,6,7,8,9];
let arr3=[...arr1,...arr2];
let arr4=arr1.concat(arr2);
console.log(arr3);
console.log(arr4);