// ============================
// Arrays in JavaScript
// ============================

// Arrays are Mutable → we can change values inside them
let names = ["rohit", "nishant"];
console.log("Original names:", names);

// Change value at 0th index
names[0] = "Prathmesh"; 
console.log("After changing index 0:", names);


// ============================
// Array Methods
// ============================

let cars = ["Audi", "BMW", "XUV", "Maruti"];
console.log("\nOriginal cars:", cars);

// 1. push() → Add to END
cars.push("Toyota");
console.log("After push:", cars);

// 2. pop() → Remove from END
cars.pop();
console.log("After pop:", cars);

// 3. shift() → Remove from START
cars.shift();
console.log("After shift:", cars);

// 4. unshift() → Add to START
cars.unshift("Toyota");
console.log("After unshift:", cars);

// 5. indexOf() → Find index of element
console.log("Index of 'XUV':", cars.indexOf("XUV"));

// 6. concat() → Merge arrays
let merged = names.concat(cars);
console.log("Merged array (names + cars):", merged);

// 7. reverse() → Reverse array
console.log("Reversed cars:", cars.reverse());

// 8. slice(start, end) → Copy part of array (non-destructive)
let sliced = cars.slice(1, 3); // from index 1 to 2
console.log("Slice (1,3):", sliced);
console.log("Cars after slice:", cars); // original not changed

// 9. splice(start, deleteCount, item1, item2...) → Add/Remove in middle
cars.splice(2, 1, "Honda", "Kia"); 
// at index 2, remove 1 element, then add "Honda" and "Kia"
console.log("After splice:", cars);

// 10. sort() → Sort alphabetically (works as string comparison by default)
let nums = [40, 5, 100, 25, 1];
console.log("Default sort:", nums.sort()); 
console.log("Numeric sort:", nums.sort((a, b) => a - b)); // correct numeric sort

// 11. Array References
let arr1 = ["apple", "banana"];
let arr2 = arr1; // both point to SAME array
arr2.push("mango");
console.log("arr1:", arr1);
console.log("arr2:", arr2);
// Both changed because arrays are reference types

// 12. Constant Arrays
const fruits = ["Mango", "Orange"];
fruits.push("Grapes"); // ✅ allowed → can modify content
console.log("Const fruits:", fruits);

// fruits = ["New"]; ❌ Not allowed → cannot reassign entire array
