// What does arr.slice() with no arguments return? Is it the same array or a copy? Prove it using ===.
let arr =[1,2,3,4,5,6];
let emptSlice = arr.slice();

console.log(emptSlice); // [1, 2, 3, 4, 5]

if (emptSlice === arr) {
    console.log("Yes, it is the exact same array!");
} else {
    console.log("No, it is a separate copy!"); 
}
