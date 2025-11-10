// =====================
// 1. var (old keyword)
// =====================

// Declares a variable that can be re-assigned
var name = "Prathmesh";  
console.log(name); // Output: Prathmesh

// Re-assigning is allowed
var name = "John"; // Redeclared in the same scope (not safe, can cause bugs)
console.log(name); // Output: John


// =====================
// 2. let (modern keyword)
// =====================

// Declares a variable that can be re-assigned, but NOT redeclared in the same scope
let age = 21;  
console.log(age); // Output: 21

// Re-assigning is allowed
age = 22;  
console.log(age); // Output: 22

// let age = 23; ❌ Error: Cannot redeclare "age" in same block scope


// =====================
// 3. const (constant keyword)
// =====================

// Declares a variable whose value CANNOT change
const pi = 3.14159;
console.log(pi); // Output: 3.14159

// pi = 3.14; ❌ Error: Assignment to constant variable

// BUT: Objects & arrays declared with const CAN be modified (reference remains same)
const person = { name: "Alice", age: 25 };
person.age = 26; // ✅ Allowed
console.log(person); // Output: { name: "Alice", age: 26 }


// =====================
// Variable Types in JavaScript
// =====================

// JavaScript is dynamically typed → variable type is decided at runtime

// Number (integer & decimal)
let marks = 95;
let price = 19.99;

// String (text inside quotes)
let language = "JavaScript";

// Boolean (true / false)
let isStudent = true;

// Undefined (variable declared but not assigned)
let city;
console.log(city); // Output: undefined

// Null (intentional empty value)
let car = null;

// Object (key-value pairs)
let user = {
  name: "Rahul",
  age: 20
};

// Array (list of values)
let fruits = ["Apple", "Banana", "Mango"];

// Symbol (unique identifier, advanced topic)
let id = Symbol("unique");

// BigInt (for very large numbers beyond Number limit)
let bigNumber = 1234567890123456789012345678901234567890n;

