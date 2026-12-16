// Write a loop that keeps calling shift() until the array is empty, printing each element.

let arr=[1,2,3,4,5,6,7,8,9,10];

while(arr.length>0){
    let removed=arr.shift();
    console.log(`Removed element is : ${removed}`);
}