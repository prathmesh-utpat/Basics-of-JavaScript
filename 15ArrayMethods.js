// ==========================================
// ARRAY METHODS + DEFAULT PARAMETERS
// ==========================================

const numbers = [1, 2, 3, 4, 5, 6];


// -----------------------------
// 1. map() → transforms each element and returns a new array
// -----------------------------
// Example: square each number
const squares = numbers.map(num => num * num);
console.log("map() - squares:", squares);
// [1, 4, 9, 16, 25, 36]


// -----------------------------
// 2. filter() → keeps elements that satisfy a condition
// -----------------------------
// Example: keep only even numbers
const evens = numbers.filter(num => num % 2 === 0);
console.log("filter() - evens:", evens);
// [2, 4, 6]


// -----------------------------
// 3. every() → checks if ALL elements satisfy condition
// -----------------------------
// Example: are all numbers less than 10?
const allLessThan10 = numbers.every(num => num < 10);
console.log("every() - all < 10?", allLessThan10);
// true


// -----------------------------
// 4. some() → checks if AT LEAST ONE element satisfies condition
// -----------------------------
// Example: is there any number greater than 5?
const anyGreaterThan5 = numbers.some(num => num > 5);
console.log("some() - any > 5?", anyGreaterThan5);
// true


// -----------------------------
// 5. reduce() → reduces array to a single value
// -----------------------------
// Example 1: sum of numbers
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("reduce() - sum:", sum);
// 21

// Example 2: find max value
const max = numbers.reduce((acc, num) => (num > acc ? num : acc), numbers[0]);
console.log("reduce() - max:", max);
// 6


// -----------------------------
// 6. Default Parameters in Functions
// -----------------------------
// Example: greet function with default value for name
function greet(name = "Guest") {
    console.log("Hello, " + name + "!");
}

greet("Prathmesh"); // Hello, Prathmesh!
greet();            // Hello, Guest! (default used)


// -----------------------------
// ✅ Combine methods together (chaining)
// -----------------------------
// Example: Square only even numbers and sum them
const result = numbers
    .filter(num => num % 2 === 0) // keep evens [2,4,6]
    .map(num => num * num)        // square them [4,16,36]
    .reduce((acc, num) => acc + num, 0); // sum = 56

console.log("Combined result (sum of even squares):", result);
