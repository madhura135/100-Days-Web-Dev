// Immutable update: Without using any mutating method, write functions that add, remove and update items in an array.

//to add in any array i can give either [index+1] or say update at value 
//[index+1] values to be assigned to [index-1] this ay i can simulate that value has been removed
//i can directly give index number and update value

// let arrayNum = ['h', 'l', 'i', 'd']; // length = 4
// let newVal1 = 'P';
// let newVal2 = 'M';


// let randomIndex = Math.floor(Math.random() * arrayNum.length);

// // 1. ADD: Places newVal1 at the next available slot (arrayNum.length)
// function toAdd() {
//     arrayNum[arrayNum.length] = newVal1;
//     console.log('Updated array after add function is:', arrayNum);
// }
// toAdd(); // ['h', 'l', 'i', 'd', 'P']

// // 2. REMOVE: Shifts elements left starting from randomIndex, then trims the duplicate end
// function toRemove() {
//     console.log('Random index to remove is:', randomIndex);

//     for (let j = randomIndex; j < arrayNum.length - 1; j++) {
//         arrayNum[j] = arrayNum[j + 1]; // Pull next element left
//     }

//     // Shorten the array length by 1 to drop the duplicated last item
//     arrayNum.length = arrayNum.length - 1;

//     console.log('Updated array after remove function is:', arrayNum);
// }
// toRemove();

// // 3. UPDATE: Replaces the item at randomIndex with newVal2
// function toUpdate() {
//     // Re-roll randomIndex in case the previous one was at the very end
//     let updateIndex = Math.floor(Math.random() * arrayNum.length);
//     console.log('Random index to update is:', updateIndex);

//     arrayNum[updateIndex] = newVal2;
//     console.log('Array after update function is:', arrayNum);
// }
// toUpdate();


//*****************************************************************************************************************************/
//****************************************************************************************************************************/
//**************************************************CORRECT Solution***********************************************************/
// Original array (never gets modified)
const originalArray = ['h', 'l', 'i', 'd'];

// ---------------------------------------------------------
// 1. ADD IMMUTABLY
// ---------------------------------------------------------
function addItem(arr, newItem) {
    // The spread operator (...) unpacks all items from 'arr' into a brand-new array [],
    // and places 'newItem' at the very end.
    return [...arr, newItem];
}

// ---------------------------------------------------------
// 2. REMOVE IMMUTABLY
// ---------------------------------------------------------
function removeItem(arr, indexToRemove) {
    // .filter() loops through every item and creates a NEW array.
    // The '_' means we don't care about the item's value, only its 'index'.
    // It keeps every item whose index does NOT (!==) match 'indexToRemove'.
    return arr.filter((_, index) => index !== indexToRemove);
}

// ---------------------------------------------------------
// 3. UPDATE IMMUTABLY
// ---------------------------------------------------------
function updateItem(arr, indexToUpdate, newValue) {
    // .map() loops through every item and returns a NEW array of the exact same length.
    // Ternary operator check:
    // If current 'index' matches 'indexToUpdate', put 'newValue' in that spot.
    // Otherwise, keep the existing 'item' as it is.
    return arr.map((item, index) => (index === indexToUpdate ? newValue : item));
}

// ---------------------------------------------------------
// TESTING THE FUNCTIONS
// ---------------------------------------------------------
const addedArray = addItem(originalArray, 'P');
console.log('After Add:   ', addedArray);    // ['h', 'l', 'i', 'd', 'P']

const removedArray = removeItem(originalArray, 1);
console.log('After Remove:', removedArray);  // ['h', 'i', 'd']

const updatedArray = updateItem(originalArray, 2, 'M');
console.log('After Update:', updatedArray);  // ['h', 'l', 'M', 'd']

// Proof of immutability: the original array is still identical to how it started
console.log('Original:    ', originalArray); // ['h', 'l', 'i', 'd']
