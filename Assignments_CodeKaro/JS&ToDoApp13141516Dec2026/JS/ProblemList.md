3. shift()
Given a queue ["Ravi", "Sneha", "Amit"], remove the first person and print who was served and who is still waiting.
What does shift() return on an empty array?
Write a loop that keeps calling shift() until the array is empty, printing each element.
Simulate a ticket counter: use push() to add customers and shift() to serve them. Process 5 customers in order.
Predict the output before running: let arr = [1,2,3]; arr.shift(); arr.shift(); console.log(arr, arr.length);


4. unshift()
Add "Monday" to the beginning of ["Tuesday", "Wednesday"].
Add three elements to the beginning in one unshift() call. In what order do they appear?
Check what unshift() returns. Is it the new array or something else?
Combine all four methods: starting from [2, 3, 4], use unshift, push, shift and pop in some order to end up with [1, 2, 3, 4, 5], then remove the first and last again. Print the array after each step.
Explain, in your own words, why shift() and unshift() are generally slower than push() and pop() on large arrays.


5. slice(start, end)
Given [10, 20, 30, 40, 50, 60], get [30, 40, 50] using slice().
Get the first 3 elements. Then get the last 2 elements using a negative index.
What does arr.slice() with no arguments return? Is it the same array or a copy? Prove it using ===.
Predict the output: [1,2,3,4,5].slice(1, 1), [1,2,3,4,5].slice(2), [1,2,3,4,5].slice(-3, -1).
Write a function paginate(items, pageNumber, pageSize) that returns the items for a given page using slice().
Confirm that slice() does not mutate the original array.


6. concat()
Join [1, 2, 3] and [4, 5, 6] using concat().
Concatenate three arrays in a single call.
Does concat() change the original arrays? Prove it.
What happens if you concat an array with a plain value, like [1, 2].concat(3)? What about [1, 2].concat([3, [4, 5]])? Predict the output, then check.
Given two arrays of student names from two classes, merge them into one array and print the total count.


7. Destructuring (arrays and objects)

Arrays
From const colors = ["red", "green", "blue"], pull out the first two values into variables first and second.
Skip the first element and capture only the third one.
Give a default value of "unknown" to a variable when the array has fewer elements than expected.
Swap the values of two variables a and b using only destructuring (no temp variable).
Given a function that returns [min, max], write code that captures both values directly in the call line.

Objects
6. From const user = { name: "Asha", age: 25, city: "Pune" }, extract name and city.
7. Extract age but rename the variable to userAge.
8. Give country a default value of "India" when it doesn't exist on the object.
9. Given a nested object { id: 1, address: { city: "Pune", pin: 411001 } }, extract city directly in one destructuring statement.
10. Write a function that takes an object parameter and destructures it right in the parameter list, e.g. function greet({ name, age }).

8. Spread Operator
Use ... to copy [1, 2, 3] into a new array. Then modify the copy and confirm the original is untouched.
Pass an array of numbers to Math.max() using spread.
Convert the string "hello" into an array of characters using spread.
Combine rest and spread: write a function that takes the first argument separately and collects the remaining ones into an array, then returns a new array with a value inserted in the middle.
Use array destructuring with the rest syntax: from [1, 2, 3, 4, 5], capture first and put the rest into others.
Do the same with an object: pull out name from { name, age, city } and collect the remaining properties into rest.


9. Concatenating Arrays with Spread
Merge [1, 2] and [3, 4] into one array using spread.
Merge three arrays and place a new element between the second and third.
Add an element to the start and another to the end of an existing array without using push or unshift.
Remove duplicates after merging two arrays (hint: think about Set together with spread).
Compare concat() and spread. Write the same merge both ways and list one difference or advantage you notice.
Create an updated copy of a list with one item appended, without mutating the original. This is a common pattern in React state updates.


10. Concatenating Objects with Spread (and duplicate keys)
Merge { a: 1, b: 2 } and { c: 3, d: 4 } into one object.
Merge { name: "Ravi", age: 20 } and { age: 25, city: "Pune" }. Predict which age appears in the result, then verify.
Swap the order of the two objects in the merge and observe whether the result changes. State the rule you discover about which key wins.
Create a defaultSettings object and a userSettings object. Merge them so the user's choices override the defaults but missing settings fall back to defaults.
Update only one property of an object without mutating the original, e.g. change age in { name: "Asha", age: 25 } to 26, using spread.
Merge three objects where the same key appears in all three. Predict the final value before running.
What happens if you spread an object with a nested object inside it and then modify the nested value in the copy? Does the original change? (This is the shallow vs deep copy question.)



Mixed Challenges
Shopping cart: Keep the cart as an array of objects. Add an item with push, remove the last with pop, and create an updated copy with a new item using spread.
Task queue: Implement a to-do queue using push, shift, unshift and slice to show only the next 3 tasks.
Profile merge: Given a basicInfo object and a contactInfo object, merge them with spread, then destructure name, email and rename phone to mobile.
Leaderboard: Given an array of scores, show the top 3 using slice, then merge it with a second leaderboard using spread.
Immutable update: Without using any mutating method, write functions that add, remove and update items in an array.