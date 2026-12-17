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

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

1. Shallow Copy
Create an object with only primitive values (name, age, city). Make a copy using the spread operator and another using Object.assign. Change a value in each copy and check whether the original changes.
Create an object with a nested object (e.g. address). Make a shallow copy, change a nested property in the copy, and observe the original. Explain in your own words why it changed.
Assign an object to a new variable with = (no copying) and compare it with a spread copy. Use === on both to see the difference between copying a reference and creating a new object.
Make a shallow copy of an array of objects. Change one object's property through the copy and check the original array. Then push a new item into the copy and check again. Explain why one affects the original and the other doesn't.
Fix the shallow copy problem manually, without JSON or structuredClone: copy a two-level object by spreading the outer object and the nested object separately. Verify that changing the nested value no longer affects the original.


2. Deep Copy
Create a deeply nested object (3 levels). Deep copy it with JSON.parse(JSON.stringify(...)), change the deepest value in the copy, and confirm the original is untouched.
Do the same using structuredClone(). Compare both approaches on an object containing a Date value. What type does the date have in each copy?
Create an object containing a function, undefined and a NaN value. Deep copy it with the JSON method and print the result. List which properties were lost or changed.
Deep copy an array of objects where each object has an array inside it. Modify the inner arrays in the copy and prove the original remains unchanged.
Write a comparison table (on paper) of spread, Object.assign, JSON method and structuredClone covering: copies nested objects independently?, keeps functions?, keeps dates?, and when you would choose each.


3. toSpliced()
From ["a", "b", "c", "d", "e"], use toSpliced to remove two elements starting at index 1. Print both the new array and the original to confirm the original is not mutated.
Use toSpliced to insert a new element at index 2 without deleting anything.
Replace one element in the middle of an array with two new elements in a single toSpliced call.
Remove the last element and the first element of an array using toSpliced (without pop or shift). Check what happens with a negative start index.
Build a small "immutable todo list" where adding at a position, removing at a position and replacing at a position are each done with toSpliced. Compare this approach with the older splice and state which one is safer for React-style state updates.


4. Rest Operator
Write a function that accepts any number of numbers and returns their sum using rest parameters.
Write a function introduce(greeting, ...names) that prints the greeting followed by each name. Test with 0, 1 and 4 names.
Destructure an array [10, 20, 30, 40, 50] into first, second and others (the remaining values).
Destructure an object with several properties so that id is pulled out and everything else is collected into a details object. Use it to create a copy of the object without the id property.
Explain the difference between rest and spread by giving one example of each from your own program, then find out why rest must always be the last element in a parameter list or destructuring pattern.


5. find()
Given an array of numbers, find the first number greater than 25. What does find return when nothing matches?
Given an array of user objects with id, name and age, find the user with a specific id and print their name safely (handle the case where no user is found).
Given an array of products with price and inStock, find the first product that is in stock and costs less than 500.
Test an array in which several elements match the condition. Confirm that only the first match is returned, then explain how this differs from filter.
Build a small login check: given an array of { username, password } objects and input credentials, use find to decide whether the login succeeds. Also compare find with findIndex and indexOf for the same task.


6. includes()
Check whether a given fruit exists in an array of fruit names. Test with an item that exists and one that doesn't.
Test whether includes is case-sensitive using "Apple" and "apple". Then write a case-insensitive version.
Use includes with its optional second argument (start index) and observe how the result changes.
Try includes on an array of objects, searching for an object that looks identical to one in the array. Explain the result (hint: reference vs value). Then use a different method to solve the problem properly.
Remove duplicates from an array: loop through the input, and add each element to a new array only if includes says it isn't already there. Also check NaN with includes versus indexOf and note the difference.


7. some()
Given an array of numbers, check whether at least one is negative.
Given an array of students with marks, check whether at least one student failed (marks below 35).
Given a cart of products, check whether any product is out of stock, and use this to decide whether to show a "Cannot checkout" message.
Check what some returns on an empty array. Then compare the behaviour with every on an empty array and explain the result.
Given a list of required permissions and a user's permission list, use some (together with includes) to check whether the user has at least one of the required permissions. Then think about how you would check that they have all of them.