// ==========================================
// SPREAD OPERATOR (...)
// ==========================================

// -----------------------------
// 1. Spread in Array Literal
// -----------------------------
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Merge arrays
const combined = [...arr1, ...arr2];
console.log("Combined Array:", combined);
// [1, 2, 3, 4, 5, 6]

// Copy array
const copyArr = [...arr1];
console.log("Copied Array:", copyArr);
// [1, 2, 3]

// Add extra elements
const extended = [0, ...arr1, 99];
console.log("Extended Array:", extended);
// [0, 1, 2, 3, 99]


// -----------------------------
// 2. Spread in Object Literal
// -----------------------------
const obj1 = { name: "Prathmesh", age: 21 };
const obj2 = { marks: 94, city: "Pune" };

// Merge objects
const student = { ...obj1, ...obj2 };
console.log("Merged Object:", student);
// { name: "Prathmesh", age: 21, marks: 94, city: "Pune" }

// Copy object
const copyObj = { ...obj1 };
console.log("Copied Object:", copyObj);
// { name: "Prathmesh", age: 21 }

// Overwrite property
const updated = { ...obj1, age: 22 };
console.log("Updated Object:", updated);
// { name: "Prathmesh", age: 22 }


// -----------------------------
// 3. Spread in Function Calls
// -----------------------------
function sum(a, b, c) {
    return a + b + c;
}

const nums = [10, 20, 30];

// Spread array into function arguments
console.log("Sum:", sum(...nums));
// 60
