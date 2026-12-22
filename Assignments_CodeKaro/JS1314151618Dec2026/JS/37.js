// 9. Concatenating Arrays with Spread
// Merge [1, 2] and [3, 4] into one array using spread.

let arr1=[1,2];
let arr2=[3,4];
let arr3=[...arr1,...arr2];
console.log(arr3);