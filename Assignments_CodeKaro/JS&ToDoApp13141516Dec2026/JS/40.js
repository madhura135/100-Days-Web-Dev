// Remove duplicates after merging two arrays (hint: think about Set together with spread).

let arr1=[1,2,3];
let arr2=[3,4,4,5];
let uniqueValues=[...new Set([...arr1,...arr2])];
console.log(uniqueValues);

