// Push three elements in a single call. Then check whether the original array changed.

let eleArray =['school','tiffin','friends'];
let lengthArr=eleArray.push('teacher','students','classroom');
console.log("Length of the array after push: "+lengthArr);
console.log("Array after push: "+eleArray);